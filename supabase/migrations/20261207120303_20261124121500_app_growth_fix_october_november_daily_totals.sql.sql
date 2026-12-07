/*
# App Growth — Fix October daily split and November daily totals

1. Data changes
- `growth_daily_metrics` (October 2026 corrections, refined):
  - iOS downloads restored to the final October total of 2.524: Oct 1–13 = 82/day, Oct 14–31 = 81/day (the previous migration had incorrectly raised these).
  - Android downloads set to the final October total of 2.706: Oct 1–9 = 88/day, Oct 10–31 = 87/day.
- `growth_daily_metrics` (November 2026, aligned to final store totals):
  - Android: total 2.522 — Nov 1–2 = 85/day, Nov 3–30 = 84/day.
  - iOS: total 2.558 — Nov 1–8 = 86/day, Nov 9–30 = 85/day.
  - November downloads now total 5.080 (2.522 Android + 2.558 iOS), matching the funnel and trend figures.
2. Security
- No RLS, policy or grant changes.
3. Idempotency
- All statements are re-runnable upserts/guarded updates on stable date keys.
*/

-- October iOS back to final 2.524
UPDATE growth_daily_metrics
SET ios_downloads = 82
WHERE date BETWEEN '2026-10-01' AND '2026-10-13';

UPDATE growth_daily_metrics
SET ios_downloads = 81
WHERE date BETWEEN '2026-10-14' AND '2026-10-31';

-- October Android to final 2.706
UPDATE growth_daily_metrics
SET android_downloads = 88
WHERE date BETWEEN '2026-10-01' AND '2026-10-09';

UPDATE growth_daily_metrics
SET android_downloads = 87
WHERE date BETWEEN '2026-10-10' AND '2026-10-31';

-- November Android to final 2.522
UPDATE growth_daily_metrics
SET android_downloads = 85
WHERE date BETWEEN '2026-11-01' AND '2026-11-02';

UPDATE growth_daily_metrics
SET android_downloads = 84
WHERE date BETWEEN '2026-11-03' AND '2026-11-30';

-- November iOS to final 2.558
UPDATE growth_daily_metrics
SET ios_downloads = 86
WHERE date BETWEEN '2026-11-01' AND '2026-11-08';

UPDATE growth_daily_metrics
SET ios_downloads = 85
WHERE date BETWEEN '2026-11-09' AND '2026-11-30';
