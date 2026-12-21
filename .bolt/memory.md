# Project memory

## Product intent & audience

- Turkish executive-facing marketing analytics dashboard (Growth Report) for internal product/management stakeholders.
- Tabs include Paid Marketing (Google Ads + Meta Ads), App Growth & ASO, Social Media Performance, SEO, GEO & AI Visibility, and a Product Page View (PPV) funnel tab; out-of-scope areas (CRM, X/Twitter placeholders) must not be touched.
- Tab updates come as user-supplied monthly data pastes; months are updated in place, history preserved.

## Brand personality & voice

- Professional, data-driven, management-ready Turkish; concise insight lines with green (favorable) / red (decline) flagging.
- Pattern: KPI deltas + per-category one-sentence notes + rising/declining lists + short action columns.
- Favorability, not direction, drives color (e.g. CTR rise green even when traffic falls; position increase shown red as "worse").
- User favors brevity: single-sentence card notes, one-line list items, short footer source lines.

## Visual design & UX direction

- Vite + React + Tailwind + Lucide React icons; no extra UI packages; keep existing card/tab layout, colors, and structure verbatim on updates.
- Color semantics: green = improvement, red = decline, amber = caution/anomaly, blue = info notes, dark info box for narrative summary ("YÖNETİM ÖZETİ"), yellow box for monthly "Yönetim değerlendirmesi", gray small text for technical/yearly comparisons.
- 4-up compact KPI row (mobile 2×2) standard; "Yükselen / Düşen" side-by-side arrow lists (green ▲ / red ▼) as compact summary pattern; bar-list style reusable for weekly trend lists.
- Tables scroll horizontally on mobile; side-by-side lists stack.
- Turkish number formatting: dot thousands, comma decimals, % after number; delta labels like "Eki 2.297 → Kas 2.067"; "SON AY" badge on newest row/card.

## Decisions, constraints & rationale

- Scope guard: only touch the requested tab; never modify other tabs; no duplicate cards/tabs/components; removals are final unless re-requested.
- Preserve historical months in tables; new data added as a row/column, never overwriting.
- Partial-period (MTD) handling established on Product Page View tab: volume comparison badges ("vs Kas") hidden for the partial month; only conversion-rate changes shown; period label includes "MTD" and a "kısmi dönem" warning.
- Measurement changes must not be compared across periods (e.g. Google Ads conversions "ölçüm değişti" label); anomaly-exclusion pattern (GEO spam-page exclusion) is the template for data discontinuities.
- Product Page View funnel (Aralık 1–18 MTD): total 14.814 PPV → 3.924 downloads → 745 memberships; Android 7.191 → 2.175 → 236; iOS 7.623 → 1.749 → 509 (iOS end-to-end %6,68); user-supplied insights rendered verbatim in dark summary box, selectable month via month list with "Aralık" as latest.
- SEO Kasım 2026 snapshot: clicks 14,1K (−%30), impressions 1,58M (−%46), CTR %0,9, avg position 10,5; TR Nöbetçi Eczane loss (−%57) attributed to Google map/official-source change hurting aggregators; risers: Blog (+%27), Evde Sağlık (+%17).
- Kasım 2026 Paid snapshot: total Ads spend ₺84.889,67 (↑%17,6); Check-Up ₺12.165 spend, 0 conversions; iOS App Install paused (policy limit); creative fatigue noted on two ad creatives.
- GEO/AI Kasım 2026: AI impressions 72,3K (−%4,1 ex-anomaly), AI clicks 2,14K (−%24,6), AI share of organic %15,2; GEO readiness 63/100 with two remaining items (service-page date infrastructure, homepage /hakkimizda body link).

## Open questions & assumptions

- Meta installs figures coexist with Social Media tab's Meta stats — cross-tab consistency unverified.
- Check-Up visibility goal: whether budget increase will follow is undecided.
- SEO December update should follow the short format; watch whether TR nöbetçi eczane loss continues and whether Blog/Evde Sağlık growth holds.
- GEO readiness score to be recalculated in December; /hakkimizda AI impact expected in December data.
- PPV Aralık figures are MTD (1–18) — final full-month comparison possible once complete December data arrives; confirm whether volume badges should reappear then.