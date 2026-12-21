"""Exercise the Gemini request and reject truncated or unsafe drafts offline."""

import asyncio
import json
import re
import unittest
from unittest.mock import Mock, patch

import httpx

from services.news_editorial import (
    EditorialError, _review_facts, edit_legacy_news, edit_pending_news, generate_news_draft, make_news_draft,
)
from services.news_facts import fact_values


URL = 'https://publisher.example/news/moon'
ENDING = 'The next test is scheduled for 15 January.'
ENDING_UK = 'Її заплановано на 15 січня.'
STORY = 'The lunar lander finished a scheduled communications test ahead of launch. ' * 100 + '\n\n' + ENDING
ARTICLE = {'url': URL, 'title': 'Lunar lander completes test', 'body': STORY[:150]}
EN = {'excerpt': 'The lunar lander passed a communications test.', 'lead': 'A lunar lander completed a test before launch.',
      'sections': [{'heading': 'The next test', 'paragraphs': [ENDING]}]}
UK = {'excerpt': 'Місячний апарат пройшов перевірку зв’язку.', 'lead': 'Перед запуском апарат випробував систему зв’язку.',
      'sections': [{'heading': 'Наступна перевірка', 'paragraphs': [ENDING_UK]}]}


def gemini_response(value, finish='STOP'):
    response = Mock(status_code=200)
    response.json.return_value = {'candidates': [{
        'finishReason': finish, 'content': {'parts': [{'text': json.dumps(value)}]},
    }]}
    return response


class NewsEditorialTests(unittest.TestCase):
    def setUp(self):
        self.enterContext(patch('services.news_editorial.GEMINI_API_KEY', 'test-key'))
        self.enterContext(patch('services.news_editorial.GEMINI_NEWS_MODEL', 'gemini-3.5-flash-lite'))
        self.source = self.enterContext(patch('services.news_editorial.NewsParser.get_article_content'))
        self.source.return_value = {'body': '\n\n'.join((STORY, '[IMG:0]', ENDING)), 'image': URL + '/cover.jpg'}
        self.post = self.enterContext(patch('httpx.AsyncClient.post', autospec=True))
        self.verify = self.enterContext(patch('services.news_editorial._review_facts', return_value=[]))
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
        self.plan_response = gemini_response(plan, finish)
        self.article_response = gemini_response(draft, finish)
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
        self.assertEqual(self.post.call_args.args[0].headers['x-goog-api-key'], 'test-key')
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
        article = dict(ARTICLE, body=ARTICLE['body'] + '\n\n' + ENDING, image='/news-cover-img/42.webp')
        self.assertEqual(make_news_draft(article)['image'], article['image'])
        self.post.reset_mock()
        with self.assertRaisesRegex(EditorialError, 'insufficient_source_text'):
            make_news_draft(article, allow_stored_body=False)
        self.post.assert_not_called()

    def test_rejects_partial_response_and_generated_media(self):
        self.set_output(self.draft, finish='MAX_TOKENS')
        with self.assertRaisesRegex(EditorialError, 'invalid_gemini_draft'):
            make_news_draft(ARTICLE)

    def test_plan_keeps_facts_and_selected_media_when_references_appear_in_text(self):
        draft = {
            **self.draft, 'media_tokens': ['[IMG:0]', '[VIDEO:1]'],
            'en': dict(EN, sections=[{'heading': 'The test', 'paragraphs': [
                '[IMG:0]', 'The test lasted 96 minutes. The 184 exposures were reviewed.', ENDING, '[VIDEO:1]']}]),
            'uk': dict(UK, sections=[{'heading': 'Перевірка', 'paragraphs': [
                '[IMG:0]', 'Тест тривав 96 хвилин. Переглянули 184 кадри.', ENDING_UK, '[VIDEO:1]']}]),
        }
        self.set_output(draft)
        plan = gemini_response({
            'outline': [{'heading': 'The test [IMG:0]', 'key_facts': [
                'The test lasted 96 minutes ([IMG:0]).', '[VIDEO:1]', ENDING,
                'The 184 exposures were reviewed [IMG:2].',
            ]}],
            'media_tokens': ['[IMG:0]', '[VIDEO:1]'],
        })
        self.post.side_effect = [plan, self.article_response]
        source = STORY + '\n\nThe test lasted 96 minutes. The 184 exposures were reviewed.\n\n[IMG:0]\n\n[VIDEO:1]\n\n[IMG:2]'
        fields = generate_news_draft('Lunar test', source, media=[
            {'kind': 'img', 'position': 0}, {'kind': 'video', 'position': 1}, {'kind': 'img', 'position': 2},
        ])

        writing_input = json.loads(self.post.call_args.kwargs['json']['contents'][0]['parts'][0]['text'])
        self.assertEqual(writing_input['plan'], {
            'outline': [{'heading': 'The test', 'key_facts': [
                'The test lasted 96 minutes.', ENDING, 'The 184 exposures were reviewed.',
            ]}],
            'media_tokens': ['[IMG:0]', '[VIDEO:1]'],
        })
        self.assertIn('[IMG:0]', fields['body'])
        self.assertIn('[VIDEO:1]', fields['body_uk'])
        self.assertNotIn('[IMG:2]', fields['body'])
        self.assertEqual(self.post.call_count, 2)

    def test_invalid_plan_retries_once_with_fallback_before_writing(self):
        initial = gemini_response({
            'outline': [{'heading': 'The test', 'key_facts': ['The camera [IMG:99] recorded the test.']}],
            'media_tokens': [],
        })
        self.post.side_effect = [initial, self.plan_response, self.article_response]
        with self.assertLogs('services.news_editorial', 'WARNING') as logs:
            self.assertIn(ENDING, make_news_draft(ARTICLE)['body'])
        self.assertIn('unknown media token', logs.output[0])
        self.assertIn('/gemini-3.1-flash-lite:', self.post.call_args_list[1].args[-1])
        self.assertEqual(self.post.call_args_list[0].kwargs['json'], self.post.call_args_list[1].kwargs['json'])

    def test_plan_repair_respects_planning_deadline(self):
        clock = 0.0

        async def post(client, url, **kwargs):
            nonlocal clock
            clock += 32
            return gemini_response({'outline': [], 'media_tokens': []})

        self.post.side_effect = post
        with patch('services.news_editorial.monotonic', side_effect=lambda: clock), \
             self.assertLogs('services.news_editorial', 'WARNING'), \
             self.assertRaisesRegex(EditorialError, '^invalid_gemini_draft$'):
            make_news_draft(ARTICLE)
        self.post.assert_called_once()

    def test_generated_media_markers_are_validated_and_preserved(self):
        draft = {
            'title': 'Lunar test', 'title_uk': 'Місячне випробування',
            'media_tokens': ['[IMG:0]', '[VIDEO:1]'],
            'en': dict(EN, sections=[{'heading': 'The test', 'paragraphs': ['[IMG:0]', '[VIDEO:1]', ENDING]}]),
            'uk': dict(UK, sections=[{'heading': 'Перевірка', 'paragraphs': ['[IMG:0]', '[VIDEO:1]', ENDING_UK]}]),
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
        self.post.side_effect = httpx.ReadTimeout('provider detail')
        with self.assertRaisesRegex(EditorialError, '^gemini_unavailable$'):
            make_news_draft(ARTICLE)

    def test_transient_503_is_retried_on_the_original_model(self):
        busy = Mock(status_code=503, headers={'Retry-After': '2'})
        self.post.side_effect = [busy, self.plan_response, self.article_response]
        with patch('services.news_editorial.asyncio.sleep') as sleep, self.assertLogs('services.news_editorial', 'WARNING'):
            self.assertIn(ENDING, make_news_draft(ARTICLE)['body'])
        sleep.assert_awaited_once_with(2)
        self.assertEqual(self.post.call_args_list[0].args, self.post.call_args_list[1].args)
        self.assertEqual(self.post.call_count, 3)

    def test_persistent_503_uses_the_other_flash_lite_model_on_the_last_attempt(self):
        busy = Mock(status_code=503, headers={})
        self.post.side_effect = [busy, busy, self.plan_response, self.article_response]
        with patch('services.news_editorial.asyncio.sleep'), self.assertLogs('services.news_editorial', 'WARNING'):
            self.assertTrue(make_news_draft(ARTICLE)['body_uk'])
        self.assertEqual(self.post.call_count, 4)
        self.assertIn('/gemini-3.1-flash-lite:', self.post.call_args_list[2].args[-1])
        self.assertEqual(self.post.call_args_list[0].kwargs['json'], self.post.call_args_list[2].kwargs['json'])

    def test_permanent_error_and_retry_delay_beyond_budget_do_not_repeat_requests(self):
        for http_status, headers in [(403, {}), (503, {'Retry-After': '60'})]:
            with self.subTest(http_status=http_status):
                self.post.reset_mock()
                self.post.side_effect = None
                self.post.return_value.status_code = http_status
                self.post.return_value.headers = headers
                with patch('services.news_editorial.asyncio.sleep') as sleep, self.assertLogs('services.news_editorial', 'WARNING'):
                    with self.assertRaisesRegex(EditorialError, '^gemini_unavailable$'):
                        make_news_draft(ARTICLE)
                self.post.assert_called_once()
                sleep.assert_not_called()

    def test_writing_timeout_uses_the_remaining_shared_budget_on_fallback(self):
        clock = 0.0

        async def post(client, url, **kwargs):
            nonlocal clock
            if clock == 0:
                clock += 28
                return self.plan_response
            if clock == 28:
                clock += 7
                raise httpx.ReadTimeout('slow writing request')
            clock += 6
            return self.article_response

        self.post.side_effect = post
        with patch('services.news_editorial.monotonic', side_effect=lambda: clock), \
             patch('services.news_editorial.asyncio.wait_for', wraps=asyncio.wait_for) as wait, \
             self.assertLogs('services.news_editorial', 'WARNING'):
            self.assertIn(ENDING, make_news_draft(ARTICLE)['body'])

        self.assertEqual([call.kwargs['timeout'] for call in wait.call_args_list], [33, 7, 12])
        self.assertEqual([call.args[-1].split('/')[-1] for call in self.post.call_args_list], [
            'gemini-3.5-flash-lite:generateContent',
            'gemini-3.5-flash-lite:generateContent',
            'gemini-3.1-flash-lite:generateContent',
        ])
        self.assertEqual(self.post.call_args_list[1].kwargs['json'], self.post.call_args_list[2].kwargs['json'])

    def test_slow_primary_writing_request_is_cancelled_before_fallback(self):
        cancelled = False

        async def post(client, url, **kwargs):
            nonlocal cancelled
            if self.post.call_count == 1:
                return self.plan_response
            if self.post.call_count == 2:
                try:
                    await asyncio.Event().wait()
                finally:
                    cancelled = True
            self.assertTrue(cancelled)
            self.assertIn('/gemini-3.1-flash-lite:', url)
            return self.article_response

        self.post.side_effect = post
        with patch('services.news_editorial._PRIMARY_WRITING_SECONDS', 0.02), \
             self.assertLogs('services.news_editorial', 'WARNING'):
            self.assertTrue(make_news_draft(ARTICLE)['body_uk'])
        self.assertEqual(self.post.call_count, 3)

    def test_last_writing_attempt_uses_fallback_after_two_gateway_errors(self):
        gateway_error = Mock(status_code=502, headers={})
        self.post.side_effect = [self.plan_response, gateway_error, gateway_error, self.article_response]
        with patch('services.news_editorial.asyncio.sleep'), self.assertLogs('services.news_editorial', 'WARNING'):
            self.assertTrue(make_news_draft(ARTICLE)['body'])
        self.assertIn('/gemini-3.1-flash-lite:', self.post.call_args_list[-1].args[-1])

    def test_plan_cannot_introduce_an_unverified_date_or_quantity(self):
        invented = gemini_response({
            'outline': [{'heading': 'The test', 'key_facts': ['The next test is on 18 January and lasts 120 minutes.']}],
            'media_tokens': [],
        })
        self.post.side_effect = [invented, self.plan_response, self.article_response]
        with self.assertLogs('services.news_editorial', 'WARNING') as logs:
            self.assertIn(ENDING, make_news_draft(ARTICLE)['body'])
        self.assertIn('dates or numbers absent from the source', logs.output[0])
        self.assertIn('/gemini-3.1-flash-lite:', self.post.call_args_list[1].args[-1])

    def test_missing_date_and_invented_number_must_be_fixed_before_review(self):
        bad_uk = dict(UK, sections=[{'heading': 'Перевірка', 'paragraphs': ['Тест триватиме 96 хвилин.']}])
        self.post.side_effect = [self.plan_response, gemini_response(dict(self.draft, uk=bad_uk)), self.article_response]
        with self.assertLogs('services.news_editorial', 'WARNING'):
            draft = make_news_draft(ARTICLE)
        feedback = json.loads(self.post.call_args.kwargs['json']['contents'][0]['parts'][0]['text'])['fact_check_feedback']
        self.assertTrue(any('UA body is missing' in issue and 'YYYY-01-15' in issue for issue in feedback))
        self.assertTrue(any('UA contains dates or numbers' in issue and '96' in issue for issue in feedback))
        self.assertIn(ENDING_UK, draft['body_uk'])
        self.verify.assert_awaited_once()

    def test_independent_review_sends_unsupported_claim_back_for_repair(self):
        self.verify.side_effect = _review_facts
        extra = dict(EN, lead='The lander was built by a private company.')
        self.post.side_effect = [self.plan_response, gemini_response(dict(self.draft, en=extra)),
                                 gemini_response({'issues': ['EN lead invents who built the lander.']}),
                                 self.article_response, gemini_response({'issues': []})]
        with self.assertLogs('services.news_editorial', 'WARNING'):
            draft = make_news_draft(ARTICLE)
        review = json.loads(self.post.call_args_list[2].kwargs['json']['contents'][0]['parts'][0]['text'])
        self.assertIn(ENDING, review['source']['body'])
        self.assertIn('private company', review['draft']['body'])
        self.assertNotIn('private company', draft['body'])
        self.assertEqual(self.post.call_count, 5)

    def test_article_without_a_valid_verification_verdict_is_rejected(self):
        self.verify.side_effect = _review_facts
        self.post.side_effect = [self.plan_response, self.article_response, gemini_response({'issues': ''})]
        with self.assertLogs('services.news_editorial', 'WARNING'), \
             self.assertRaisesRegex(EditorialError, '^invalid_gemini_draft$'):
            make_news_draft(ARTICLE)

    def test_worker_leaves_article_pending_when_gemini_is_unavailable(self):
        row = dict(ARTICLE, id=7, slug='moon')
        with patch('database.news.get_pending_news_editorials', return_value=[row]), \
             patch('database.news.finish_news_editorial') as finish, \
             patch('services.news_editorial.make_news_draft', side_effect=EditorialError('gemini_unavailable')), \
             self.assertLogs('services.news_editorial', level='WARNING'):
            self.assertFalse(edit_pending_news())
        finish.assert_not_called()

    def test_legacy_backfill_respects_daily_budget_and_clears_cache(self):
        rows = [
            dict(ARTICLE, id=10, slug='old-one', editor_revision=2),
            dict(ARTICLE, id=11, slug='old-two', editor_revision=0),
        ]
        draft = {'title_uk': 'T', 'excerpt': 'E', 'excerpt_uk': 'EU', 'body': 'B', 'body_uk': 'BU', 'image': ''}
        with patch('database.news.count_legacy_news_editorials_today', return_value=6), \
             patch('database.news.get_legacy_news_editorials', return_value=rows) as get_legacy, \
             patch('database.news.finish_legacy_news_editorial', return_value=True) as finish, \
             patch('services.news_editorial.make_news_draft', return_value=draft), \
             patch('web.cache.clear') as clear_cache, \
             self.assertLogs('services.news_editorial', level='INFO'):
            updated = edit_legacy_news(daily_limit=8)
        self.assertEqual(updated, 2)
        get_legacy.assert_called_once_with(limit=2)
        self.assertEqual(finish.call_args_list[0].kwargs, {'expected_revision': 2, 'used_gemini': True})
        self.assertEqual(finish.call_args_list[1].kwargs, {'expected_revision': 0, 'used_gemini': True})
        self.assertIn(('news_art:old-one:',), [c.args for c in clear_cache.call_args_list])
        self.assertIn(('news_art:old-two:',), [c.args for c in clear_cache.call_args_list])

    def test_legacy_backfill_skips_when_daily_budget_exhausted_or_disabled(self):
        with patch('database.news.count_legacy_news_editorials_today', return_value=8) as count_today, \
             patch('database.news.get_legacy_news_editorials') as get_legacy:
            self.assertEqual(edit_legacy_news(daily_limit=8), 0)
            self.assertEqual(edit_legacy_news(daily_limit=0), 0)
        count_today.assert_called_once()
        get_legacy.assert_not_called()

    def test_legacy_backfill_does_not_spend_budget_on_pre_gemini_skips(self):
        batch1 = [
            dict(ARTICLE, id=20, slug='bad-source', editor_revision=1),
            dict(ARTICLE, id=21, slug='good-one', editor_revision=3),
        ]
        batch2 = [dict(ARTICLE, id=22, slug='good-two', editor_revision=0)]
        draft = {'title_uk': 'T', 'excerpt': 'E', 'excerpt_uk': 'EU', 'body': 'B', 'body_uk': 'BU', 'image': ''}
        with patch('database.news.count_legacy_news_editorials_today', return_value=0), \
             patch('database.news.get_legacy_news_editorials', side_effect=[batch1, batch2]) as get_legacy, \
             patch('database.news.finish_legacy_news_editorial', return_value=True) as finish, \
             patch('services.news_editorial.make_news_draft', side_effect=[
                 EditorialError('insufficient_source_text'),
                 draft,
                 draft,
             ]), \
             patch('web.cache.clear'), \
             self.assertLogs('services.news_editorial', level='WARNING'):
            updated = edit_legacy_news(daily_limit=2)
        self.assertEqual(updated, 2)
        self.assertEqual([c.kwargs['limit'] for c in get_legacy.call_args_list], [2, 1])
        self.assertEqual(finish.call_args_list[0].kwargs, {'expected_revision': 1, 'used_gemini': False})
        self.assertEqual(finish.call_args_list[1].kwargs, {'expected_revision': 3, 'used_gemini': True})
        self.assertEqual(finish.call_args_list[2].kwargs, {'expected_revision': 0, 'used_gemini': True})

    def test_legacy_backfill_stops_on_gemini_unavailable(self):
        rows = [
            dict(ARTICLE, id=30, slug='invalid-draft', editor_revision=1),
            dict(ARTICLE, id=31, slug='rate-limited', editor_revision=3),
            dict(ARTICLE, id=32, slug='not-reached', editor_revision=0),
        ]
        with patch('database.news.count_legacy_news_editorials_today', return_value=0), \
             patch('database.news.get_legacy_news_editorials', return_value=rows), \
             patch('database.news.finish_legacy_news_editorial', return_value=True) as finish, \
             patch('services.news_editorial.make_news_draft', side_effect=[
                 EditorialError('invalid_gemini_draft'),
                 EditorialError('gemini_unavailable'),
             ]), \
             self.assertLogs('services.news_editorial', level='WARNING'):
            updated = edit_legacy_news(daily_limit=5)
        self.assertEqual(updated, 0)
        finish.assert_called_once_with(30, None, expected_revision=1, used_gemini=True)


class FactValueTests(unittest.TestCase):
    def test_localized_dates_and_numbers_match_without_media_positions(self):
        source = fact_values('On March 15, 2026: 38,500 miles, 62,000 km and 0.4%.\n\n[IMG:15]')
        translated = fact_values('15 березня 2026 року: 38 500 миль, 62\u202f000 км і 0,4%.\n\n[VIDEO:42]')
        iso = fact_values('2026-03-15: 38,500 miles, 62,000 km and 0.4%.')
        self.assertEqual(source, translated)
        self.assertEqual(source, iso)

    def test_swapping_months_for_known_days_is_not_a_match(self):
        source = fact_values('First test on March 15, 2026. Second test on April 18, 2026.')
        swapped = fact_values('Перший тест 18 березня 2026 року, другий 15 квітня 2026 року.')
        self.assertEqual(source.numbers, swapped.numbers)
        self.assertEqual(source.missing_from(swapped), ['2026-03-15', '2026-04-18'])

    def test_word_numbers_and_context_year_dates_are_accepted(self):
        source = fact_values('These three images were taken on Oct. 24 before safe mode on Nov. 6, 2026.')
        plan = fact_values('3 images were captured on Oct. 24, 2026 before safe mode on Nov. 6, 2026.')
        uk_draft = fact_values('Три знімки зроблено 24 жовтня 2026 року перед переходом у безпечний режим 6 листопада 2026 року.')
        self.assertEqual(plan.missing_from(source), [])
        self.assertEqual(plan.missing_from(uk_draft), [])
        invented_year = fact_values('Captured on Oct. 24, 1999.')
        self.assertEqual(invented_year.missing_from(source), ['1999', '1999-10-24'])
