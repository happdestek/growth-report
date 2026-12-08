# Project memory

## Product intent & audience

- Broader marketing analytics dashboard for internal product/management stakeholders: App Growth & ASO + Social Media Performance, plus out-of-scope areas (Paid Marketing, CRM, SEO, GEO & AI Visibility, X/Twitter data placeholders).
- Social Media Performance covers Instagram (Meta/IG/Facebook), TikTok, YouTube, LinkedIn; X shown as "veri sağlanmadı" when no data.
- Social media data comes from user-supplied monthly report pastes; only provided rows may be used — never invent or extrapolate metrics (e.g. LinkedIn top-post metrics not extrapolated to account level).
- Turkish UI labels and executive-ready insights throughout.

## Brand personality & voice

- Professional, data-driven; concise management insights with positive-signal highlighting and clearly flagged weak channels (TikTok/LinkedIn in Kasım).
- Pattern: per-platform insight + separate "recommendation/test" line (e.g. hook/ilk 3 saniye testing for TikTok, CTR/thumbnail optimization for YouTube).
- Cross-channel summary (dark section) + max 4 "Key Takeaways" bullets + next-actions block are fixed section types — update in place, never expand counts beyond specified caps.

## Visual design & UX direction

- Vite + React + Tailwind + Lucide React icons; no extra UI packages.
- Social Media Performance uses month tabs (default = latest, e.g. "Kasım 2026"); history preserved verbatim.
- Monthly view structure: Follower Özeti → ~5 KPI cards → per-platform blocks (traffic/format breakdowns, audience demographics, top-content tables) → dark Management Summary → Key Takeaways (≤4) → Next Actions (bulleted) → methodology note on differing reporting windows.
- Color semantics: green = improvement, red = decline; Turkish number formatting (dot thousands, comma decimals, one-decimal %).
- Components: FunnelChart, ProductPageFunnelDashboard, SourceBreakdown, AppGrowthDashboard, TrendChart, data hooks (`useGrowthData.ts`); TrendChart has fixed month annotation requiring manual update when latest month changes.
- TikTok active-hours block lives inside existing TikTok component — never a separate component.

## Decisions, constraints & rationale

- Scope guard: only touch Social Media Performance when updating it; never modify App Growth & ASO, Paid Marketing, CRM, SEO, GEO, or other pages; update existing sections in place — no duplicate cards/tabs/components.
- Preserve September/October history when adding a month; add month via tab pattern.
- Platform reporting windows differ and must stay explicit: Kasım 2026 — Instagram 1–30/11, YouTube Kasım, LinkedIn 01/11–01/12, TikTok 05/11–02/12.
- Kasım 2026 socials snapshot: follower totals IG 22.754 (21.056 → +%8,1), YouTube 33.157 (−37), LinkedIn 1.735, TikTok 1.900 (net −4). Meta views 780.853 (IG 759.313 / FB 21.540), reach 377,6K, net +1.863. YouTube 77.354 views (−38,4%), watch 306,5h, Shorts 90,6% of views, Ads traffic −42,6%, CTR 4,62%. TikTok views 19,1K (−82,9%), likes 126. LinkedIn 1.818 views (−78,3%), new followers 8.
- Instagram "net followers" (Insights, +1.863) vs month-end follower delta (+1.698) are kept as separate signals, not equalized; noted in methodology note.
- App Growth funnel data retained: Nov 2026 default (PPV 18.185 / DL 5.080 / SU 879); MoM volume-growth badges ≠ conversion rates; ASO snapshots weekly from App Radar, update latest snapshot only (01/12→07/12/2026), never delete history.
- Never touch non-requested platform sections within a Social Media update either.

## Open questions & assumptions

- PPV values hardcoded in hook while downloads/sign-ups come from DB — may need consolidation.
- ASO and social data are manually pasted (no DB ingestion); recurring pattern: insert data + update hook + update components in place.
- X/Twitter has no data feed yet; shown as placeholder.
- Unclear whether funnel component is reusable beyond App Growth & ASO.
- "doktor randevusu al" −79 move flagged for re-check in next weekly snapshot (may be noise).