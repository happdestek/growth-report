# Project memory

## Product intent & audience

- Turkish executive-facing marketing analytics dashboard (Growth Report) for internal product/management stakeholders.
- Tabs include Paid Marketing (Google Ads + Meta Ads) alongside App Growth & ASO and Social Media Performance; out-of-scope areas (CRM, SEO, GEO & AI Visibility, X/Twitter placeholders) must not be touched.
- Paid Marketing updates come as user-supplied monthly data pastes; months are updated in place, history preserved.
- Google Ads values may arrive late (retrospective corrections, e.g. Ekim 2026 revised: cost ₺28.993,23, 24.096 clicks, 333.313 impressions, CTR %7,23, CPC ₺1,20; total Ads spend Ekim ₺72.176,78).

## Brand personality & voice

- Professional, data-driven, management-ready Turkish; concise insight paragraphs with clearly flagged positives (green) and declines (red).
- Pattern: top summary paragraph explaining drivers + KPI deltas + per-channel notes + campaign-level commentary with actionable recommendations.
- Note that CPC drops are shown green even when arrow is up-positive semantics inverted (favorable change = green, not direction).

## Visual design & UX direction

- Vite + React + Tailwind + Lucide React icons; no extra UI packages; keep existing card/tab layout, colors, and structure verbatim on updates.
- Paid Marketing monthly tables (Google Ads, Meta Ads) get a new rightmost, blue-highlighted "Kasım" column per month; MoM change badges auto-computed; historical months retained.
- Color semantics: green = improvement, red = decline, orange = budget-loss (used in Google Ads Görünürlük table cells: red = rank loss, orange = budget loss).
- Fixed Paid section types (update in place, don't expand beyond spec): top KPI row, monthly tables, gray "Ölçüm Notları" info box (small, gray, directly under Google Ads table), "Google Ads Görünürlük" mini table, Meta signal boxes (3: red/red/green), Meta KPI row, 4 featured campaign cards (badge + status + metrics), one-line "Bu Ay Test Edilip Durdurulanlar" list under Meta cards.
- Turkish number formatting: dot thousands, comma decimals, % symbol after number (e.g. ₺84.889,67, %17,6); delta labels like "Eki 2.297 → Kas 2.067".

## Decisions, constraints & rationale

- Scope guard: only touch the requested tab; never modify other tabs or non-requested platform sections; no duplicate cards/tabs/components.
- Preserve all historical months (Şubat–Ekim 2026) in tables; new data added as a column/tab, never overwriting past months.
- Measurement changes must not be compared across periods: Google Ads conversions Ekim 378 vs Kasım 4.375 (Yol Tarifi/Local actions added 16 Ekim) — show "ölçüm değişti" label instead of % change; Check-Up conversions undefined in Google Ads.
- Kasım 2026 Paid snapshot: total Ads spend ₺84.889,67 (↑%17,6); Google ₺40.814,62 (↑%40,8), 36.833 clicks (↑%52,9), 269.333 impressions (↓%19,2), CTR %13,68, CPC ₺1,11; Meta ₺44.075,05 (↑%2,1), 2.067 installs (↓%10), iOS CPI ₺16,73 (↑%13,5), Android CPI ₺20,46 (↑%14,9), blended CPI ₺18,41, 13.819 clicks, 912.625 impressions, IG Traffic CTR %6,75. Prior iOS CPI gap (Ekim "—") filled as ₺14,74.
- Key campaign signals: Ankara Nöbetçi Eczane most efficient (₺0,31 CPC, %32,5 CTR); Check-Up ₺12.165 spend, 0 conversions (rank loss %80,6); Anında Doktor first full month (₺11.958, 175 conv, ₺68,33/conv, IS %32); iOS App Install paused (policy limit); creative fatigue on Nöbetçi Eczane V2 (CPI ₺15,30→₺19,97) and Hangi Diyet iOS (CTR %0,49→%0,42, freq 2,2).
- Stopped tests log: idrar yolu app install (₺61 CPI, stopped; traffic variant more efficient), Anında Doktor iOS v1 (₺25,56 CPI).

## Open questions & assumptions

- Meta installs (2.067) vs Meta KPI/harcama figures coexist with Social Media tab's Meta stats — cross-tab consistency unverified.
- Check-Up visibility goal: ranking/Ad Rank improvement flagged as priority; whether budget increase will follow is undecided.
- "Ölçüm değişti" pattern may recur when other conversion definitions change; reuse for any measurement discontinuity.