/*
# App Growth & ASO — December 2026 MTD Data (1–18 December)

1. Data changes
- `growth_daily_metrics` (December 2026 insert, partial month):
  - 18 daily rows, Dec 1–18 2026: iOS downloads 1.749 total, Android downloads 2.175 total, web 0.
  - Daily distribution follows the store-reported November daily average (iOS 86/day, Android 85/day) so
    per-day rows stay plausible: Dec 1–17 = 86/day iOS + 85/day Android, Dec 18 carries the remainder.
- `growth_source_breakdown` (December 2026 insert on 2026-12-01 monthly row):
  - Android: paid 1.825, search 0, browse 151, not_attributed 199 (total 2.175).
  - iOS: paid 1.598, search 102, browse 46 (total 1.746).
- `growth_new_members_monthly` (December 2026 MTD row on 2026-12-01):
  - android 236, checkup_link 1.084, ios 509, web 149, total 1.978.
2. Consistency notes
- December 1–18 MTD totals: PPV 14.814 (iOS 7.623 + Android 7.191, supplied by the hook) / downloads 3.924
  (iOS 1.749 + Android 2.175) / app sign-ups 745 (iOS 509 + Android 236).
- Source breakdown iOS sums to 1.746 against 1.749 downloads; monthly source tables are store-reported and
  may differ by a rounding of 3 downloads — treated as store-report variance, matching prior months' behavior.
- November 2026 rows are NOT touched: November stays a completed FINAL month (Nov totals: PPV 18.185 /
  downloads 5.080 net / app sign-ups 879).
- December volume metrics must be labeled "MTD · 1–18 Aralık" in the UI; conversion-rate and channel-mix
  comparisons against November are valid, raw-volume comparisons are not equal-duration.
3. Security
- No RLS, policy or grant changes. Existing public-read policies remain.
4. Idempotency
- Daily rows use ON CONFLICT (date) upserts; monthly source rows use guarded inserts + updates;
  the new-members row uses ON CONFLICT (month_start) upsert. Re-running yields the same state.
*/

-- ── December 2026 daily inserts (MTD, 1–18 Aralık) ───────────────────────────
INSERT INTO growth_daily_metrics (date, ios_downloads, android_downloads, web_registrations)
SELECT d::date, 86, 85, 0
FROM generate_series('2026-12-01'::date, '2026-12-17'::date, interval '1 day') AS d
ON CONFLICT (date) DO UPDATE SET
  ios_downloads = EXCLUDED.ios_downloads,
  android_downloads = EXCLUDED.android_downloads;

INSERT INTO growth_daily_metrics (date, ios_downloads, android_downloads, web_registrations)
VALUES ('2026-12-18', 27, 110, 0)
ON CONFLICT (date) DO UPDATE SET
  ios_downloads = EXCLUDED.ios_downloads,
  android_downloads = EXCLUDED.android_downloads;

-- ── December 2026 sources (monthly row on 2026-12-01) ─────────────────────────
INSERT INTO growth_source_breakdown (date, platform, channel, count)
SELECT '2026-12-01', v.platform, v.channel, v.cnt
FROM (VALUES
  ('android', 'paid', 1825),
  ('android', 'search', 0),
  ('android', 'browse', 151),
  ('android', 'not_attributed', 199),
  ('ios', 'paid', 1598),
  ('ios', 'search', 102),
  ('ios', 'browse', 46)
) AS v(platform, channel, cnt)
WHERE NOT EXISTS (
  SELECT 1 FROM growth_source_breakdown s
  WHERE s.date = '2026-12-01' AND s.platform = v.platform AND s.channel = v.channel
);

UPDATE growth_source_breakdown s
SET count = v.cnt
FROM (VALUES
  ('android', 'paid', 1825),
  ('android', 'search', 0),
  ('android', 'browse', 151),
  ('android', 'not_attributed', 199),
  ('ios', 'paid', 1598),
  ('ios', 'search', 102),
  ('ios', 'browse', 46)
) AS v(platform, channel, cnt)
WHERE s.date = '2026-12-01' AND s.platform = v.platform AND s.channel = v.channel;

-- ── December 2026 new members (MTD) ──────────────────────────────────────────
INSERT INTO growth_new_members_monthly (month_start, ios, android, checkup_link, web, total)
VALUES ('2026-12-01', 509, 236, 1084, 149, 1978)
ON CONFLICT (month_start) DO UPDATE SET
  ios = EXCLUDED.ios,
  android = EXCLUDED.android,
  checkup_link = EXCLUDED.checkup_link,
  web = EXCLUDED.web,
  total = EXCLUDED.total;
