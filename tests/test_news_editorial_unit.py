"""Exercise the Gemini request and reject truncated or unsafe drafts offline."""

import json
import re
import unittest
from unittest.mock import Mock, patch

import requests

from services.news_editorial import EditorialError, edit_pending_news, generate_news_draft, make_news_draft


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
        self.enterContext(patch('services.news_editorial.GEMINI_NEWS_MODEL', 'gemini-3.5-flash-lite'))
        self.source = self.enterContext(patch('services.news_editorial.NewsParser.get_article_content'))
        self.source.return_value = {'body': '\n\n'.join((STORY, '[IMG:0]', ENDING)), 'image': URL + '/cover.jpg'}
        self.post = self.enterContext(patch('services.news_editorial.requests.post'))
        self.post.return_value.status_code = 200
        self.draft = {
            'title_uk': 'Місячний апарат завершив перевірку',
            'media_tokens': [], 'en': EN, 'uk': UK,
        }
        self.set_output(self.draft)

    def set_output(self, draft, finish='STOP'):
        plan = {
            'outline': [{
                'heading': section['heading'],
                'key_facts': [
                    fact for p in section['paragraphs']
                    for fact in [re.sub(r'\[(?:IMG|VIDEO):\d+\]', '', p).strip()]
                    if fact
                ] or ['Source fact'],
            } for section in draft['en']['sections']],
            'media_tokens': draft['media_tokens'],
        }
        self.plan_response = Mock(status_code=200)
        self.plan_response.json.return_value = {'candidates': [{
            'finishReason': finish, 'content': {'parts': [{'text': json.dumps(plan)}]},
        }]}
        self.article_response = Mock(status_code=200)
        self.article_response.json.return_value = {'candidates': [{
            'finishReason': finish, 'content': {'parts': [{'text': json.dumps(draft)}]},
        }]}
        self.post.return_value = self.article_response
        self.post.side_effect = [self.plan_response, self.article_response]

    def test_full_source_returns_two_formatted_editions_and_publisher_cover(self):
        fields = make_news_draft(ARTICLE)
        request = self.post.call_args.kwargs
        source = json.loads(request['json']['contents'][0]['parts'][0]['text'])
        self.assertTrue(source['body'].endswith(ENDING))
        self.assertEqual(source['plan']['media_tokens'], [])
        self.assertEqual(source['plan']['outline'][0]['heading'], 'The next test')
        self.assertNotIn('[IMG:0]', source['body'])
        self.assertEqual(request['headers']['x-goog-api-key'], 'test-key')
        self.assertIn('responseJsonSchema', request['json']['generationConfig'])
        schema = request['json']['generationConfig']['responseJsonSchema']
        self.assertEqual(schema['properties']['en']['properties']['sections']['maxItems'], 10)
        self.assertEqual(schema['properties']['en']['properties']['sections']['items']['properties']['paragraphs']['maxItems'], 8)
        self.assertEqual(request['json']['generationConfig']['maxOutputTokens'], 32768)
        self.assertIn('Preserve every substantive fact', request['json']['systemInstruction']['parts'][0]['text'])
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

    def test_generated_media_markers_are_validated_and_preserved(self):
        draft = {
            'title': 'Lunar test', 'title_uk': 'Місячне випробування',
            'media_tokens': ['[IMG:0]', '[VIDEO:1]'],
            'en': dict(EN, sections=[{'heading': 'The test', 'paragraphs': ['[IMG:0]', '[VIDEO:1]', ENDING]}]),
            'uk': dict(UK, sections=[{'heading': 'Перевірка', 'paragraphs': ['[IMG:0]', '[VIDEO:1]', 'Наступна перевірка.']}]),
        }
        self.set_output(draft)
        fields = generate_news_draft(
            'Lunar test', STORY + '\n\n[IMG:0]\n\n[VIDEO:1]',
            rewrite_title=True,
            media=[{'kind': 'img', 'position': 0}, {'kind': 'video', 'position': 1}],
        )
        self.assertIn('[IMG:0]', fields['body'])
        self.assertIn('[VIDEO:1]', fields['body_uk'])
        source = json.loads(self.post.call_args.kwargs['json']['contents'][0]['parts'][0]['text'])
        self.assertEqual(source['media'], [{'token': '[IMG:0]'}, {'token': '[VIDEO:1]'}])

        draft['en']['sections'][0]['paragraphs'][0] = '[IMG:9]'
        self.set_output(draft)
        with self.assertRaisesRegex(EditorialError, 'invalid_gemini_draft'):
            generate_news_draft(
                'Lunar test', STORY + '\n\n[IMG:0]', rewrite_title=True,
                media=[{'kind': 'img', 'position': 0}],
            )
        self.set_output(dict(self.draft, uk=dict(UK, lead='[IMG:3]')))
        with self.assertRaisesRegex(EditorialError, 'invalid_gemini_draft'):
            make_news_draft(ARTICLE)

    def test_inline_media_markers_are_split_into_standalone_blocks(self):
        draft = {
            'title': 'Lunar test', 'title_uk': 'Місячне випробування',
            'media_tokens': ['[IMG:1]'],
            'en': dict(EN, sections=[{
                'heading': 'The test',
                'paragraphs': ['The spacecraft confirmed the signal. [IMG:1]'],
            }]),
            'uk': dict(UK, sections=[{
                'heading': 'Перевірка', 'paragraphs': ['[IMG:1]', 'Наступна перевірка.'],
            }]),
        }
        self.set_output(draft)
        fields = generate_news_draft(
            'Lunar test', STORY + '\n\n[IMG:1]',
            rewrite_title=True, media=[{'kind': 'img', 'position': 1}],
        )
        self.assertIn('The spacecraft confirmed the signal.\n\n[IMG:1]', fields['body'])

    def test_en_and_uk_must_use_the_same_media_tokens(self):
        draft = dict(self.draft, media_tokens=['[IMG:0]'])
        draft['en'] = dict(EN, sections=[{
            'heading': 'The test', 'paragraphs': ['[IMG:0]'],
        }])
        draft['uk'] = dict(UK, sections=[{
            'heading': 'Перевірка', 'paragraphs': ['No media here.'],
        }])
        self.set_output(draft)
        with self.assertRaisesRegex(EditorialError, 'invalid_gemini_draft'):
            generate_news_draft(
                'Lunar test', STORY + '\n\n[IMG:0]',
                rewrite_title=True, media=[{'kind': 'img', 'position': 0}],
            )

    def test_missing_key_and_timeout_are_safe_to_report(self):
        with patch('services.news_editorial.GEMINI_API_KEY', ''), self.assertRaisesRegex(EditorialError, 'gemini_not_configured'):
            make_news_draft(ARTICLE)
        self.source.assert_not_called()
        self.post.side_effect = requests.Timeout('provider detail')
        with self.assertRaisesRegex(EditorialError, '^gemini_unavailable$'):
            make_news_draft(ARTICLE)

    def test_transient_503_is_retried_on_the_original_model(self):
        busy = Mock(status_code=503, headers={'Retry-After': '2'})
        self.post.side_effect = [busy, self.plan_response, self.article_response]
        with patch('services.news_editorial.time.sleep') as sleep, self.assertLogs('services.news_editorial', 'WARNING'):
            self.assertIn(ENDING, make_news_draft(ARTICLE)['body'])
        sleep.assert_called_once_with(2)
        self.assertEqual(self.post.call_args_list[0].args, self.post.call_args_list[1].args)
        self.assertEqual(self.post.call_count, 3)

    def test_persistent_503_uses_the_other_flash_lite_model_on_the_last_attempt(self):
        busy = Mock(status_code=503, headers={})
        self.post.side_effect = [busy, busy, self.plan_response, self.article_response]
        with patch('services.news_editorial.time.sleep'), self.assertLogs('services.news_editorial', 'WARNING'):
            self.assertTrue(make_news_draft(ARTICLE)['body_uk'])
        self.assertEqual(self.post.call_count, 4)
        self.assertIn('/gemini-3.1-flash-lite:', self.post.call_args_list[2].args[0])
        self.assertEqual(self.post.call_args_list[0].kwargs['json'], self.post.call_args_list[2].kwargs['json'])

    def test_permanent_error_and_retry_delay_beyond_budget_do_not_repeat_requests(self):
        for http_status, headers in [(403, {}), (503, {'Retry-After': '60'})]:
            with self.subTest(http_status=http_status):
                self.post.reset_mock()
                self.post.side_effect = None
                self.post.return_value.status_code = http_status
                self.post.return_value.headers = headers
                with patch('services.news_editorial.time.sleep') as sleep, self.assertLogs('services.news_editorial', 'WARNING'):
                    with self.assertRaisesRegex(EditorialError, '^gemini_unavailable$'):
                        make_news_draft(ARTICLE)
                self.post.assert_called_once()
                sleep.assert_not_called()

    def test_worker_leaves_article_pending_when_gemini_is_unavailable(self):
        row = dict(ARTICLE, id=7, slug='moon')
        with patch('database.news.get_pending_news_editorials', return_value=[row]), \
             patch('database.news.finish_news_editorial') as finish, \
             patch('services.news_editorial.make_news_draft', side_effect=EditorialError('gemini_unavailable')), \
             self.assertLogs('services.news_editorial', level='WARNING'):
            edit_pending_news()
        finish.assert_not_called()
