"""Admin dashboard API (/admin/*). Mounted at /api/admin in web/app.py.

Gated by web.auth.get_current_admin — a signed-in web account (see
web/auth.py, web/auth_api.py) whose web_users.role is 'admin'. Role is a
plain DB column (not a separate roles table): this project has a handful of
trusted maintainers today, not a multi-tenant permission model, so a single
string column with one recognized value is enough — new roles are just new
values, not a schema change. See config.py's ADMIN_EMAILS comment for the
one-time bootstrap that seeds the first admin(s).

Sections: news (source and Gemini previews, media uploads, and publishing),
stats (visit/content counters), users
(web_users listing + role management), apod (photo-archive editing/deletion
— safe against the daily mirror job, see database.update_apod_entry's
docstring), galaxies (curated catalog fields are read-only — see
`admin_list_galaxies` for why — but the mirrored `galaxy_photos` gallery per
galaxy is fully admin-manageable: add/remove, see database.add_galaxy_photo's
docstring for why that's not a schema/table the weekly re-sync touches).
"""
from __future__ import annotations

import asyncio
import io
import logging
import re
import time
from pathlib import Path

from fastapi import APIRouter, File, Form, Request, UploadFile
from fastapi.responses import JSONResponse
from PIL import Image, UnidentifiedImageError
from pydantic import BaseModel, Field
from html import unescape

from database import (
    add_galaxy_photo,
    count_apod_entries,
    count_news_articles,
    count_web_users,
    create_news_article_manual,
    delete_apod_entry,
    delete_galaxy_photo,
    delete_mission_preview,
    delete_news_article,
    galaxy_key_exists,
    get_apod_entries_admin,
    get_apod_entry,
    get_galaxies,
    get_galaxy_photo_counts,
    get_galaxy_photos,
    get_mission_previews,
    get_news_article,
    get_news_article_images,
    get_news_article_videos,
    get_news_articles,
    get_user_count,
    get_web_user_by_id,
    list_web_users,
    refresh_news_article_from_source,
    set_mission_preview,
    set_web_user_role,
    update_apod_entry,
    update_news_article,
)
from web import cache as web_cache
from web.auth import get_current_admin
from web.online import get_daily_visit_counts, get_online_count, get_visit_counts
from database.news import NewsEditConflict
from parsers.news_html import body_media_positions
from services.news_editorial import EditorialError, generate_news_draft, make_news_draft
from services.news_editor_media import (
    IMAGE_LIMIT, VIDEO_LIMIT, NewsMediaError, photo_link, read_editor_source,
    store_editor_asset, video_link, web_link,
)

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/api/admin", tags=["admin"])

_CATEGORIES = ("launches", "missions", "discoveries", "tech")
_ROLES = ("user", "admin")

# Mirrors the `key` field of every entry in my-app/src/lib/missions.js
# MISSIONS — there's no DB table for the registry itself (see
# database/schema.py's mission_previews docstring), so this hardcoded tuple
# is what validates a mission_key on the admin preview-image routes below.
# Keep in sync by hand when a mission is added/removed there.
_MISSION_KEYS = (
    "voyager", "hubble", "jwst", "roman", "newhorizons", "parker", "juno",
    "chandra", "tess", "europaclipper", "perseverance", "cassini",
    "osirisrex", "gaia", "kepler", "spitzer", "pioneer10", "pioneer11",
    "galileo", "curiosity", "rosetta", "dawn", "messenger", "magellan",
    "bepicolombo", "hayabusa2", "swift", "euclid", "soho", "sdo",
    "fermi", "planck", "wmap", "wise", "opportunity", "spirit",
    "viking", "huygens", "lro", "akatsuki", "giotto", "change4",
    "change6",
)

# News cover-image upload (admin_upload_news_cover below): center-cropped is
# wrong for a landscape news card, so this just caps the long edge instead —
# otherwise the same fixed-filename-per-id + Pillow re-encode pattern as
# web/auth_api.py's avatar upload. See web/app.py's /news-cover-img mount for
# why this is its own directory rather than data/news/<slug>/.
_NEWS_COVER_DIR = Path(__file__).resolve().parent.parent / "data" / "news_covers"
_NEWS_COVER_DIR.mkdir(parents=True, exist_ok=True)
_NEWS_COVER_MAX_DIM = 1600
_NEWS_COVER_MAX_BYTES = 8 * 1024 * 1024


def _require_admin(request: Request):
    admin = get_current_admin(request)
    if not admin:
        return None
    return admin


def _apod_image_urls(row: dict) -> dict:
    row = dict(row)
    row["thumb_url"] = "/apod-img/" + row["thumb_path"].lstrip("/") if row.get("thumb_path") else None
    row["full_url"] = "/apod-img/" + row["full_path"].lstrip("/") if row.get("full_path") else None
    return row


def _news_media(article_id: int) -> dict:
    """[IMG:n]/[VIDEO:n] placeholders reference these by position — the
    editor page shows them as an insert palette so an admin can reference
    an already-mirrored image/video without guessing its number. Same
    /news-img prefixing as web/data.py's public article-body assembly."""
    images = []
    for row in get_news_article_images(article_id):
        full_rel = row.get("full_path")
        thumb_rel = row.get("thumb_path")
        source = unescape(row.get("source_url") or "")
        src = f"/news-img/{full_rel}" if full_rel else source
        thumb = f"/news-img/{thumb_rel}" if thumb_rel else src
        images.append({"position": row.get("position"), "src": src, "thumb": thumb, "source_url": source})
    videos = [
        {"position": row.get("position"), "src": unescape(row.get("video_url") or "")}
        for row in get_news_article_videos(article_id)
    ]
    return {"body_images": images, "body_videos": videos}


class MediaItem(BaseModel):
    position: int = Field(ge=0, le=100_000)
    src: str = Field(min_length=1, max_length=500)


class ArticlePayload(BaseModel):
    title: str | None = Field(None, max_length=500)
    title_uk: str | None = Field(None, max_length=500)
    excerpt: str | None = None
    excerpt_uk: str | None = None
    body: str | None = None
    body_uk: str | None = None
    image: str | None = Field(None, max_length=500)
    category: str | None = None
    source: str | None = Field(None, max_length=120)
    published_date: str | None = Field(None, max_length=60)
    slug: str | None = Field(None, max_length=200)
    url: str | None = Field(None, max_length=500)
    images: list[MediaItem] | None = Field(None, max_length=60)
    videos: list[MediaItem] | None = Field(None, max_length=60)
    revision: int | None = Field(None, ge=0)


class EditorSourcePayload(BaseModel):
    url: str = Field(min_length=1, max_length=500)


class EditorGeminiPayload(BaseModel):
    title: str = Field(max_length=500)
    body: str = Field(max_length=160_000)
    images: list[MediaItem] = Field(default_factory=list)
    videos: list[MediaItem] = Field(default_factory=list)


class EditorMediaLink(BaseModel):
    kind: str
    url: str = Field(min_length=1, max_length=500)


def _editor_fields(payload: ArticlePayload):
    fields = payload.model_dump(exclude_none=True, exclude={"images", "videos", "revision"})
    if "slug" in fields and not re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*", fields["slug"].strip()):
        raise NewsMediaError("invalid_slug")
    if "slug" in fields:
        fields["slug"] = fields["slug"].strip()
    if fields.get("image"):
        fields["image"] = photo_link(fields["image"])
    if fields.get("url"):
        fields["url"] = web_link(fields["url"])
    results = []
    for rows, normalize, kind in ((payload.images, photo_link, 'IMG'), (payload.videos, video_link, 'VIDEO')):
        if rows is None:
            results.append(None)
            continue
        media = [{"position": item.position, "src": normalize(item.src)} for item in rows]
        positions = {item['position'] for item in media}
        if len(positions) != len(media):
            raise NewsMediaError("duplicate_media_position")
        if payload.body is None or payload.body_uk is None:
            raise NewsMediaError("media_requires_both_bodies")
        for body in (payload.body, payload.body_uk):
            if not body_media_positions(body, kind) <= positions:
                raise NewsMediaError("missing_media")
        results.append(media)
    return fields, *results


@router.post("/news/editor/source")
async def admin_news_editor_source(payload: EditorSourcePayload, request: Request):
    if not _require_admin(request):
        return JSONResponse({"ok": False, "error": "forbidden"}, status_code=403)
    try:
        draft = await asyncio.to_thread(read_editor_source, payload.url)
    except NewsMediaError as exc:
        return JSONResponse({"ok": False, "error": str(exc)}, status_code=422)
    return {"ok": True, "draft": draft}


@router.post("/news/editor/gemini")
async def admin_news_editor_gemini(payload: EditorGeminiPayload, request: Request):
    if not _require_admin(request):
        return JSONResponse({"ok": False, "error": "forbidden"}, status_code=403)
    try:
        media = ([{"kind": "img", "position": item.position} for item in payload.images] +
                 [{"kind": "video", "position": item.position} for item in payload.videos])
        draft = await asyncio.to_thread(
            generate_news_draft, payload.title, payload.body,
            rewrite_title=True, media=media,
        )
    except EditorialError as exc:
        error = str(exc)
        status = 503 if error in {"gemini_not_configured", "gemini_unavailable"} else 422
        return JSONResponse({"ok": False, "error": error}, status_code=status)
    return {"ok": True, "draft": draft}


@router.post("/news/editor/media")
async def admin_news_editor_media(request: Request, kind: str = Form(...), file: UploadFile = File(...)):
    if not _require_admin(request):
        return JSONResponse({"ok": False, "error": "forbidden"}, status_code=403)
    if kind not in ('image', 'video'):
        return JSONResponse({"ok": False, "error": "invalid_media_kind"}, status_code=422)
    limit = IMAGE_LIMIT if kind == 'image' else VIDEO_LIMIT
    raw = await file.read(limit + 1)
    if len(raw) > limit:
        return JSONResponse({"ok": False, "error": "file_too_large"}, status_code=413)
    try:
        src = await asyncio.to_thread(store_editor_asset, raw, kind)
    except NewsMediaError as exc:
        return JSONResponse({"ok": False, "error": str(exc)}, status_code=422)
    return {"ok": True, "src": src}


@router.post("/news/editor/media-link")
async def admin_news_editor_media_link(payload: EditorMediaLink, request: Request):
    if not _require_admin(request):
        return JSONResponse({"ok": False, "error": "forbidden"}, status_code=403)
    if payload.kind not in ('image', 'video'):
        return JSONResponse({"ok": False, "error": "invalid_media_kind"}, status_code=422)
    try:
        src = (photo_link if payload.kind == 'image' else video_link)(payload.url)
    except NewsMediaError as exc:
        return JSONResponse({"ok": False, "error": str(exc)}, status_code=422)
    return {"ok": True, "src": src}


@router.get("/news")
async def admin_list_news(
    request: Request,
    page: int = 1,
    page_size: int = 30,
    q: str | None = None,
    category: str | None = None,
    source: str | None = None,
    status: str | None = None,
):
    if not _require_admin(request):
        return JSONResponse({"ok": False, "error": "forbidden"}, status_code=403)
    page = max(1, page)
    page_size = max(1, min(page_size, 100))
    offset = (page - 1) * page_size
    status_val = status if status in ("needs_translation", "short_body", "ai_pending", "ai_done") else None
    source_val = (source or "").strip()[:120] or None
    rows, total = await asyncio.gather(
        asyncio.to_thread(
            get_news_articles, page_size, offset, q or None, category or None,
            source=source_val, status=status_val, admin_search=True, include_admin_meta=True,
        ),
        asyncio.to_thread(
            count_news_articles, q or None, category or None,
            source=source_val, status=status_val, admin_search=True,
        ),
    )
    for r in rows:
        r["fetched_at"] = str(r["fetched_at"]) if r.get("fetched_at") else None
        for flag in ("editorial_pending", "has_full_body", "has_uk", "has_ai"):
            if flag in r:
                r[flag] = bool(r[flag])
    return {"ok": True, "articles": rows, "total": total, "page": page, "page_size": page_size}


@router.get("/news/{article_id}")
async def admin_get_news(article_id: int, request: Request):
    if not _require_admin(request):
        return JSONResponse({"ok": False, "error": "forbidden"}, status_code=403)
    article = await asyncio.to_thread(get_news_article, article_id)
    if not article:
        return JSONResponse({"ok": False, "error": "not_found"}, status_code=404)
    article["fetched_at"] = str(article["fetched_at"]) if article.get("fetched_at") else None
    article.update(await asyncio.to_thread(_news_media, article_id))
    return {"ok": True, "article": article}


def _process_and_save_news_cover(raw: bytes, article_id: int) -> None:
    """Re-encode to JPEG and cap the long edge at _NEWS_COVER_MAX_DIM,
    preserving aspect ratio (unlike the avatar upload, a news cover is
    landscape and shouldn't be center-cropped to a square). Runs in a
    thread via asyncio.to_thread since Pillow's decode/resize is blocking."""
    with Image.open(io.BytesIO(raw)) as im:
        im = im.convert("RGB")
        im.thumbnail((_NEWS_COVER_MAX_DIM, _NEWS_COVER_MAX_DIM))
        im.save(_NEWS_COVER_DIR / f"{article_id}.jpg", "JPEG", quality=85, optimize=True)


@router.post("/news/{article_id}/cover")
async def admin_upload_news_cover(article_id: int, request: Request, file: UploadFile = File(...)):
    if not _require_admin(request):
        return JSONResponse({"ok": False, "error": "forbidden"}, status_code=403)
    article = await asyncio.to_thread(get_news_article, article_id)
    if not article:
        return JSONResponse({"ok": False, "error": "not_found"}, status_code=404)
    if not (file.content_type or "").startswith("image/"):
        return JSONResponse({"ok": False, "error": "invalid_file_type"}, status_code=400)

    raw = await file.read()
    if len(raw) > _NEWS_COVER_MAX_BYTES:
        return JSONResponse({"ok": False, "error": "file_too_large"}, status_code=400)

    try:
        await asyncio.to_thread(_process_and_save_news_cover, raw, article_id)
    except (UnidentifiedImageError, OSError):
        return JSONResponse({"ok": False, "error": "invalid_image"}, status_code=400)

    # Fixed filename per article (overwritten above) — the cache-buster
    # lives in the stored URL's query string, same as web/auth_api.py's
    # avatar upload.
    image_url = f"/news-cover-img/{article_id}.jpg?v={int(time.time())}"
    await asyncio.to_thread(update_news_article, article_id, {"image": image_url})
    updated = await asyncio.to_thread(get_news_article, article_id)
    updated["fetched_at"] = str(updated["fetched_at"]) if updated.get("fetched_at") else None
    updated.update(await asyncio.to_thread(_news_media, article_id))
    return {"ok": True, "article": updated}


@router.post("/news/{article_id}/refresh")
async def admin_refresh_news(article_id: int, request: Request):
    """Re-fetch the article's live source page and overwrite body/image/
    inline media with the current scrape — the interactive, single-article
    equivalent of backfill_news_bad_page_scrape.py's bulk pass (see
    database.refresh_news_article_from_source, shared by both). Discards
    any unsaved edits to those fields in favor of the fresh scrape; the
    frontend confirms with the admin before calling this."""
    if not _require_admin(request):
        return JSONResponse({"ok": False, "error": "forbidden"}, status_code=403)
    result = await asyncio.to_thread(refresh_news_article_from_source, article_id)
    if not result.get("ok"):
        status = 404 if result.get("error") == "not_found" else 400
        return JSONResponse(result, status_code=status)
    article = await asyncio.to_thread(get_news_article, article_id)
    web_cache.clear(f'news_art:{article["slug"]}:')
    web_cache.clear("news:")
    article["fetched_at"] = str(article["fetched_at"]) if article.get("fetched_at") else None
    article.update(await asyncio.to_thread(_news_media, article_id))
    return {"article": article, **result}


@router.post("/news/{article_id}/gemini-draft")
async def admin_news_gemini_draft(article_id: int, request: Request):
    if not _require_admin(request):
        return JSONResponse({"ok": False, "error": "forbidden"}, status_code=403)
    article = await asyncio.to_thread(get_news_article, article_id)
    if not article:
        return JSONResponse({"ok": False, "error": "not_found"}, status_code=404)
    try:
        draft = await asyncio.to_thread(make_news_draft, article, allow_stored_body=False)
    except EditorialError as exc:
        error = str(exc)
        status = 503 if error in {"gemini_not_configured", "gemini_unavailable"} else 422
        return JSONResponse({"ok": False, "error": error}, status_code=status)
    return {"ok": True, "draft": draft}


@router.post("/news")
async def admin_create_news(payload: ArticlePayload, request: Request):
    if not _require_admin(request):
        return JSONResponse({"ok": False, "error": "forbidden"}, status_code=403)
    if not payload.title or not payload.title.strip():
        return JSONResponse({"ok": False, "error": "title_required"}, status_code=400)
    if payload.category and payload.category not in _CATEGORIES:
        return JSONResponse({"ok": False, "error": "invalid_category"}, status_code=400)
    try:
        fields, images, videos = _editor_fields(payload)
    except NewsMediaError as exc:
        return JSONResponse({"ok": False, "error": str(exc)}, status_code=422)
    fields.pop("slug", None)
    article = await asyncio.to_thread(create_news_article_manual, fields, images=images, videos=videos)
    if not article:
        return JSONResponse({"ok": False, "error": "create_failed"}, status_code=500)
    article["fetched_at"] = str(article["fetched_at"]) if article.get("fetched_at") else None
    article.update(await asyncio.to_thread(_news_media, article["id"]))
    web_cache.clear("news:")
    return {"ok": True, "article": article}


@router.patch("/news/{article_id}")
async def admin_update_news(article_id: int, payload: ArticlePayload, request: Request):
    if not _require_admin(request):
        return JSONResponse({"ok": False, "error": "forbidden"}, status_code=403)
    if payload.category and payload.category not in _CATEGORIES:
        return JSONResponse({"ok": False, "error": "invalid_category"}, status_code=400)
    if payload.title is not None and not payload.title.strip():
        return JSONResponse({"ok": False, "error": "title_required"}, status_code=400)
    try:
        fields, images, videos = _editor_fields(payload)
    except NewsMediaError as exc:
        return JSONResponse({"ok": False, "error": str(exc)}, status_code=422)
    if not fields and images is None and videos is None:
        return JSONResponse({"ok": False, "error": "no_fields"}, status_code=400)
    try:
        ok = await asyncio.to_thread(update_news_article, article_id, fields, images=images, videos=videos, revision=payload.revision)
    except NewsEditConflict:
        return JSONResponse({"ok": False, "error": "edit_conflict"}, status_code=409)
    if not ok:
        return JSONResponse({"ok": False, "error": "update_failed"}, status_code=400)
    article = await asyncio.to_thread(get_news_article, article_id)
    web_cache.clear("news_art:")  # the edit can change the slug
    web_cache.clear("news:")
    article["fetched_at"] = str(article["fetched_at"]) if article.get("fetched_at") else None
    article.update(await asyncio.to_thread(_news_media, article_id))
    return {"ok": True, "article": article}


@router.delete("/news/{article_id}")
async def admin_delete_news(article_id: int, request: Request):
    if not _require_admin(request):
        return JSONResponse({"ok": False, "error": "forbidden"}, status_code=403)
    ok = await asyncio.to_thread(delete_news_article, article_id)
    if not ok:
        return JSONResponse({"ok": False, "error": "not_found"}, status_code=404)
    return {"ok": True}


# --- Stats -------------------------------------------------------------------

@router.get("/stats")
async def admin_stats(request: Request):
    if not _require_admin(request):
        return JSONResponse({"ok": False, "error": "forbidden"}, status_code=403)
    visit_counts, daily_visits, news_total, apod_total, galaxies, web_users_total, bot_users_total = (
        await asyncio.gather(
            asyncio.to_thread(get_visit_counts),
            asyncio.to_thread(get_daily_visit_counts),
            asyncio.to_thread(count_news_articles),
            asyncio.to_thread(count_apod_entries),
            asyncio.to_thread(get_galaxies),
            asyncio.to_thread(count_web_users),
            asyncio.to_thread(get_user_count),
        )
    )
    return {
        "ok": True,
        "online_now": get_online_count(),
        "visits_today": visit_counts.get("day", 0),
        "visits_week": visit_counts.get("week", 0),
        "visits_daily": daily_visits,
        "counts": {
            "news": news_total,
            "apod": apod_total,
            "galaxies": len(galaxies or []),
            "web_users": web_users_total,
            "bot_users": bot_users_total,
        },
    }


# --- Users ---------------------------------------------------------------

class UserRolePayload(BaseModel):
    role: str = Field(..., max_length=20)


def _public_admin_user(row: dict) -> dict:
    return {
        "id": row["id"],
        "email": row.get("email"),
        "username": row.get("username"),
        "role": row.get("role") or "user",
        "avatar_url": row.get("avatar_url"),
        "telegram_linked": row.get("telegram_user_id") is not None,
        "telegram_username": row.get("telegram_username"),
        "google_linked": row.get("google_id") is not None,
        "created_at": str(row["created_at"]) if row.get("created_at") else None,
    }


@router.get("/users")
async def admin_list_users(request: Request, page: int = 1, page_size: int = 30, q: str | None = None):
    if not _require_admin(request):
        return JSONResponse({"ok": False, "error": "forbidden"}, status_code=403)
    page = max(1, page)
    page_size = max(1, min(page_size, 100))
    offset = (page - 1) * page_size
    rows, total = await asyncio.gather(
        asyncio.to_thread(list_web_users, page_size, offset, q or None),
        asyncio.to_thread(count_web_users, q or None),
    )
    return {
        "ok": True,
        "users": [_public_admin_user(r) for r in rows],
        "total": total,
        "page": page,
        "page_size": page_size,
    }


@router.patch("/users/{user_id}")
async def admin_update_user_role(user_id: int, payload: UserRolePayload, request: Request):
    admin = _require_admin(request)
    if not admin:
        return JSONResponse({"ok": False, "error": "forbidden"}, status_code=403)
    if payload.role not in _ROLES:
        return JSONResponse({"ok": False, "error": "invalid_role"}, status_code=400)
    if user_id == admin["id"]:
        return JSONResponse({"ok": False, "error": "self_role_change"}, status_code=409)
    target = await asyncio.to_thread(get_web_user_by_id, user_id)
    if not target:
        return JSONResponse({"ok": False, "error": "not_found"}, status_code=404)
    ok = await asyncio.to_thread(set_web_user_role, user_id, payload.role)
    if not ok:
        return JSONResponse({"ok": False, "error": "update_failed"}, status_code=400)
    updated = await asyncio.to_thread(get_web_user_by_id, user_id)
    return {"ok": True, "user": _public_admin_user(updated)}


# --- Photo archive (APOD) -----------------------------------------------

class ApodEntryPayload(BaseModel):
    title: str | None = Field(None, max_length=500)
    explanation: str | None = None
    explanation_uk: str | None = None
    credit: str | None = Field(None, max_length=300)
    video_url: str | None = Field(None, max_length=500)


@router.get("/apod")
async def admin_list_apod(request: Request, page: int = 1, page_size: int = 30, q: str | None = None):
    if not _require_admin(request):
        return JSONResponse({"ok": False, "error": "forbidden"}, status_code=403)
    page = max(1, page)
    page_size = max(1, min(page_size, 100))
    offset = (page - 1) * page_size
    rows, total = await asyncio.gather(
        asyncio.to_thread(get_apod_entries_admin, page_size, offset, q or None),
        asyncio.to_thread(count_apod_entries, q or None),
    )
    entries = []
    for r in rows:
        r = _apod_image_urls(r)
        r["date"] = str(r["date"]) if r.get("date") else None
        r["fetched_at"] = str(r["fetched_at"]) if r.get("fetched_at") else None
        entries.append(r)
    return {"ok": True, "entries": entries, "total": total, "page": page, "page_size": page_size}


@router.get("/apod/{date}")
async def admin_get_apod(date: str, request: Request):
    if not _require_admin(request):
        return JSONResponse({"ok": False, "error": "forbidden"}, status_code=403)
    entry = await asyncio.to_thread(get_apod_entry, date)
    if not entry:
        return JSONResponse({"ok": False, "error": "not_found"}, status_code=404)
    entry = _apod_image_urls(entry)
    entry["date"] = str(entry["date"]) if entry.get("date") else None
    entry["fetched_at"] = str(entry["fetched_at"]) if entry.get("fetched_at") else None
    return {"ok": True, "entry": entry}


@router.patch("/apod/{date}")
async def admin_update_apod(date: str, payload: ApodEntryPayload, request: Request):
    if not _require_admin(request):
        return JSONResponse({"ok": False, "error": "forbidden"}, status_code=403)
    fields = payload.model_dump(exclude_none=True)
    if not fields:
        return JSONResponse({"ok": False, "error": "no_fields"}, status_code=400)
    ok = await asyncio.to_thread(update_apod_entry, date, fields)
    if not ok:
        return JSONResponse({"ok": False, "error": "update_failed"}, status_code=400)
    entry = await asyncio.to_thread(get_apod_entry, date)
    entry = _apod_image_urls(entry)
    entry["date"] = str(entry["date"]) if entry.get("date") else None
    entry["fetched_at"] = str(entry["fetched_at"]) if entry.get("fetched_at") else None
    return {"ok": True, "entry": entry}


@router.delete("/apod/{date}")
async def admin_delete_apod(date: str, request: Request):
    if not _require_admin(request):
        return JSONResponse({"ok": False, "error": "forbidden"}, status_code=403)
    ok = await asyncio.to_thread(delete_apod_entry, date)
    if not ok:
        return JSONResponse({"ok": False, "error": "not_found"}, status_code=404)
    return {"ok": True}


# --- Galaxies (read-only) -------------------------------------------------

@router.get("/galaxies")
async def admin_list_galaxies(request: Request):
    """Read-only overview of the curated catalog fields, deliberately with
    no PATCH/DELETE for those: `galaxies` rows are re-derived every Monday
    from the hardcoded catalog in services/galaxies.py (see
    database.ingest_galaxies) — a DB edit to name/description/etc. here
    would just be silently overwritten on the next sync. The mirrored
    `galaxy_photos` gallery per galaxy is a different table the sync doesn't
    touch — see the /galaxies/{key}/photos routes below for that."""
    if not _require_admin(request):
        return JSONResponse({"ok": False, "error": "forbidden"}, status_code=403)
    galaxies, photo_counts = await asyncio.gather(
        asyncio.to_thread(get_galaxies),
        asyncio.to_thread(get_galaxy_photo_counts),
    )
    rows = []
    for g in galaxies or []:
        row = dict(g)
        row["photo_count"] = photo_counts.get(g["key"], 0)
        thumb = row.get("preview_thumb")
        row["preview_thumb"] = "/galaxy-img/" + str(thumb).lstrip("/") if thumb else None
        rows.append(row)
    return {"ok": True, "galaxies": rows}


class GalaxyPhotoPayload(BaseModel):
    url: str = Field(..., min_length=1, max_length=1000)
    credit: str | None = Field(None, max_length=300)


def _galaxy_photo_urls(row: dict) -> dict:
    row = dict(row)
    row["thumb_url"] = "/galaxy-img/" + row["thumb_path"].lstrip("/") if row.get("thumb_path") else None
    row["full_url"] = "/galaxy-img/" + row["full_path"].lstrip("/") if row.get("full_path") else None
    return row


@router.get("/galaxies/{galaxy_key}/photos")
async def admin_list_galaxy_photos(galaxy_key: str, request: Request):
    if not _require_admin(request):
        return JSONResponse({"ok": False, "error": "forbidden"}, status_code=403)
    if not await asyncio.to_thread(galaxy_key_exists, galaxy_key):
        return JSONResponse({"ok": False, "error": "not_found"}, status_code=404)
    photos = await asyncio.to_thread(get_galaxy_photos, galaxy_key)
    return {"ok": True, "photos": [_galaxy_photo_urls(p) for p in (photos or [])]}


@router.post("/galaxies/{galaxy_key}/photos")
async def admin_add_galaxy_photo(galaxy_key: str, payload: GalaxyPhotoPayload, request: Request):
    """Mirrors an admin-supplied image URL and appends it to the galaxy's
    gallery — see database.add_galaxy_photo's docstring for why this is a
    separate, position-safe path from the bulk NED/NASA ingest."""
    if not _require_admin(request):
        return JSONResponse({"ok": False, "error": "forbidden"}, status_code=403)
    if not await asyncio.to_thread(galaxy_key_exists, galaxy_key):
        return JSONResponse({"ok": False, "error": "not_found"}, status_code=404)
    photo = await asyncio.to_thread(add_galaxy_photo, galaxy_key, payload.url, payload.credit)
    if not photo:
        return JSONResponse({"ok": False, "error": "download_failed"}, status_code=400)
    return {"ok": True, "photo": _galaxy_photo_urls(photo)}


@router.delete("/galaxies/{galaxy_key}/photos/{nasa_id}")
async def admin_delete_galaxy_photo(galaxy_key: str, nasa_id: str, request: Request):
    if not _require_admin(request):
        return JSONResponse({"ok": False, "error": "forbidden"}, status_code=403)
    ok = await asyncio.to_thread(delete_galaxy_photo, galaxy_key, nasa_id)
    if not ok:
        return JSONResponse({"ok": False, "error": "not_found"}, status_code=404)
    return {"ok": True}


# --- Missions hub preview images -----------------------------------------
# Admin-side counterpart to web/data/missions.py's public /api/missions/previews
# read. The mission registry (name, year, icon, default `img`, …) stays a
# hardcoded frontend list — my-app/src/lib/missions.js — so there's nothing
# to CRUD there (same reasoning as `admin_list_galaxies`'s read-only catalog
# fields); this only manages the one override each mission can have.

class MissionPreviewPayload(BaseModel):
    url: str = Field(..., min_length=1, max_length=1000)
    credit: str | None = Field(None, max_length=300)


def _mission_preview_url(row: dict) -> dict:
    row = dict(row)
    updated = row.get("updated_at")
    version = int(updated.timestamp()) if updated else 0
    row["image_url"] = f"/mission-img/{row['image_path']}?v={version}"
    row["updated_at"] = str(updated) if updated else None
    return row


@router.get("/missions")
async def admin_list_mission_previews(request: Request):
    if not _require_admin(request):
        return JSONResponse({"ok": False, "error": "forbidden"}, status_code=403)
    rows = await asyncio.to_thread(get_mission_previews)
    return {"ok": True, "keys": list(_MISSION_KEYS), "previews": {k: _mission_preview_url(v) for k, v in rows.items()}}


@router.post("/missions/{mission_key}")
async def admin_set_mission_preview(mission_key: str, payload: MissionPreviewPayload, request: Request):
    """Mirrors an admin-supplied image URL — same pattern as
    admin_add_galaxy_photo, but overwrites the mission's one card image
    instead of appending to a gallery."""
    if not _require_admin(request):
        return JSONResponse({"ok": False, "error": "forbidden"}, status_code=403)
    if mission_key not in _MISSION_KEYS:
        return JSONResponse({"ok": False, "error": "unknown_mission"}, status_code=404)
    from services.mission_images import fetch_and_save_photo

    ok = await asyncio.to_thread(fetch_and_save_photo, mission_key, payload.url)
    if not ok:
        return JSONResponse({"ok": False, "error": "download_failed"}, status_code=400)
    row = await asyncio.to_thread(set_mission_preview, mission_key, f"{mission_key}.jpg", payload.credit, payload.url)
    if not row:
        return JSONResponse({"ok": False, "error": "save_failed"}, status_code=500)
    web_cache.clear("mission_previews")
    return {"ok": True, "preview": _mission_preview_url(row)}


@router.post("/missions/{mission_key}/upload")
async def admin_upload_mission_preview(mission_key: str, request: Request, file: UploadFile = File(...)):
    """Admin file-upload counterpart to the URL-based route above — for a
    local photo the admin has (a screenshot, a downloaded press image) with
    no public URL to mirror from."""
    if not _require_admin(request):
        return JSONResponse({"ok": False, "error": "forbidden"}, status_code=403)
    if mission_key not in _MISSION_KEYS:
        return JSONResponse({"ok": False, "error": "unknown_mission"}, status_code=404)
    if not (file.content_type or "").startswith("image/"):
        return JSONResponse({"ok": False, "error": "invalid_file_type"}, status_code=400)

    raw = await file.read()
    if len(raw) > _NEWS_COVER_MAX_BYTES:  # reuses the same 8 MB cap, no mission-specific reason to differ
        return JSONResponse({"ok": False, "error": "file_too_large"}, status_code=400)

    from services.mission_images import save_uploaded_photo

    try:
        ok = await asyncio.to_thread(save_uploaded_photo, mission_key, raw)
    except Exception:
        ok = False
    if not ok:
        return JSONResponse({"ok": False, "error": "invalid_image"}, status_code=400)

    row = await asyncio.to_thread(set_mission_preview, mission_key, f"{mission_key}.jpg", None, None)
    if not row:
        return JSONResponse({"ok": False, "error": "save_failed"}, status_code=500)
    web_cache.clear("mission_previews")
    return {"ok": True, "preview": _mission_preview_url(row)}


@router.delete("/missions/{mission_key}")
async def admin_delete_mission_preview(mission_key: str, request: Request):
    """Reverts to the static default `img` from lib/missions.js (or the
    emoji-icon fallback, for a mission with no default)."""
    if not _require_admin(request):
        return JSONResponse({"ok": False, "error": "forbidden"}, status_code=403)
    ok = await asyncio.to_thread(delete_mission_preview, mission_key)
    if not ok:
        return JSONResponse({"ok": False, "error": "not_found"}, status_code=404)
    web_cache.clear("mission_previews")
    return {"ok": True}
