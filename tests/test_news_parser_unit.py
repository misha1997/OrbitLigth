"""Offline regression cases for publisher markup and media extraction."""
import unittest

from parsers.news import NewsParser
from parsers.news_html import media_url, prepare_news_html, trim_body_media

BASE = 'https://publisher.example/articles/story'
PROSE = 'Researchers have released a detailed new observation of an unusual planet.'


class NewsParserTests(unittest.TestCase):
    def test_lazy_single_quoted_images_and_attribute_entities(self):
        body, images, _ = NewsParser._clean_body_html(
            f"<p>{PROSE}</p><img src='data:image/gif;base64,AA' data-src='/photo.jpg?w=800&amp;h=450'>", BASE)
        self.assertIn('[IMG:0]', body)
        self.assertEqual(images, ['https://publisher.example/photo.jpg?w=800&h=450'])

    def test_srcset_image_without_src(self):
        _, images, _ = NewsParser._clean_body_html(
            "<img srcset='/small.jpg 320w, /large.jpg 1280w'>", BASE)
        self.assertEqual(images, ['https://publisher.example/large.jpg'])

    def test_iframe_quotes_lazy_source_and_entities(self):
        body, _, videos = NewsParser._clean_body_html(
            "<p>Video follows.</p><iframe data-src='//www.youtube.com/embed/178AiyS7QXo?rel=0&amp;start=10'></iframe>", BASE)
        self.assertIn('[VIDEO:0]', body)
        self.assertEqual(videos, ['https://www.youtube.com/embed/178AiyS7QXo?rel=0&start=10'])

    def test_direct_and_nested_html5_video_with_query_strings(self):
        body, _, videos = NewsParser._clean_body_html(
            "<video src='/clip.mp4?download=1'></video>"
            "<video><source src='/animation.webm?token=abc&amp;v=2'>Enable JavaScript to watch this video.</video>", BASE)
        self.assertEqual(videos, ['https://publisher.example/clip.mp4?download=1', 'https://publisher.example/animation.webm?token=abc&v=2'])
        self.assertEqual(body, '[VIDEO:0]\n\n[VIDEO:1]')

    def test_scripts_navigation_and_nested_author_widgets_are_removed(self):
        body, images, _ = NewsParser._clean_body_html(
            f'<script><p>Ad copy that must never appear in the article body.</p></script>'
            f'<nav><p>Navigation that must never appear in the article body.</p></nav>'
            f'<p>{PROSE}</p><div class="author-bio"><div><p>Author biography that must never appear in the article body.</p>'
            f'<img src="/portrait.jpg"></div></div><p>{PROSE}</p>', BASE)
        self.assertEqual(body, f'{PROSE}\n\n{PROSE}')
        self.assertEqual(images, [])

    def test_nasa_promo_widgets_are_still_excluded(self):
        body, images, _ = NewsParser._clean_body_html(
            f'<p>{PROSE}</p><div class="wp-block-nasa-blocks-topic-cards"><div><img src="/promo.jpg">'
            '<p>This is a promotional card unrelated to the main article.</p></div></div>', BASE)
        self.assertEqual(body, PROSE)
        self.assertEqual(images, [])

    def test_invalid_numeric_entities_do_not_abort_an_item(self):
        text = NewsParser._clean_html_entities('planet &apos;b&apos; &copy; &#99999999999; &#x110000;')
        self.assertEqual(text, "planet 'b' © � �")

    def test_non_web_images_are_not_persisted(self):
        _, images, _ = NewsParser._clean_body_html('<img src="data:image/png;base64,AAA"><img src="javascript:alert(1)">', BASE)
        self.assertEqual(images, [])
        self.assertEqual(media_url('//images.example/a.jpg', BASE), 'https://images.example/a.jpg')

    def test_media_past_the_article_end_is_not_stored(self):
        body = PROSE + '\n\n[IMG:0]'
        self.assertEqual(trim_body_media(body, ['figure', 'widget'], ['video']), (body, ['figure'], []))

    def test_rss_soft_line_breaks_do_not_split_paragraphs(self):
        body, _, _ = NewsParser._clean_body_html('<p>One line\nwrapped in HTML.</p><p>New paragraph.</p>', BASE)
        self.assertEqual(body, 'One line wrapped in HTML.\n\nNew paragraph.')

    def test_rss_keeps_the_end_of_long_articles_and_deduplicates_media(self):
        body, images, videos = NewsParser._clean_body_html(
            '<p>' + 'a' * 6100 + '</p><img src="/photo.jpg"><img src="/photo.jpg">'
            '<iframe src="https://www.youtube.com/embed/178AiyS7QXo"></iframe><p>Next steps.</p>', BASE)
        self.assertTrue(body.endswith('Next steps.'))
        self.assertEqual(body.count('[IMG:0]'), 1)
        self.assertEqual(images, ['https://publisher.example/photo.jpg'])
        self.assertEqual(videos, ['https://www.youtube.com/embed/178AiyS7QXo'])

    def test_live_page_preserves_short_paragraphs_and_the_end_of_long_articles(self):
        data = NewsParser._parse_article_html(
            f'<article><p>{PROSE * 100}</p><h2>Next steps</h2><p>Testing starts Monday.</p></article>', BASE)
        self.assertIn(PROSE * 100, data['body'])
        self.assertTrue(data['body'].endswith('Next steps\n\nTesting starts Monday.'))

    def test_preparation_keeps_prose_after_self_closing_widgets(self):
        result = prepare_news_html(f'<aside/><div class="entry-content"><p>{PROSE}</p></div>')
        self.assertIn(PROSE, result)

    def test_publisher_404_template_with_success_status_is_not_an_article(self):
        result = NewsParser._parse_article_html('<section class="error-404"><p>Go back to Earth to get your bearings.</p></section>', BASE)
        self.assertEqual(result, {'body': '', 'image': '', 'body_images': [], 'body_videos': []})

    def test_esa_redesigned_articles_modules_ignores_related_cards_and_share(self):
        esa_html = (
            '<meta property="og:image" content="https://media.esa.int/cover.jpg">'
            '<main id="main">'
            '<section class="articles-modules articles-modules__text-only light-component">'
            f'<p>{PROSE}</p></section>'
            '<div class="interactive-media-modal"><p>Modal credit text</p></div>'
            '<section class="articles-modules articles-modules__text-image light-component">'
            '<img src="https://media.esa.int/inline.webp"><p>Second section paragraph.</p></section>'
            '<section class="articles-modules articles-modules__share light-component"><p>Share this</p></section>'
            '<article class="box box--clickable"><p>New brain for Galileo</p></article>'
            '</main>'
        )
        result = NewsParser._parse_article_html(esa_html, 'https://www.esa.int/articles/space/hera')
        self.assertIn(PROSE, result['body'])
        self.assertIn('[IMG:0]', result['body'])
        self.assertIn('Second section paragraph.', result['body'])
        self.assertNotIn('New brain for Galileo', result['body'])
        self.assertNotIn('Modal credit text', result['body'])
        self.assertNotIn('Share this', result['body'])
        self.assertEqual(result['image'], 'https://media.esa.int/cover.jpg')
        self.assertEqual(result['body_images'], ['https://media.esa.int/inline.webp'])


if __name__ == '__main__':
    unittest.main()
