"""Source previews and media accepted by the news editor."""

from html import unescape
from io import BytesIO
from pathlib import Path
import re
from urllib.parse import parse_qs, unquote, urljoin, urlsplit
from uuid import uuid4

from PIL import Image, ImageOps
import requests

from parsers.news import NewsParser
from parsers.news_html import prepare_news_html

_DATA = Path(__file__).resolve().parents[1] / 'data'
IMAGE_LIMIT = 8 * 1024 * 1024
VIDEO_LIMIT = 24 * 1024 * 1024
_PAGE_LIMIT = 4 * 1024 * 1024
_DIRECT_VIDEO = re.compile(r'\.(?:mp4|webm|ogv|ogg)$', re.I)
_YOUTUBE_ID = re.compile(r'[A-Za-z0-9_-]{11}')


class NewsMediaError(ValueError):
    pass


def web_link(value: str) -> str:
    value = unescape(value.strip())
    try:
        url = urlsplit(value)
        if (url.scheme in ('http', 'https') and url.hostname and not url.username
                and not url.password and not re.search(r'[\s\\<>]', value) and len(value) <= 500):
            return value
    except ValueError:
        pass
    raise NewsMediaError('invalid_url')


def photo_link(value: str) -> str:
    path = unquote(value.split('?', 1)[0])
    if (value.startswith(('/news-cover-img/', '/news-img/')) and len(value) <= 500
            and '..' not in path.split('/') and not re.search(r'[\\\s<>]', path)):
        return value
    return web_link(value)


def video_link(value: str) -> str:
    if re.fullmatch(r'/news-video/[a-f0-9]{32}\.(?:mp4|webm)', value):
        return value
    value = web_link(value)
    url = urlsplit(value)
    host = url.hostname
    path = url.path.strip('/').split('/')
    if host in ('youtube.com', 'www.youtube.com', 'm.youtube.com', 'youtu.be', 'www.youtube-nocookie.com', 'youtube-nocookie.com'):
        if host == 'youtu.be':
            video_id = path[0]
        elif path[0] == 'watch':
            video_id = parse_qs(url.query).get('v', [''])[0]
        elif len(path) == 2 and path[0] in ('embed', 'shorts', 'live'):
            video_id = path[1]
        else:
            video_id = ''
        if _YOUTUBE_ID.fullmatch(video_id):
            if path[0] == 'embed' and url.scheme == 'https':
                return value
            return f'https://www.youtube.com/embed/{video_id}'
    elif host in ('vimeo.com', 'www.vimeo.com', 'player.vimeo.com'):
        video_id = path[-1]
        if re.fullmatch(r'[0-9]+', video_id):
            if host == 'player.vimeo.com' and path[0] == 'video' and url.scheme == 'https':
                return value
            return f'https://player.vimeo.com/video/{video_id}'
    elif _DIRECT_VIDEO.search(url.path):
        return value
    raise NewsMediaError('unsupported_video')


def store_editor_asset(raw: bytes, kind: str) -> str:
    name = uuid4().hex
    if kind == 'image':
        folder = _DATA / 'news_covers' / 'editorial'
        try:
            with Image.open(BytesIO(raw)) as original:
                if original.width * original.height > 32_000_000:
                    raise NewsMediaError('image_dimensions')
                image = ImageOps.exif_transpose(original).convert('RGBA' if original.mode in ('P', 'RGBA', 'LA') else 'RGB')
                image.thumbnail((1920, 1920))
                folder.mkdir(parents=True, exist_ok=True)
                image.save(folder / f'{name}.webp', 'WEBP', quality=88)
        except (Image.DecompressionBombError, OSError) as exc:
            raise NewsMediaError('invalid_image') from exc
        return f'/news-cover-img/editorial/{name}.webp'
    if len(raw) > 16 and raw[4:8] == b'ftyp' and raw[8:12] not in (b'avif', b'avis', b'heic', b'mif1', b'msf1'):
        ext = 'mp4'
    elif raw.startswith(bytes.fromhex('1a45dfa3')) and b'webm' in raw[:128]:
        ext = 'webm'
    else:
        raise NewsMediaError('invalid_video')
    folder = _DATA / 'news_videos'
    folder.mkdir(parents=True, exist_ok=True)
    (folder / f'{name}.{ext}').write_bytes(raw)
    return f'/news-video/{name}.{ext}'


def _publisher_link(value: str) -> tuple[str, dict]:
    value = web_link(value)
    parsed = urlsplit(value)
    try:
        if parsed.port not in (None, 80 if parsed.scheme == 'http' else 443):
            raise NewsMediaError('unsupported_source')
    except ValueError as exc:
        raise NewsMediaError('unsupported_source') from exc
    for feed in NewsParser.FEEDS:
        domain = urlsplit(feed['url']).hostname.removeprefix('www.')
        if parsed.hostname == domain or parsed.hostname.endswith('.' + domain):
            return value, feed
    raise NewsMediaError('unsupported_source')


def read_editor_source(value: str) -> dict:
    """Fetch supported publishers, including validation at every redirect."""
    try:
        for _ in range(5):
            url, feed = _publisher_link(value)
            with requests.get(url, timeout=(5, 12), allow_redirects=False, stream=True,
                              headers={'User-Agent': 'Mozilla/5.0 (compatible; NEOwatchBot/1.0)'}) as response:
                if response.is_redirect:
                    value = urljoin(url, response.headers['Location'])
                    continue
                if response.status_code != 200:
                    raise NewsMediaError('fetch_failed')
                page = bytearray()
                for chunk in response.iter_content(chunk_size=65536):
                    page.extend(chunk)
                    if len(page) > _PAGE_LIMIT:
                        raise NewsMediaError('source_too_long')
                encoding = response.encoding
                html = page.decode(encoding if encoding and encoding.lower() != 'iso-8859-1' else 'utf-8', errors='replace')
                break
        else:
            raise NewsMediaError('fetch_failed')
    except (requests.RequestException, LookupError) as exc:
        raise NewsMediaError('fetch_failed') from exc

    draft = NewsParser._parse_article_html(html, url)
    if not draft['body']:
        raise NewsMediaError('empty_body')
    prepared = prepare_news_html(html)
    meta = re.search(r'<meta\b[^>]*\bproperty="og:title"[^>]*>', prepared, re.I)
    title = re.search(r'\bcontent="([^"]+)"', meta[0], re.I) if meta else None
    heading = re.search(r'<h1\b[^>]*>(.*?)</h1>', prepared, re.I | re.S) if not title else None
    title_text = title[1] if title else re.sub(r'<[^>]*>', '', heading[1]) if heading else ''
    def usable_url(normalize, url):
        try:
            return normalize(url)
        except NewsMediaError:
            return None

    return {
        **draft,
        'image': usable_url(photo_link, draft['image']) or '',
        'body_images': [usable_url(photo_link, src) for src in draft['body_images']],
        'body_videos': [usable_url(video_link, src) for src in draft['body_videos']],
        'title': ' '.join(unescape(title_text).split())[:500],
        'source': feed['source'],
    }
