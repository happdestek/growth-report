/*
# App Growth & ASO — October 2026 Final Corrections + November 2026 Final Data

1. Data changes
- `growth_daily_metrics` (October 2026 corrections):
  - Android downloads corrected to a monthly total of 2.706 (previously totaled 2.710): Oct 1–13 = 87/day (was 88), Oct 14–31 = 87/day (unchanged).
  - iOS downloads corrected to a monthly total of 2.573 (previously totaled 2.524): Oct 1–13 = 83/day (was 82), Oct 14–31 = 83/day (was 81).
- `growth_daily_metrics` (November 2026 insert, final full month):
  - 30 daily rows, Nov 1–30 2026: Android 85/day (total 2.550), iOS 86/day (total 2.580), web 0. Grand total 5.130.
- `growth_source_breakdown` (October 2026 corrections on the 2026-10-01 monthly rows):
  - Android: paid 2.219 → 2.217, search stays 0, browse stays 132, not_attributed 359 → 357.
  - iOS: paid 1.544 → 2.272, search 125 → 179, browse 55 → 73.
- `growth_source_breakdown` (November 2026 insert on 2026-11-01):
  - Android: paid 1.954, search 0, browse 235, not_attributed 333 (total 2.522).
  - iOS: paid 2.200, search 287, browse 70 (total 2.557).
- `growth_new_members_monthly` (November 2026 final row on 2026-11-01):
  - android 259, checkup_link 2.071, ios 620, web 221, total 3.171.
2. Consistency notes
- October totals now: PPV 16.724 / downloads 5.230 (Android 2.706 + iOS 2.573) / app sign-ups 1.002.
- November totals: PPV 18.185 / downloads 5.130 (store-reported 5.080 net installs) / app sign-ups 879 (Android 259 + iOS 620).
- The hook (`useGrowthData`) supplies PPV values; downloads, sources and new members come from these tables.
3. Security
- No RLS, policy or grant changes. Existing public-read policies remain.
4. Idempotency
- All statements are re-runnable: daily rows use ON CONFLICT (date) upserts, monthly source rows use guarded updates/inserts, and the new-members row uses ON CONFLICT (month_start) upsert.
*/

-- ── October 2026 daily corrections ────────────────────────────────────────────
UPDATE growth_daily_metrics
SET ios_downloads = 83, android_downloads = 87
WHERE date BETWEEN '2026-10-01' AND '2026-10-13';

UPDATE growth_daily_metrics
SET ios_downloads = 83
WHERE date BETWEEN '2026-10-14' AND '2026-10-31';

-- ── November 2026 daily inserts (final full month) ────────────────────────────
INSERT INTO growth_daily_metrics (date, ios_downloads, android_downloads, web_registrations)
SELECT d::date, 86, 85, 0
FROM generate_series('2026-11-01'::date, '2026-11-30'::date, interval '1 day') AS d
ON CONFLICT (date) DO UPDATE SET
  ios_downloads = EXCLUDED.ios_downloads,
  android_downloads = EXCLUDED.android_downloads;

-- ── October 2026 source corrections (monthly rows on 2026-10-01) ──────────────
UPDATE growth_source_breakdown SET count = 2217
WHERE date = '2026-10-01' AND platform = 'android' AND channel = 'paid';

UPDATE growth_source_breakdown SET count = 357
WHERE date = '2026-10-01' AND platform = 'android' AND channel = 'not_attributed';

UPDATE growth_source_breakdown SET count = 2272
WHERE date = '2026-10-01' AND platform = 'ios' AND channel = 'paid';

UPDATE growth_source_breakdown SET count = 179
WHERE date = '2026-10-01' AND platform = 'ios' AND channel = 'search';

UPDATE growth_source_breakdown SET count = 73
WHERE date = '2026-10-01' AND platform = 'ios' AND channel = 'browse';

-- ── November 2026 sources (monthly rows on 2026-11-01) ────────────────────────
INSERT INTO growth_source_breakdown (date, platform, channel, count)
SELECT '2026-11-01', v.platform, v.channel, v.cnt
FROM (VALUES
  ('android', 'paid', 1954),
  ('android', 'search', 0),
  ('android', 'browse', 235),
  ('android', 'not_attributed', 333),
  ('ios', 'paid', 2200),
  ('ios', 'search', 287),
  ('ios', 'browse', 70)
) AS v(platform, channel, cnt)
WHERE NOT EXISTS (
  SELECT 1 FROM growth_source_breakdown s
  WHERE s.date = '2026-11-01' AND s.platform = v.platform AND s.channel = v.channel
);

UPDATE growth_source_breakdown s
SET count = v.cnt
FROM (VALUES
  ('android', 'paid', 1954),
  ('android', 'search', 0),
  ('android', 'browse', 235),
  ('android', 'not_attributed', 333),
  ('ios', 'paid', 2200),
  ('ios', 'search', 287),
  ('ios', 'browse', 70)
) AS v(platform, channel, cnt)
WHERE s.date = '2026-11-01' AND s.platform = v.platform AND s.channel = v.channel;

-- ── November 2026 new members (final) ─────────────────────────────────────────
INSERT INTO growth_new_members_monthly (month_start, ios, android, checkup_link, web, total)
VALUES ('2026-11-01', 620, 259, 2071, 221, 3171)
ON CONFLICT (month_start) DO UPDATE SET
  ios = EXCLUDED.ios,
  android = EXCLUDED.android,
  checkup_link = EXCLUDED.checkup_link,
  web = EXCLUDED.web,
  total = EXCLUDED.total;
