# Project memory

## Product intent & audience

- Turkish executive-facing marketing analytics dashboard (Growth Report) for internal product/management stakeholders.
- Tabs include Paid Marketing (Google Ads + Meta Ads), App Growth & ASO, Social Media Performance, SEO, and GEO & AI Visibility; out-of-scope areas (CRM, X/Twitter placeholders) must not be touched.
- Tab updates come as user-supplied monthly data pastes; months are updated in place, history preserved.
- SEO tab restructured (Nov 2026) into a short, scannable monthly format: title "SEO 11 Aylık Performans Analizi", 4 KPI cards, Aylık Trend chart+table, İçgörüler box, Kategori Performansı cards, new "Kasım Özeti · Yükselen / Düşen" block, and compact "5 — Aksiyonlar" (Yapılanlar / Aralık columns). All long-form sections (hero block, weekly trend, seasonality, district/Semrush tables, long action cards, "Ortalama Pozisyon Paradoksu") removed. AI Overview/GEO/anomaly content belongs only in the GEO & AI Visibility tab.
- GEO & AI Visibility tab is built on GSC Generative AI report data with its own restructured layout ("Ölçüm · Ekim vs Kasım 2026", Haftalık Trend, Kategori Bazında AI Görünürlüğü, executive summary).

## Brand personality & voice

- Professional, data-driven, management-ready Turkish; concise insight lines with green (favorable) / red (decline) flagging.
- Pattern: KPI deltas + per-category one-sentence notes + rising/declining lists + short action columns (✓ Yapılanlar / → next month).
- Favorability, not direction, drives color (e.g. CTR rise green even when traffic falls; position increase shown red as "worse").
- User increasingly favors brevity: single-sentence card notes, one-line list items, short footer source lines ("Kaynak: Google Search Console, 1–30 Kasım 2026 vs 1–31 Ekim 2026.").

## Visual design & UX direction

- Vite + React + Tailwind + Lucide React icons; no extra UI packages; keep existing card/tab layout, colors, and structure verbatim on updates.
- Color semantics: green = improvement, red = decline, amber/orange = caution/anomaly, blue = info notes ("Not:" bar), dark info boxes for narrative "YÖNETİM ÖZETİ", yellow box for monthly "Yönetim değerlendirmesi", gray small text for technical/yearly comparisons.
- Bar-list style (SEO tab) reusable for weekly trend lists (also in GEO "Haftalık Trend").
- 4-up compact KPI row (mobile 2×2) is standard; category cards show CLICKS / IMPR. / CTR / AVG. POS. with % change vs prior month under each value; mini breakdown rows inside a card (e.g. Nöbetçi Eczane TR/AR/RU/EN).
- "Yükselen / Düşen" side-by-side arrow lists (green ▲ / red ▼) is the new compact summary pattern.
- Tables scroll horizontally on mobile; side-by-side lists stack.
- Turkish number formatting: dot thousands, comma decimals, % after number; delta labels like "Eki 2.297 → Kas 2.067"; "SON AY" badge on the newest row/card.

## Decisions, constraints & rationale

- Scope guard: only touch the requested tab; never modify other tabs; no duplicate cards/tabs/components; removals are final unless re-requested (e.g. "Google Ads Görünürlük" mini table stays removed).
- Preserve historical months in tables; new data added as a row/column, never overwriting.
- SEO Kasım 2026 snapshot: clicks 14,1K (−%30), impressions 1,58M (−%46), CTR %0,9 (+0,2 pp), avg position 10,5 (+0,5 worse); yearly 49.613 → 14.100 clicks (−%72). Loss centered on TR Nöbetçi Eczane (−%57) but spread across AR (−%23), RU (−%39), EN (−%48); /tr homepage −%34. Risers: Blog (+%27 clicks, pos 14,9→13,8), Evde Sağlık (+%17), Online Doktor impressions +%26 (clicks −%12), Check-up impressions +%8, /hakkimizda 18→22 clicks. Google map/official-source change hurting aggregator ranking on nöbetçi eczane queries.
- Measurement changes must not be compared across periods: Google Ads conversions Ekim 378 vs Kasım 4.375 ("ölçüm değişti" label); anomaly-exclusion pattern (GEO 11 Kasım spam-page exclusion) is the template for any data discontinuity.
- Kasım 2026 Paid snapshot: total Ads spend ₺84.889,67 (↑%17,6); Google ₺40.814,62, 36.833 clicks, CTR %13,68, CPC ₺1,11; Meta ₺44.075,05, 2.067 installs (↓%10), blended CPI ₺18,41; iOS CPI ₺14,74. Ankara Nöbetçi Eczane most efficient (₺0,31 CPC, %32,5 CTR); Check-Up ₺12.165 spend, 0 conversions; Anında Doktor first full month (₺68,33/conv); iOS App Install paused (policy limit); creative fatigue on Nöbetçi Eczane V2 and Hangi Diyet iOS.
- GEO/AI Kasım 2026: AI impressions 72,3K (−%4,1 ex-anomaly), AI clicks 2,14K (−%24,6), AI CTR %3,0, AI share of organic %15,2; AR nöbetçi eczane %59 of AI clicks. GEO readiness 63/100; remaining: service-page date infrastructure, homepage /hakkimizda body link.

## Open questions & assumptions

- Meta installs figures coexist with Social Media tab's Meta stats — cross-tab consistency unverified.
- Check-Up visibility goal: whether budget increase will follow is undecided.
- SEO: December update should follow the new short format (KPI cards + trend row + category cards + Yükselen/Düşen + Aksiyonlar); watch whether TR nöbetçi eczane loss continues and whether Blog/Evde Sağlık growth holds.
- GEO readiness score to be recalculated in December; /hakkimizda AI impact expected in December data.