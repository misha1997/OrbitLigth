"""Exercise the Gemini request and reject truncated or unsafe drafts offline."""

import json
import unittest
from unittest.mock import patch

import requests

from services.news_editorial import EditorialError, edit_pending_news, make_news_draft


URL = 'https://publisher.example/news/moon'
STORY = 'The lunar lander finished a scheduled communications test ahead of launch. ' * 100
ENDING = 'The next test is scheduled for 15 January.'
ARTICLE = {'url': URL, 'title': 'Lunar lander completes test', 'body': STORY[:150]}
EN = {'excerpt': 'The lunar lander passed a communications test.', 'lead': 'A lunar lander completed a test before launch.',
      'sections': [{'heading': 'The next test', 'paragraphs': [ENDING]}]}
UK = {'excerpt': 'Місячний апарат пройшов перевірку зв’язку.', 'lead': 'Перед запуском апарат випробував систему зв’язку.',
      'sections': [{'heading': 'Наступна перевірка', 'paragraphs': ['Її заплановано на 15 січня.']}]}


class NewsEditorialTests(unittest.TestCase):
    def setUp(self):
        self.enterContext(patch('services.news_editorial.GEMINI_API_KEY', 'test-key'))
        self.source = self.enterContext(patch('services.news_editorial.NewsParser.get_article_content'))
        self.source.return_value = {'body': '\n\n'.join((STORY, '[IMG:0]', ENDING)), 'image': URL + '/cover.jpg'}
        self.post = self.enterContext(patch('services.news_editorial.requests.post'))
        self.post.return_value.status_code = 200
        self.draft = {'title_uk': 'Місячний апарат завершив перевірку', 'en': EN, 'uk': UK}
        self.set_output(self.draft)

    def set_output(self, draft, finish='STOP'):
        self.post.return_value.json.return_value = {'candidates': [{
            'finishReason': finish, 'content': {'parts': [{'text': json.dumps(draft)}]},
        }]}

    def test_full_source_returns_two_formatted_editions_and_publisher_cover(self):
        fields = make_news_draft(ARTICLE)
        request = self.post.call_args.kwargs
        source = json.loads(request['json']['contents'][0]['parts'][0]['text'])
        self.assertTrue(source['body'].endswith(ENDING))
        self.assertNotIn('[IMG:0]', source['body'])
        self.assertEqual(request['headers']['x-goog-api-key'], 'test-key')
        self.assertIn('responseJsonSchema', request['json']['generationConfig'])
        self.assertEqual(fields['image'], URL + '/cover.jpg')
        self.assertTrue(fields['body'].endswith(f'## The next test\n\n{ENDING}'))
        self.assertIn('## Наступна перевірка', fields['body_uk'])

    def test_stored_rss_is_available_to_the_worker_but_admin_requires_a_fresh_source(self):
        self.source.return_value = {'body': '', 'image': ''}
        article = dict(ARTICLE, image='/news-cover-img/42.webp')
        self.assertEqual(make_news_draft(article)['image'], article['image'])
        self.post.reset_mock()
        with self.assertRaisesRegex(EditorialError, 'insufficient_source_text'):
            make_news_draft(article, allow_stored_body=False)
        self.post.assert_not_called()

    def test_rejects_partial_response_and_generated_media(self):
        self.set_output(self.draft, finish='MAX_TOKENS')
        with self.assertRaisesRegex(EditorialError, 'invalid_gemini_draft'):
            make_news_draft(ARTICLE)
        self.set_output(dict(self.draft, uk=dict(UK, lead='[IMG:3]')))
        with self.assertRaisesRegex(EditorialError, 'invalid_gemini_draft'):
            make_news_draft(ARTICLE)

    def test_missing_key_and_timeout_are_safe_to_report(self):
        with patch('services.news_editorial.GEMINI_API_KEY', ''), self.assertRaisesRegex(EditorialError, 'gemini_not_configured'):
            make_news_draft(ARTICLE)
        self.source.assert_not_called()
        self.post.side_effect = requests.Timeout('provider detail')
        with self.assertRaisesRegex(EditorialError, '^gemini_unavailable$'):
            make_news_draft(ARTICLE)

    def test_worker_leaves_article_pending_when_gemini_is_unavailable(self):
        row = dict(ARTICLE, id=7, slug='moon')
        with patch('database.news.get_pending_news_editorials', return_value=[row]), \
             patch('database.news.finish_news_editorial') as finish, \
             patch('services.news_editorial.make_news_draft', side_effect=EditorialError('gemini_unavailable')), \
             self.assertLogs('services.news_editorial', level='WARNING'):
            edit_pending_news()
        finish.assert_not_called()
