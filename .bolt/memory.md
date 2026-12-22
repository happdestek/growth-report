# Project memory

## Product intent & audience

- Turkish executive-facing marketing analytics dashboard (Growth Report) for internal product/management stakeholders.
- Tabs include Paid Marketing (Google Ads + Meta Ads), App Growth & ASO, Social Media, SEO, GEO & AI Visibility, Product Page View (PPV) funnel, and CRM Performance (Email + WhatsApp + Push + SMS + Automation sub-sections); out-of-scope areas must not be touched.
- Tab updates come as user-supplied monthly data pastes (often SendPulse screenshots for CRM); months are updated in place, history preserved.

## Brand personality & voice

- Professional, data-driven, management-ready Turkish; concise insight lines with green (favorable) / red (decline) flagging.
- Pattern: KPI deltas + per-category one-sentence notes + rising/declining lists + short action columns.
- Favorability, not direction, drives color (e.g. CTR rise green even when traffic falls; position increase shown red as "worse").
- User favors brevity: single-sentence card notes, one-line list items, short footer source lines.

## Visual design & UX direction

- Vite + React + Tailwind + Lucide React icons; no extra UI packages; keep existing card/tab layout, colors, and structure verbatim on updates.
- Color semantics: green = improvement, red = decline, amber = caution/anomaly, blue = info notes, dark info box for narrative summary ("YÖNETİM ÖZETİ"), yellow box for monthly "Yönetim değerlendirmesi", gray small text for technical/yearly comparisons.
- 4-up compact KPI row (mobile 2×2) standard; "Yükselen / Düşen" side-by-side arrow lists (green ▲ / red ▼); bar-list style reusable for weekly trend lists.
- Tables scroll horizontally on mobile; side-by-side lists stack.
- Turkish number formatting: dot thousands, comma decimals, % after number; delta labels like "Eki 2.297 → Kas 2.067"; "SON AY" badge on newest row/card.

## Decisions, constraints & rationale

- Scope guard: only touch the requested tab/section; never modify other tabs; no duplicate cards/tabs/components; removals are final unless re-requested.
- Preserve historical months in tables; new data added as a row/column, never overwriting.
- Partial-period (MTD) handling: volume comparisons vs completed months hidden or labeled; only rate comparisons allowed, clearly labeled "Rate comparison only"; period label includes "MTD" plus a "kısmi dönem" warning. Apply consistently across PPV, SEO, and Email (Kasım final vs Aralık MTD) tabs.
- Measurement changes must not be compared across periods (e.g. "ölçüm değişti" label); anomaly-exclusion pattern (GEO spam-page exclusion) is the template for data discontinuities.
- MTD updates overwrite older partial values in place, with footnotes updated to the new date range; campaigns sorted newest first; "FINAL" label on completed months never converted.
- Email Performance (CRM) pattern: monthly summary table, campaign detail rows, highlights area (best/second-best/lowest open rate, highest open/click volume), "Aralık MTD içerik sinyali" content insight, amber management summary, rate-comparison info box, MTD footnotes. December 1–21 MTD: 4 campaigns, 26.243 delivered, 2.694 opens, %10,27 weighted open rate, 23 clicks, %0,09 click rate; 06 Ara campaign corrected to 821 opens / %12,4. November final: open rate %11,01, click rate %0,09 (open rate gap −0,74 puan).
- Product Page View funnel (Aralık 1–18 MTD): total 14.814 PPV → 3.924 downloads → 745 memberships; user-supplied insights rendered verbatim in dark summary box, month selectable via list.
- SEO Kasım 2026 snapshot: clicks 14,1K (−%30), impressions 1,58M (−%46), CTR %0,9, avg position 10,5; TR Nöbetçi Eczane loss (−%57) attributed to Google map/official-source change; risers: Blog (+%27), Evde Sağlık (+%17).
- Kasım 2026 Paid snapshot: total Ads spend ₺84.889,67 (↑%17,6); Check-Up ₺12.165 spend, 0 conversions; iOS App Install paused (policy limit); creative fatigue on two creatives.
- GEO/AI Kasım 2026: AI impressions 72,3K (−%4,1 ex-anomaly), AI clicks 2,14K (−%24,6), AI share of organic %15,2; GEO readiness 63/100 with two remaining items.

## Open questions & assumptions

- Meta installs figures coexist with Social Media tab's Meta stats — cross-tab consistency unverified.
- Check-Up visibility goal: whether budget increase will follow is undecided.
- Watch whether TR nöbetçi eczane SEO loss continues and whether Blog/Evde Sağlık growth holds in December.
- GEO readiness score to be recalculated in December; /hakkimizda AI impact expected in December data.
- PPV Aralık is MTD (1–18) — confirm whether volume badges should reappear once full December data arrives.
- Email December is MTD (1–21) — final full-month comparison possible once complete; confirm whether volume-vs-Kasım comparison should be added then.
- New Email highlights/insight areas were updated in place; confirm the existing Top Campaigns component handling if requested later.