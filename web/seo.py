"""Server-side per-route SEO meta injection for the OrbitLight React SPA.

The SPA is client-rendered, so crawlers that don't execute JavaScript
(Facebook/Twitter/Telegram scrapers, Bing, …) would otherwise see the *same*
index.html shell for every URL — i.e. the homepage's title/description/OG.
FastAPI's catch-all already returns ``index.html`` for every route, so this
module rewrites that shell per requested **language + route** before sending
it: unique ``<title>``, meta description, canonical, Open Graph / Twitter tags,
hreflang alternates (uk/en/x-default) and JSON-LD ``WebPage`` +
``BreadcrumbList`` (and ``NewsArticle`` for news pages). Strings are read from
the same i18n dictionaries the client uses (``my-app/src/i18n/{uk,en}.json``)
so there is a single source of truth.

URL scheme: every public page lives under a language path prefix —
``/ua/<slug>`` (Ukrainian, default) or ``/en/<slug>`` (English). Slugs are
**translated** per language (see ``SLUGS`` below): Ukrainian slugs are Latin
transliterations, English slugs are English. The site root ``/`` 301-redirects
to the right language home (Accept-Language + the ``neowatch.lang`` cookie).
There is no unprefixed content — no duplicate-content URLs.

Public API:
    - ``render_html(index_html, name, lang) -> str``
    - ``render_head(name, lang) -> str``
    - ``render_embed_html(index_html, lang) -> str`` (the /embed/dark-sky widget)
    - ``build_sitemap_index_xml()`` / ``build_sitemap_pages_xml()``
      / ``build_sitemap_news_xml()``
    - ``build_robots_txt() -> str``
    - ``SITE_URL``, ``SLUGS``, ``name_for_slug(lang, slug)``, ``slug_for_name(name, lang)``
"""
from __future__ import annotations

import html
import json
import re
import time
from datetime import datetime, timedelta, timezone
from urllib.parse import urljoin
from pathlib import Path

import os

SITE_URL = os.getenv("SITE_URL", "https://orbitlight.space").rstrip("/")
DEFAULT_LANG = "uk"
LANGS = ("uk", "en")


def _today_iso() -> str:
    from datetime import date
    return date.today().isoformat()


# Stable lastmod for the pages sitemap + sitemap index. Computed ONCE at import
# so every sitemap request in the process lifetime reports the same date,
# instead of ``date.today()`` per request — which made Google see "every page
# modified today" every day and devalued the lastmod signal. A redeploy
# restarts the process → new date, which correctly reflects "content may have
# changed since the last crawl". Set ``SITEMAP_LASTMOD`` explicitly for full
# control (e.g. pin to a known content-update date across restarts).
_LASTMOD = os.getenv("SITEMAP_LASTMOD") or _today_iso()

# Internal language code (ISO 639-1, used for hreflang values + i18n dict keys)
# → URL path prefix. Ukrainian's URL prefix is ``ua`` (the spec's /ua/...),
# not ``uk`` — hreflang still uses the ISO ``uk`` value. English is identity.
_LANG_PREFIX = {"uk": "ua", "en": "en"}
_PREFIX_TO_LANG = {v: k for k, v in _LANG_PREFIX.items()}


def prefix_for(lang: str) -> str:
    """URL path prefix for a language code: uk→'ua', en→'en'."""
    return _LANG_PREFIX.get(lang, "en")


def lang_for_prefix(prefix: str) -> str:
    """Inverse of prefix_for: 'ua'→'uk', 'en'→'en'."""
    return _PREFIX_TO_LANG.get(prefix, "en")

_I18N_DIR = Path(__file__).resolve().parent.parent / "my-app" / "src" / "i18n"


def _load_dict(lang: str) -> dict:
    with open(_I18N_DIR / f"{lang}.json", encoding="utf-8") as fh:
        return json.load(fh)


# Loaded once at import. If the build hasn't placed the dictionaries yet (e.g.
# during a partial dev setup), fall back to empty strings so the site still
# serves — the client will set the right title once it loads.
try:
    _UK = _load_dict("uk")
    _EN = _load_dict("en")
except FileNotFoundError:
    _UK = {}
    _EN = {}

_DICTS = {"uk": _UK, "en": _EN}
_MISSION_RESEARCH_PATH = _I18N_DIR.parent / "data" / "missionResearch.json"
try:
    _MISSION_RESEARCH = json.loads(_MISSION_RESEARCH_PATH.read_text(encoding="utf-8"))
except FileNotFoundError:
    _MISSION_RESEARCH = {}

# i18n_name -> {uk_slug, en_slug}. Ukrainian slugs are Latin transliterations,
# English slugs are English. This is the authoritative source of truth for the
# URL space; ``my-app/src/lib/seo.js`` mirrors it for the client. Keep parity.
# News articles use the dynamic ``/news/<slug>`` path under each lang prefix
# (``novyny`` for UA, ``news`` for EN); the article slug itself comes from the
# DB and is shared across languages (see build_sitemap_news_xml / NewsArticle).
SLUGS: dict[str, dict[str, str]] = {
    "home":         {"uk": "",                  "en": ""},
    "iss":          {"uk": "mks",               "en": "iss"},
    "satellites":   {"uk": "suputnyky",         "en": "satellites"},
    "weather":      {"uk": "kosmichna-pogoda",   "en": "weather"},
    "constellations": {"uk": "suzirya",         "en": "constellations"},
    "mast":         {"uk": "mast",              "en": "mast"},
    "missions":     {"uk": "misiyi",            "en": "missions"},
    "hubble":       {"uk": "hubble",            "en": "hubble"},
    "jwst":         {"uk": "jwst",              "en": "jwst"},
    "roman":        {"uk": "roman",             "en": "roman"},
    "parker":       {"uk": "parker",            "en": "parker"},
    "newhorizons":  {"uk": "new-horizons",      "en": "new-horizons"},
    "juno":         {"uk": "juno",              "en": "juno"},
    "chandra":      {"uk": "chandra",           "en": "chandra"},
    "tess":         {"uk": "tess",              "en": "tess"},
    "europaclipper": {"uk": "europa-clipper",    "en": "europa-clipper"},
    "perseverance": {"uk": "perseverance",      "en": "perseverance"},
    "cassini":       {"uk": "cassini",           "en": "cassini"},
    "osirisrex":     {"uk": "osiris-rex",        "en": "osiris-rex"},
    "gaia":          {"uk": "gaia",              "en": "gaia"},
    "kepler":        {"uk": "kepler",            "en": "kepler"},
    "spitzer":       {"uk": "spitzer",           "en": "spitzer"},
    "pioneer10":     {"uk": "pioneer-10",        "en": "pioneer-10"},
    "pioneer11":     {"uk": "pioneer-11",        "en": "pioneer-11"},
    "galileo":       {"uk": "galileo",           "en": "galileo"},
    "curiosity":     {"uk": "curiosity",         "en": "curiosity"},
    "rosetta":       {"uk": "rosetta",           "en": "rosetta"},
    "dawn":          {"uk": "dawn",              "en": "dawn"},
    "messenger":     {"uk": "messenger",         "en": "messenger"},
    "magellan":      {"uk": "magellan",          "en": "magellan"},
    "bepicolombo":   {"uk": "bepicolombo",       "en": "bepicolombo"},
    "hayabusa2":     {"uk": "hayabusa2",         "en": "hayabusa2"},
    "swift":         {"uk": "swift",             "en": "swift"},
    "euclid":        {"uk": "euclid",            "en": "euclid"},
    "soho":          {"uk": "soho",              "en": "soho"},
    "sdo":           {"uk": "sdo",               "en": "sdo"},
    "fermi":         {"uk": "fermi",             "en": "fermi"},
    "lro":           {"uk": "lro",               "en": "lro"},
    "change4":       {"uk": "change-4",          "en": "change-4"},
    "meteors":      {"uk": "meteory",           "en": "meteors"},
    "asteroids":    {"uk": "asteroidy",         "en": "asteroids"},
    "events":       {"uk": "podiyi",            "en": "events"},
    "darksky":      {"uk": "temne-nebo",        "en": "dark-sky"},
    "launches":     {"uk": "zapusky",           "en": "launches"},
    "news":         {"uk": "novyny",            "en": "news"},
    "deep":         {"uk": "dalniy-kosmos",     "en": "deep"},
    "voyager":      {"uk": "voyadzher",         "en": "voyager"},
    "comets":       {"uk": "komety",            "en": "comets"},
    "exoplanets":   {"uk": "ekzoplanety",       "en": "exoplanets"},
    "gallery":      {"uk": "galereya",          "en": "gallery"},
    "galaxies":     {"uk": "galaktyky",         "en": "galaxies"},
    "planetarium":  {"uk": "planetariy",        "en": "planetarium"},
    "mars":         {"uk": "planetariy/mars",   "en": "planetarium/mars"},
    "jupiter":      {"uk": "planetariy/yupiter","en": "planetarium/jupiter"},
    "mercury":      {"uk": "planetariy/merkuriy","en": "planetarium/mercury"},
    "earth":        {"uk": "planetariy/zemlya", "en": "planetarium/earth"},
    "venus":        {"uk": "planetariy/venera", "en": "planetarium/venus"},
    "neptune":      {"uk": "planetariy/neptun", "en": "planetarium/neptune"},
    "uranus":       {"uk": "planetariy/uran",   "en": "planetarium/uranus"},
    "saturn":       {"uk": "planetariy/saturn", "en": "planetarium/saturn"},
    "solarsystem3d":{"uk": "sonyachna-systema-3d","en": "solar-system-3d"},
    # Account/auth pages: routable and linked from the header, but utility
    # pages rather than content — excluded from the sitemap and marked
    # noindex below (see _NOINDEX_NAMES).
    "login":        {"uk": "uviyty",             "en": "login"},
    "register":     {"uk": "reyestraciya",       "en": "register"},
    "account":      {"uk": "akaunt",             "en": "account"},
}

# Utility pages that should stay out of search results (account/auth flows,
# not content) — render_head marks them noindex, build_sitemap_pages_xml
# skips them entirely.
_NOINDEX_NAMES = {"login", "register", "account"}

# Reverse map: lang -> {slug -> name}. Built once at import.
_SLUG_TO_NAME: dict[str, dict[str, str]] = {
    lang: {entry[lang]: name for name, entry in SLUGS.items()}
    for lang in LANGS
}

# Pages excluded from the sitemap: rtl-sdr/community are unlinked and have no
# entry in SLUGS at all (already absent); login/register/account are utility
# pages, excluded via _NOINDEX_NAMES.
_SITEMAP_NAMES = [n for n in SLUGS.keys() if n not in _NOINDEX_NAMES]


def slug_for_name(name: str, lang: str) -> str:
    entry = SLUGS.get(name)
    if not entry:
        return ""
    return entry.get(lang, entry.get("en", ""))


def name_for_slug(lang: str, slug: str) -> str:
    """Resolve a URL slug (under a lang prefix) to the i18n route name.

    ``""`` (the language home, e.g. ``/ua/``) resolves to ``"home"``.
    Unknown slugs resolve to ``"404"`` so non-JS crawlers of a deep link that
    404s still get a sensible head — and the server returns HTTP 404.
    """
    if slug == "" or slug == "/":
        return "home"
    return _SLUG_TO_NAME.get(lang, {}).get(slug, "404")


def _t(lang: str, *keys: str, default: str = "") -> str:
    node: object = _DICTS.get(lang) or _DICTS.get("uk")
    for k in keys:
        if isinstance(node, dict):
            node = node.get(k)
        else:
            return default
    return node if isinstance(node, str) else default


def _title(lang: str, name: str) -> str:
    return _t(lang, "title", name, default="OrbitLight — небо зараз")


def _desc(lang: str, name: str) -> str:
    val = _t(lang, "seo", "desc", name)
    if val:
        return val
    if lang != "uk":
        return _desc("uk", name)
    return ""


def _nav_name(lang: str, name: str) -> str:
    """Short label for breadcrumb (e.g. 'МКС'); home → 'OrbitLight'."""
    if name == "home":
        return "OrbitLight"
    return _t(lang, "nav", name, default=_title(lang, name))


def _loc(name: str, lang: str) -> str:
    """Absolute canonical URL for a (route name, language). Home → ``/ua/`` or
    ``/en/``. Uses the URL prefix (uk→ua), not the ISO code."""
    slug = slug_for_name(name, lang)
    pfx = prefix_for(lang)
    if not slug:
        return f"{SITE_URL}/{pfx}/"
    return f"{SITE_URL}/{pfx}/{slug}"


_OG_IMAGE = SITE_URL + "/og-image.png"

_PUB_DATE_RE = re.compile(r"^(\d{1,2})\.(\d{1,2})\.(\d{4})$")


def _pub_date_iso(pub) -> str:
    """Normalize a published-date value to ISO 8601 (``YYYY-MM-DD``).

    ``news_articles.published_date`` is stored as free-text ``DD.MM.YYYY``
    (see ``parsers/news.py``), not a DB date type, so it has no
    ``isoformat()``. schema.org's ``NewsArticle.datePublished`` and the
    Google News sitemap's ``<news:publication_date>`` both require W3C/ISO
    8601 — a raw "13.08.2026" string fails structured-data validation.
    """
    if not pub:
        return ""
    if hasattr(pub, "isoformat"):
        return pub.isoformat()
    m = _PUB_DATE_RE.match(str(pub).strip())
    if m:
        d, mo, y = m.groups()
        return f"{y}-{int(mo):02d}-{int(d):02d}"
    return str(pub).strip()
_OG_IMAGE_ALT = {"uk": "OrbitLight — лого", "en": "OrbitLight — logo"}


def _render_webpage_jsonld(name: str, lang: str) -> str:
    canonical = _loc(name, lang)
    is_home = name == "home"
    breadcrumb_items = [
        {"@type": "ListItem", "position": 1, "name": "OrbitLight",
         "item": f"{SITE_URL}/{prefix_for(lang)}/"},
    ]
    if not is_home:
        breadcrumb_items.append(
            {"@type": "ListItem", "position": 2, "name": _nav_name(lang, name),
             "item": canonical},
        )
    web_page = {
        "@context": "https://schema.org",
        "@type": "WebPage",
        "name": _title(lang, name),
        "description": _desc(lang, name) or "OrbitLight — небо зараз.",
        "url": canonical,
        "inLanguage": lang,
        "isPartOf": {"@type": "WebSite", "url": f"{SITE_URL}/{prefix_for(lang)}/", "name": "OrbitLight"},
        "breadcrumb": {"@type": "BreadcrumbList", "itemListElement": breadcrumb_items},
    }
    return json.dumps(web_page, ensure_ascii=False)


def _render_news_jsonld(article: dict, lang: str) -> str:
    """NewsArticle JSON-LD for a /news/<slug> page. ``article`` is a row from
    ``database.get_news_article_by_slug``. Localized headline via title_uk in
    UA mode. Returns "" if no usable article."""
    if not article:
        return ""
    title = article.get("title_uk") or article.get("title") if lang == "uk" else article.get("title")
    slug = article.get("slug") or ""
    news_slug = slug_for_name("news", lang)
    url = f"{SITE_URL}/{prefix_for(lang)}/{news_slug}/{slug}" if slug else ""
    image = urljoin(SITE_URL + "/", article.get("image") or _OG_IMAGE)
    pub = article.get("published_date") or article.get("fetched_at") or ""
    obj = {
        "@context": "https://schema.org",
        "@type": "NewsArticle",
        "headline": title or "",
        "inLanguage": lang,
        "url": url,
        "mainEntityOfPage": url,
        "image": image if image else _OG_IMAGE,
        "datePublished": _pub_date_iso(pub),
        "author": {"@type": "Organization", "name": article.get("source") or "OrbitLight"},
        "publisher": {"@type": "Organization", "name": "OrbitLight",
                      "logo": {"@type": "ImageObject", "url": _OG_IMAGE}},
        "isPartOf": {"@type": "WebSite", "url": f"{SITE_URL}/{prefix_for(lang)}/", "name": "OrbitLight"},
    }
    return json.dumps(obj, ensure_ascii=False)


def _t_list(lang: str, *keys: str) -> list:
    """Like ``_t`` but for an array leaf (e.g. ``darksky.faq``) instead of a
    string one. Falls back to ``uk`` if the requested language is missing the
    key, same as ``_desc`` does."""
    node: object = _DICTS.get(lang) or _DICTS.get("uk")
    for k in keys:
        if isinstance(node, dict):
            node = node.get(k)
        else:
            return []
    if isinstance(node, list):
        return node
    if lang != "uk":
        return _t_list("uk", *keys)
    return []


def _render_faq_jsonld(lang: str) -> str:
    """FAQPage JSON-LD for the Dark Sky page, built from the same
    ``darksky.faq`` array the React page renders (``my-app/src/i18n/{lang}.json``)
    — one source of truth, no copy duplicated between client and server.
    Returns "" if the i18n dict has no (or an empty) FAQ block."""
    items = _t_list(lang, "darksky", "faq")
    if not items:
        return ""
    entities = []
    for item in items:
        q = (item or {}).get("q")
        a = (item or {}).get("a")
        if not q or not a:
            continue
        entities.append({
            "@type": "Question",
            "name": q,
            "acceptedAnswer": {"@type": "Answer", "text": a},
        })
    if not entities:
        return ""
    obj = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": entities,
    }
    return json.dumps(obj, ensure_ascii=False)


def _og_locale(lang: str) -> str:
    return "uk_UA" if lang == "uk" else "en_US"


def render_head(name: str, lang: str, extra_jsonld: str = "",
                overrides: dict | None = None) -> str:
    """Return the HTML <head> fragment to splice between the SEO markers.

    ``name`` is the i18n route name (e.g. ``"iss"``), ``lang`` the URL language.
    ``extra_jsonld`` (optional) is an already-serialized JSON-LD string to
    append (used for NewsArticle on news pages).
    ``overrides`` (optional) may carry ``title``, ``desc``, ``canonical``,
    ``uk_alt``, ``en_alt``, ``image`` — used for dynamic pages like news
    articles whose meta must be unique per article (per-page
    title/description/image, §4).
    """
    if lang not in _DICTS:
        lang = DEFAULT_LANG
    if name not in SLUGS and name != "404":
        name = "404"
    ov = overrides or {}
    title = ov.get("title") or _title(lang, name)
    desc = ov.get("desc") or _desc(lang, name) or "OrbitLight — небо зараз."
    image = urljoin(SITE_URL + "/", ov.get("image") or _OG_IMAGE)
    canonical = ov.get("canonical") or (_loc(name, lang) if name != "404" else f"{SITE_URL}/{prefix_for(lang)}/404")
    uk_alt = ov.get("uk_alt") or (_loc(name, "uk") if name != "404" else f"{SITE_URL}/ua/404")
    en_alt = ov.get("en_alt") or (_loc(name, "en") if name != "404" else f"{SITE_URL}/en/404")
    e = lambda s: html.escape(s, quote=True)  # noqa: E731
    jsonld = _render_webpage_jsonld(name, lang) if name != "404" else ""
    if jsonld and ov:
        page = json.loads(jsonld)
        page.update(name=title, description=desc, url=canonical)
        if ov.get("og_type") == "article" or ov.get("breadcrumb_name"):
            page["breadcrumb"]["itemListElement"].append({
                "@type": "ListItem", "position": 3, "name": ov.get("breadcrumb_name") or title, "item": canonical,
            })
        if ov.get("modified"):
            page["dateModified"] = ov["modified"]
        if ov.get("image"):
            page["image"] = image
        jsonld = json.dumps(page, ensure_ascii=False)
    robots = (
        '    <meta name="robots" content="noindex,nofollow" />\n'
        if name in _NOINDEX_NAMES or name == "404" else '    <meta name="robots" content="index,follow,max-image-preview:large" />\n'
    )
    if ov.get("noindex"):
        robots = '    <meta name="robots" content="noindex,follow" />\n'
    head = (
        f'<title>{e(title)}</title>\n'
        f'    <meta name="description" content="{e(desc)}" />\n'
        f'{robots}'
        f'    <link rel="canonical" href="{e(canonical)}" />\n'
        f'    <link rel="alternate" hreflang="uk" href="{e(uk_alt)}" />\n'
        f'    <link rel="alternate" hreflang="en" href="{e(en_alt)}" />\n'
        f'    <link rel="alternate" hreflang="x-default" href="{e(en_alt)}" />\n'
        f'    <meta property="og:type" content="{e(ov.get("og_type") or "website")}" />\n'
        f'    <meta property="og:site_name" content="OrbitLight" />\n'
        f'    <meta property="og:locale" content="{_og_locale(lang)}" />\n'
        f'    <meta property="og:locale:alternate" content="{"en_US" if lang == "uk" else "uk_UA"}" />\n'
        f'    <meta property="og:title" content="{e(title)}" />\n'
        f'    <meta property="og:description" content="{e(desc)}" />\n'
        f'    <meta property="og:url" content="{e(canonical)}" />\n'
        f'    <meta property="og:image" content="{e(image)}" />\n'
    )
    if image == _OG_IMAGE:
        # Only the default logo has known fixed dimensions — an article's own
        # photo (news `overrides["image"]`) is an arbitrary hotlinked size,
        # so guessing width/height would mislead scrapers more than omitting
        # them (Telegram/Facebook/X all handle a missing size fine).
        head += (
            f'    <meta property="og:image:type" content="image/png" />\n'
            f'    <meta property="og:image:width" content="1200" />\n'
            f'    <meta property="og:image:height" content="630" />\n'
            f'    <meta property="og:image:alt" content="{e(_OG_IMAGE_ALT.get(lang, _OG_IMAGE_ALT["en"]))}" />\n'
        )
    if image != _OG_IMAGE and ov.get("image_width") and ov.get("image_height"):
        head += (
            f'    <meta property="og:image:type" content="image/png" />\n'
            f'    <meta property="og:image:width" content="{e(str(ov["image_width"]))}" />\n'
            f'    <meta property="og:image:height" content="{e(str(ov["image_height"]))}" />\n'
            f'    <meta property="og:image:alt" content="{e(title)}" />\n'
        )
    head += (
        f'    <meta name="twitter:card" content="summary_large_image" />\n'
        f'    <meta name="twitter:title" content="{e(title)}" />\n'
        f'    <meta name="twitter:description" content="{e(desc)}" />\n'
        f'    <meta name="twitter:image" content="{e(image)}" />\n'
    )
    if jsonld:
        head += f'    <script type="application/ld+json">{jsonld.replace(chr(60), chr(92) + "u003c")}</script>'
    if extra_jsonld:
        head += f'\n    <script type="application/ld+json">{extra_jsonld.replace(chr(60), chr(92) + "u003c")}</script>'
    return head


_HEAD_BLOCK_RE = re.compile(
    r'<meta\s+name="seo-head"\s+content="start"\s*/>.*?'
    r'<meta\s+name="seo-head"\s+content="end"\s*/>',
    re.DOTALL,
)
_HTML_LANG_RE = re.compile(r'<html\s+lang="[a-zA-Z\-]+">')
_EMPTY_REACT_ROOT = re.compile(r'<div\s+id="root"\s*>\s*</div>')


def _mission_index_content(name: str, lang: str) -> str:
    """Mission facts that can be read before the React route loads."""
    mission = _MISSION_RESEARCH[name]
    e = html.escape
    uk = lang == "uk"
    planned = "заплановано" if uk else "planned"
    history = "Хронологія місії" if uk else "Mission timeline"
    sources = "Дані й джерела" if uk else "Data and sources"
    events = "".join(
        f'<li><strong>{e(event["date"])}</strong> {e(event[lang])}'
        f'{f" ({planned})" if event.get("planned") else ""}</li>'
        for event in mission["timeline"]
    )
    references = [mission["source"], mission["position"], mission["video"]]
    if archive := mission.get("archive"):
        references.append(archive)
    references.extend(mission.get("links", []))
    links = "".join(f'<li><a href="{e(ref["url"])}">{e(ref[lang])}</a></li>' for ref in references)
    return (
        f'<div id="root"><main class="wrap"><h1>{e(mission["name"])}</h1>'
        f'<p>{e(mission["overview"][lang])}</p>'
        f'<p><a href="{e(mission["overview"]["url"])}">{e(mission["source"][lang])}</a></p>'
        f'<h2>{history}</h2><ol>{events}</ol>'
        f'<h2>{sources}</h2><ul>{links}</ul></main></div>'
    )


def render_html(index_html: str, name: str, lang: str, extra_jsonld: str = "",
                overrides: dict | None = None) -> str:
    """Splice per-route head into the built index.html and set <html lang>.

    The replaceable block is delimited by ``<meta name="seo-head"
    content="start|end" />`` markers — meta tags (not HTML comments) so they
    survive Create React App's production build, which strips comments.
    """
    head = render_head(name, lang, extra_jsonld=extra_jsonld, overrides=overrides)
    out, n = _HEAD_BLOCK_RE.subn(lambda _: head, index_html, count=1)
    if n == 0:
        # Markers missing (e.g. an older build) — inject before </head> as a
        # graceful fallback so crawlers still get per-route meta.
        out = index_html.replace("</head>", head + "\n  </head>", 1)
    out = _HTML_LANG_RE.sub(f'<html lang="{lang}">', out, count=1)
    if name in _MISSION_RESEARCH:
        out = _EMPTY_REACT_ROOT.sub(lambda _: _mission_index_content(name, lang), out, count=1)
    return out


_EMBED_TITLE = {"uk": "Карта світлового забруднення — OrbitLight (вбудований віджет)",
                "en": "Light Pollution Map — OrbitLight (embed)"}
_EMBED_DESC = {"uk": "Вбудований віджет карти світлового забруднення OrbitLight.",
               "en": "Embeddable light-pollution map widget from OrbitLight."}


def render_embed_html(index_html: str, lang: str = "en") -> str:
    """Splice a small, fixed head into the built index.html for /embed/dark-sky.

    Deliberately standalone rather than built on ``render_head``/``render_html``:
    those force any route name outside ``SLUGS`` to ``"404"`` (see the
    ``if name not in SLUGS and name != "404"`` guard above), which would fight
    the fixed title/canonical an embed page needs. This reuses the same
    ``_HEAD_BLOCK_RE`` marker splice, just with a hand-built head: noindex,nofollow
    (a utility surface, not content — same treatment as /login, /account) and a
    canonical pointing at the real page so the embed never competes with it for
    search ranking.
    """
    e = lambda s: html.escape(s, quote=True)  # noqa: E731
    canonical = _loc("darksky", lang)
    title = _EMBED_TITLE.get(lang, _EMBED_TITLE["en"])
    desc = _EMBED_DESC.get(lang, _EMBED_DESC["en"])
    head = (
        f'<title>{e(title)}</title>\n'
        f'    <meta name="description" content="{e(desc)}" />\n'
        f'    <meta name="robots" content="noindex,nofollow" />\n'
        f'    <link rel="canonical" href="{e(canonical)}" />\n'
    )
    out, n = _HEAD_BLOCK_RE.subn(lambda _: head, index_html, count=1)
    if n == 0:
        out = index_html.replace("</head>", head + "\n  </head>", 1)
    out = _HTML_LANG_RE.sub(f'<html lang="{lang}">', out, count=1)
    return out


def render_admin_html(index_html: str) -> str:
    """Splice a fixed, noindex head for /admin/* — same standalone
    treatment as render_embed_html above (this route tree has no entry in
    SLUGS and no public content counterpart to canonicalize toward). Access
    itself is gated server-side by web.auth.get_current_admin, not by hiding
    the URL; noindex just keeps crawlers from linking a login-walled page."""
    head = (
        '<title>OrbitLight — Admin</title>\n'
        '    <meta name="robots" content="noindex,nofollow" />\n'
    )
    out, n = _HEAD_BLOCK_RE.subn(lambda _: head, index_html, count=1)
    if n == 0:
        out = index_html.replace("</head>", head + "\n  </head>", 1)
    out = _HTML_LANG_RE.sub('<html lang="en">', out, count=1)
    return out


def build_sitemap_index_xml() -> str:
    """sitemap-index pointing at the pages + news + images sitemaps."""
    subs = [
        (f"{SITE_URL}/sitemap-pages.xml", _LASTMOD),
        (f"{SITE_URL}/sitemap-images.xml", _LASTMOD),
    ]
    subs.extend((loc, "") for loc in news_sitemap_locations())
    items = "\n".join(
        f"  <sitemap>\n    <loc>{html.escape(loc)}</loc>\n  </sitemap>"
        for loc, lm in subs
    )
    return (
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        '<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
        + items + "\n</sitemapindex>\n"
    )


def _priority_changefreq(name: str) -> tuple[str, str]:
    if name == "home":
        return "1.0", "daily"
    if name in ("news", "events", "iss", "satellites", "weather", "launches", "darksky"):
        return "0.8", "daily"
    return "0.6", "weekly"


def build_sitemap_pages_xml() -> str:
    """Sitemap for the static pages — both languages, with hreflang alternates.

    Uses the stable ``_LASTMOD`` (import-time date) for every URL so the
    lastmod signal is consistent and trustworthy, not "today" on every crawl.
    """
    today = _LASTMOD
    urls = []
    for name in _SITEMAP_NAMES:
        if name == "home":
            # Home: emit one <url> per language, alternates point at both.
            for lang in LANGS:
                loc = _loc(name, lang)
                uk_alt = _loc(name, "uk")
                en_alt = _loc(name, "en")
                pri, freq = _priority_changefreq(name)
                urls.append(_sitemap_url(loc, today, freq, pri, uk_alt, en_alt))
        else:
            for lang in LANGS:
                loc = _loc(name, lang)
                uk_alt = _loc(name, "uk")
                en_alt = _loc(name, "en")
                pri, freq = _priority_changefreq(name)
                urls.append(_sitemap_url(loc, today, freq, pri, uk_alt, en_alt))
    from web.constellation_guides import guide_index, guide_url
    for item in guide_index()["items"]:
        for lang in LANGS:
            urls.append(_sitemap_url(guide_url(lang, item["slug"]), item.get("checked", guide_index()["checked"]),
                                     "monthly", "0.6", guide_url("uk", item["slug"]),
                                     guide_url("en", item["slug"])))
    return _wrap_urlset(urls)


def _sitemap_url(loc, lastmod, changefreq, priority, uk_alt, en_alt) -> str:
    return (
        f"  <url>\n"
        f"    <loc>{html.escape(loc)}</loc>\n"
        f"    <lastmod>{lastmod}</lastmod>\n"
        f"    <changefreq>{changefreq}</changefreq>\n"
        f"    <priority>{priority}</priority>\n"
        f'    <xhtml:link rel="alternate" hreflang="uk" href="{html.escape(uk_alt)}" />\n'
        f'    <xhtml:link rel="alternate" hreflang="en" href="{html.escape(en_alt)}" />\n'
        f'    <xhtml:link rel="alternate" hreflang="x-default" href="{html.escape(en_alt)}" />\n'
        f"  </url>"
    )


def _wrap_urlset(urls: list[str]) -> str:
    return (
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"\n'
        '        xmlns:xhtml="http://www.w3.org/1999/xhtml">\n'
        + "\n".join(urls) + "\n</urlset>\n"
    )


def news_sitemap_locations() -> list[str]:
    from database import get_news_sitemap_parts
    return [f"{SITE_URL}/sitemap-news-{part}.xml" for part in get_news_sitemap_parts()]


def build_sitemap_news_xml(part: int | None = None) -> str:
    """The legacy URL is an index; each numbered file covers a stable ID range."""
    if part is None:
        items = "".join(f"<sitemap><loc>{html.escape(loc)}</loc></sitemap>" for loc in news_sitemap_locations())
        return ('<?xml version="1.0" encoding="UTF-8"?>\n'
                '<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'
                + items + '</sitemapindex>')
    from database import get_news_sitemap_articles
    articles = get_news_sitemap_articles(part)
    if not articles:
        raise LookupError("Unknown news sitemap")
    urls: list[str] = []

    news_slugs = {lang: slug_for_name("news", lang) for lang in LANGS}
    seen = set()
    for a in articles:
        slug = a.get("slug")
        if not slug or slug in seen:
            continue
        seen.add(slug)
        pub = a.get("published_date") or a.get("fetched_at")
        pub_iso = _pub_date_iso(pub)
        try:
            published = datetime.fromisoformat(pub_iso.replace("Z", "+00:00"))
            if published.tzinfo is None:
                published = published.replace(tzinfo=timezone.utc)
            recent = timedelta(0) <= datetime.now(timezone.utc) - published <= timedelta(days=2)
        except (ValueError, TypeError):
            pub_iso = ""
            recent = False
        title_uk = a.get("title_uk") or a.get("title") or ""
        title_en = a.get("title") or ""
        for lang in LANGS:
            loc = f"{SITE_URL}/{prefix_for(lang)}/{news_slugs[lang]}/{slug}"
            uk_alt = f"{SITE_URL}/ua/{news_slugs['uk']}/{slug}"
            en_alt = f"{SITE_URL}/en/{news_slugs['en']}/{slug}"
            # news:news markup. `publication_date`/`title` are required
            # siblings of `publication` directly under `news:news` — NOT
            # nested inside `publication` (GSC flags the article title/date
            # as "missing tag" under the `publication` parent when they're
            # misplaced there, since the protocol only allows `name`/
            # `language` inside `publication`).
            news_block = (
                "    <news:news>\n"
                f"      <news:publication>\n"
                f"        <news:name>OrbitLight</news:name>\n"
                f"        <news:language>{lang}</news:language>\n"
                "      </news:publication>\n"
                f"      <news:publication_date>{pub_iso}</news:publication_date>\n"
                f"      <news:title>{html.escape(title_uk if lang == 'uk' else title_en)}</news:title>\n"
                "    </news:news>\n"
            )
            if not recent:
                news_block = ""
            lastmod = f"    <lastmod>{pub_iso}</lastmod>\n" if pub_iso else ""
            url = (
                f"  <url>\n"
                f"    <loc>{html.escape(loc)}</loc>\n"
                f"{lastmod}"
                f"    {news_block}"
                f'    <xhtml:link rel="alternate" hreflang="uk" href="{html.escape(uk_alt)}" />\n'
                f'    <xhtml:link rel="alternate" hreflang="en" href="{html.escape(en_alt)}" />\n'
                f'    <xhtml:link rel="alternate" hreflang="x-default" href="{html.escape(en_alt)}" />\n'
                f"  </url>"
            )
            urls.append(url)
    # Empty news sitemap must still be valid + declare the news namespace so
    # GSC accepts it even before any articles are indexed.
    return (
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"\n'
        '        xmlns:xhtml="http://www.w3.org/1999/xhtml"\n'
        '        xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">\n'
        + "\n".join(urls) + "\n</urlset>\n"
    )


def build_robots_txt() -> str:
    return (
        "User-agent: *\n"
        "Allow: /ua/\n"
        "Allow: /en/\n"
        "Allow: /apod-img/\n"
        "Allow: /galaxy-img/\n"
        "Disallow: /api/\n"
        "Disallow: /admin\n"
        "Disallow: /admin/\n"
        "Disallow: /*?lang=\n"
        f"\nSitemap: {SITE_URL}/sitemap.xml\n"
    )


# --- Image sitemap ------------------------------------------------------------
#
# The site hosts a lot of indexable imagery that's mirrored locally:
# ``data/apod/YYYY/MM/DD-full.<ext>`` (APOD gallery) and
# ``data/galaxies/<key>/<nasa_id>-full.<ext>`` (per-galaxy galleries). An image
# sitemap exposes these to Google Images so they can be discovered and indexed
# for image search — valuable for an astronomy site. Each ``<url>`` points at
# the real page that hosts the images (the gallery index for APOD, the
# per-galaxy page for galaxies) in both languages.

_APOD_IMG_DIR = Path(__file__).resolve().parent.parent / "data" / "apod"
_GAL_IMG_DIR = Path(__file__).resolve().parent.parent / "data" / "galaxies"
_IMG_SITEMAP_TTL = 3600  # cache the disk scan for an hour
_img_sitemap_cache: tuple[float, str] | None = None


def _collect_apod_images() -> list[str]:
    """URLs of locally-mirrored APOD ``*-full`` images (the canonical hi-res)."""
    out: list[str] = []
    if not _APOD_IMG_DIR.is_dir():
        return out
    for full in sorted(_APOD_IMG_DIR.rglob("*-full.*")):
        rel = full.relative_to(_APOD_IMG_DIR).as_posix()  # YYYY/MM/DD-full.jpg
        out.append(f"{SITE_URL}/apod-img/{rel}")
    return out


def _collect_galaxy_images() -> dict[str, list[str]]:
    """galaxy slug -> [image URLs] for each galaxy's ``*-full`` photos."""
    out: dict[str, list[str]] = {}
    if not _GAL_IMG_DIR.is_dir():
        return out
    for key_dir in sorted(_GAL_IMG_DIR.iterdir()):
        if not key_dir.is_dir():
            continue
        imgs = [
            f"{SITE_URL}/galaxy-img/{key_dir.name}/{f.name}"
            for f in sorted(key_dir.glob("*-full.*"))
        ]
        if imgs:
            out[key_dir.name] = imgs
    return out


def _image_url_entry(page_loc: str, images: list[tuple[str, str]]) -> str:
    """One ``<url>`` with N ``<image:image>`` children. ``images`` is a list of
    (image_url, title) tuples."""
    blocks = "\n".join(
        "    <image:image>\n"
        f"      <image:loc>{html.escape(loc)}</image:loc>\n"
        f"      <image:title>{html.escape(title)}</image:title>\n"
        "    </image:image>"
        for loc, title in images
    )
    return (
        "  <url>\n"
        f"    <loc>{html.escape(page_loc)}</loc>\n"
        f"{blocks}\n"
        "  </url>"
    )


def build_sitemap_images_xml() -> str:
    """Image sitemap for mirrored APOD + galaxy photos, both languages.

    Cached in-process for an hour so a sitemap fetch never re-scans the disk.
    Returns a valid (possibly empty) image urlset if the dirs are absent — a
    fresh deploy before any ingest must not 500 on /sitemap-images.xml.
    """
    global _img_sitemap_cache
    now = time.time()
    if _img_sitemap_cache and (now - _img_sitemap_cache[0]) < _IMG_SITEMAP_TTL:
        return _img_sitemap_cache[1]

    gallery_slug = {lang: slug_for_name("gallery", lang) for lang in LANGS}
    galaxies_slug = {lang: slug_for_name("galaxies", lang) for lang in LANGS}

    # Galaxy display names (best-effort; degrade to the slug if unavailable).
    gal_names: dict = {}
    try:
        from services.galaxies import GALAXY_BY_SLUG
        gal_names = GALAXY_BY_SLUG
    except Exception:  # noqa: BLE001 — never break the sitemap
        gal_names = {}

    urls: list[str] = []
    # APOD: the gallery index page hosts every APOD card, so list all mirrored
    # images under it (one <url> per language). Per-date share pages don't
    # exist as server routes, so the gallery index is the canonical host.
    apod_imgs = _collect_apod_images()
    if apod_imgs:
        apod_images = [(u, "Astronomy Picture of the Day (APOD)") for u in apod_imgs]
        for lang in LANGS:
            page = f"{SITE_URL}/{prefix_for(lang)}/{gallery_slug[lang]}"
            urls.append(_image_url_entry(page, apod_images))

    # Galaxies: each per-galaxy page hosts that galaxy's photos (one <url> per
    # galaxy per language).
    for key, imgs in sorted(_collect_galaxy_images().items()):
        info = gal_names.get(key, {})
        name_uk = info.get("name_uk") or info.get("name") or key
        name_en = info.get("name_en") or info.get("name") or key
        for lang in LANGS:
            page = f"{SITE_URL}/{prefix_for(lang)}/{galaxies_slug[lang]}/{key}"
            title = name_uk if lang == "uk" else name_en
            urls.append(_image_url_entry(page, [(u, title) for u in imgs]))

    xml = (
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"\n'
        '        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n'
        + "\n".join(urls) + "\n</urlset>\n"
    )
    _img_sitemap_cache = (now, xml)
    return xml


def _today() -> str:
    from datetime import date
    return date.today().isoformat()
