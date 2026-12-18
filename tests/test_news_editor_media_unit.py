"""Validate editor media, safe publisher imports, and transactional saves."""

from io import BytesIO
from pathlib import Path
from tempfile import TemporaryDirectory
import unittest
from unittest.mock import MagicMock, patch

from PIL import Image

from database.news import NewsEditConflict, create_news_article_manual, update_news_article
from services.news_editor_media import NewsMediaError, read_editor_source, store_editor_asset, video_link
from utils.translator import Translator
from web.admin_api import ArticlePayload, _editor_fields


class MediaTests(unittest.TestCase):
    def test_video_sharing_links_become_embeds_and_direct_files_survive(self):
        identifier = '178AiyS7QXo'
        for url in (f'https://youtu.be/{identifier}', f'https://www.youtube.com/watch?v={identifier}',
                    f'https://www.youtube.com/shorts/{identifier}'):
            self.assertEqual(video_link(url), f'https://www.youtube.com/embed/{identifier}')
        self.assertEqual(video_link('https://vimeo.com/12345678'), 'https://player.vimeo.com/video/12345678')
        direct = 'https://example.com/movie.mp4?quality=hd'
        self.assertEqual(video_link(direct), direct)
        with self.assertRaisesRegex(NewsMediaError, 'unsupported_video'):
            video_link('https://www.youtube.com.example.org/embed/' + identifier)

    def test_upload_reencodes_photos_and_validates_video_container(self):
        original = BytesIO()
        Image.new('RGB', (2200, 1500), 'orange').save(original, 'PNG')
        with TemporaryDirectory() as folder, patch('services.news_editor_media._DATA', Path(folder)):
            image = store_editor_asset(original.getvalue(), 'image')
            with Image.open(Path(folder) / 'news_covers' / image.split('/', 2)[2]) as output:
                self.assertEqual(output.width, 1920)
                self.assertEqual(output.format, 'WEBP')
            video = store_editor_asset(b'\x00\x00\x00\x18ftypisom' + b'\0' * 12, 'video')
            self.assertTrue((Path(folder) / 'news_videos' / video.rsplit('/', 1)[1]).exists())
            with self.assertRaisesRegex(NewsMediaError, 'invalid_video'):
                store_editor_asset(b'<html>not a video</html>', 'video')

    def test_import_preserves_publisher_title_and_refuses_external_redirect(self):
        response = MagicMock(status_code=200, is_redirect=False, encoding='utf-8')
        response.__enter__.return_value = response
        response.iter_content.return_value = [b'<meta property="og:title" content="The Moon &amp; us">'
                                              b'<article><p>The lunar team shared its first results.</p></article>']
        with patch('services.news_editor_media.requests.get', return_value=response) as get:
            result = read_editor_source('https://science.nasa.gov/story')
            self.assertEqual(result['title'], 'The Moon & us')
            self.assertIn('first results', result['body'])
            self.assertEqual(result['source'], 'NASA')
            self.assertFalse(get.call_args.kwargs['allow_redirects'])
            response.is_redirect = True
            response.headers = {'Location': 'https://example.org/'}
            get.reset_mock()
            with self.assertRaisesRegex(NewsMediaError, 'unsupported_source'):
                read_editor_source('https://science.nasa.gov/story')
            get.assert_called_once()

    def test_editor_requires_assets_referenced_in_either_language(self):
        payload = ArticlePayload(body='[IMG:2]\nImage credit', body_uk='[IMG:2]\nАвтор фото',
                                 images=[{'position': 2, 'src': 'https://example.com/photo.webp'}], videos=[])
        fields, images, videos = _editor_fields(payload)
        self.assertEqual(fields['body_uk'], '[IMG:2]\nАвтор фото')
        self.assertEqual(images[0]['position'], 2)
        self.assertEqual(videos, [])
        with self.assertRaisesRegex(NewsMediaError, 'missing_media'):
            _editor_fields(payload.model_copy(update={'body_uk': '[IMG:3]'}))

    def test_lazy_translation_preserves_caption_and_paragraph_boundaries(self):
        body = '## A heading\n\n[IMG:2]\nA caption\n\nA paragraph\n\n[VIDEO:4]'
        with patch('utils.translator._translate', return_value=['Заголовок', 'Підпис', 'Абзац']) as translate:
            result = Translator.translate_body(body)
        translate.assert_called_once_with(['A heading', 'A caption', 'A paragraph'], 'EN', 'UK')
        self.assertEqual(result, '## Заголовок\n\n[IMG:2]\nПідпис\n\nАбзац\n\n[VIDEO:4]')


class MediaTransactionTests(unittest.TestCase):
    def setUp(self):
        self.conn = self.enterContext(patch('database.news.get_db_connection')).return_value
        self.cursor = self.conn.cursor.return_value

    def test_create_accepts_source_and_media_in_one_transaction(self):
        self.cursor.lastrowid = 11
        self.cursor.fetchone.side_effect = [None, (11, 'Moon', 'NASA')]
        self.cursor.column_names = ('id', 'title', 'source')
        self.cursor.fetchall.return_value = []
        article = create_news_article_manual({'title': 'Moon', 'source': 'NASA', 'url': 'https://www.nasa.gov/moon'},
                                             images=[{'position': 0, 'src': 'https://www.nasa.gov/photo.jpg'}], videos=[])
        self.assertEqual(article['id'], 11)
        sql, columns = next(call.args for call in self.cursor.execute.call_args_list if 'INSERT INTO news_articles' in call.args[0])
        self.assertEqual(sql.count('source'), 1)
        self.assertIn('https://www.nasa.gov/moon', columns)
        self.cursor.executemany.assert_called_once()
        self.conn.commit.assert_called_once()

    def test_revision_conflict_prevents_media_replacement(self):
        self.cursor.rowcount = 0
        with self.assertRaises(NewsEditConflict):
            update_news_article(7, {'body': 'New'}, images=[], videos=[], revision=4)
        self.cursor.execute.assert_called_once()
        self.assertIn('editor_revision = %s', self.cursor.execute.call_args.args[0])
        self.conn.rollback.assert_called_once()
        self.conn.commit.assert_not_called()

    def test_save_preserves_cached_images_when_positions_change(self):
        self.cursor.rowcount = 1
        self.cursor.fetchall.return_value = [('https://example.com/figure.jpg', 'moon/0-full.jpg', 'moon/0-thumb.jpg')]
        self.assertTrue(update_news_article(7, {'body': '[IMG:2]'}, revision=4,
                                            images=[{'position': 2, 'src': 'https://example.com/figure.jpg'}]))
        self.assertEqual(self.cursor.executemany.call_args.args[1], [
            (7, 2, 'https://example.com/figure.jpg', 'moon/0-full.jpg', 'moon/0-thumb.jpg'),
        ])
        self.conn.commit.assert_called_once()
