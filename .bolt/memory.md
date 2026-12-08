# Project memory

## Product intent & audience

- Turkish executive-facing marketing analytics dashboard (Growth Report) for internal product/management stakeholders.
- Tabs include Paid Marketing (Google Ads + Meta Ads), App Growth & ASO, Social Media Performance, SEO, and GEO & AI Visibility; out-of-scope areas (CRM, X/Twitter placeholders) must not be touched.
- Tab updates come as user-supplied monthly data pastes; months are updated in place, history preserved.
- GEO & AI Visibility tab is built on Google Search Console Generative AI report data; November 2026 update delivered a full section restructure (renamed "Ölçüm · Ekim vs Kasım 2026", new Haftalık Trend, Kategori Bazında AI Görünürlüğü table, growing/declining content lists, next actions, executive summary, footer source line).

## Brand personality & voice

- Professional, data-driven, management-ready Turkish; concise insight paragraphs with clearly flagged positives (green) and declines (red).
- Pattern: top summary paragraph explaining drivers + KPI deltas + per-channel/per-category notes + actionable recommendations.
- CPC/AI-share drops can be shown green when semantically favorable — color reflects favorable/unfavorable, not direction.
- Anomalies are handled explicitly: single-day spikes labeled, excluded values annotated, footnotes state the exclusion math.

## Visual design & UX direction

- Vite + React + Tailwind + Lucide React icons; no extra UI packages; keep existing card/tab layout, colors, and structure verbatim on updates.
- Color semantics: green = improvement, red = decline, amber/orange = caution/budget-loss/anomaly, blue = info/highlight columns and notes, dark info boxes for narrative notes, small gray notes for technical detail.
- Bar-list style established in SEO tab is the reusable pattern for weekly trend lists (also reused in GEO "Haftalık Trend").
- 3-band change comparison pattern (green raw growth / amber anomaly-excluded / red decline) introduced in GEO tab; 4-up compact KPI row (mobile 2×2) is a standard small-card pattern.
- Tables scroll horizontally on mobile; side-by-side lists stack.
- Fixed Paid section types (update in place, don't expand beyond spec): top KPI row, monthly tables with rightmost blue-highlighted per-month column, gray "Ölçüm Notları" box, Meta signal boxes, Meta KPI row, 4 featured campaign cards, one-line stopped-tests list.
- The "Google Ads Görünürlük" mini table was removed from Paid Marketing per user request — do not re-add it.
- Turkish number formatting: dot thousands, comma decimals, % after number (₺84.889,67, %17,6, 61,1K); delta labels like "Eki 2.297 → Kas 2.067"; month-pair card comparison with "EN SON" badge.

## Decisions, constraints & rationale

- Scope guard: only touch the requested tab; never modify other tabs or non-requested sections; no duplicate cards/tabs/components.
- Preserve all historical months (Şubat–Ekim 2026) in Paid tables; new data added as a column, never overwriting past months.
- Measurement changes must not be compared across periods: Google Ads conversions Ekim 378 vs Kasım 4.375 (measurement extended 16 Ekim) — show "ölçüm değişti" label instead of % change; Check-Up conversions undefined in Google Ads.
- Kasım 2026 Paid snapshot: total Ads spend ₺84.889,67 (↑%17,6); Google ₺40.814,62, 36.833 clicks, CTR %13,68, CPC ₺1,11; Meta ₺44.075,05, 2.067 installs (↓%10), blended CPI ₺18,41. Prior iOS CPI gap (Ekim "—") filled as ₺14,74.
- Key Paid campaign signals: Ankara Nöbetçi Eczane most efficient (₺0,31 CPC, %32,5 CTR); Check-Up ₺12.165 spend, 0 conversions; Anında Doktor first full month (₺68,33/conv); iOS App Install paused (policy limit); creative fatigue on Nöbetçi Eczane V2 and Hangi Diyet iOS. Stopped tests: idrar yolu app install, Anında Doktor iOS v1.
- GEO/AI Kasım 2026 snapshot: AI impressions 72,3K (raw +%18,3, but fully from 11 Nov anomaly; excluding spam page /en/blog/yesil-receteli-ilaclar-nedir: −%4,1); AI clicks 2,14K (−%24,6), AI CTR %3,0, AI share of organic clicks %15,2 (↑ from %14,0); web impressions −%46. AR nöbetçi eczane = %59 of AI clicks (1.270, −%29); TR Nöbetçi Eczane −%47 impressions; blog +%57, Check-Up +%47, Online Doktor +%27; Psikolojik testler 0 AI impressions. GSC weekly pattern: clicks falling weekly (563→391), impressions stable 13–14K, weekend peaks from on-duty pharmacy searches.
- GEO readiness: skor 63/100; Organization + MedicalOrganization schema on all templates, date infrastructure live on blog & nöbetçi eczane pages, llms.txt November version, 136 AI-agent contents in 4 languages; remaining: service-page date infrastructure, homepage /hakkimizda body link.

## Open questions & assumptions

- Meta installs figures coexist with Social Media tab's Meta stats — cross-tab consistency unverified.
- Check-Up visibility goal: whether budget increase will follow is undecided.
- "Ölçüm değişti"/anomaly-exclusion patterns may recur; reuse for any measurement discontinuity or data anomaly (GEO anomaly exclusion now the template).
- GEO readiness score and technical item list to be recalculated in December; /hakkimizda measurable AI impact expected to show in December data.