# Project memory

## Product intent & audience

- App Growth & ASO analytics dashboard tracking app store acquisition (Google Play / App Store) for internal product/management stakeholders.
- Funnel: Product Page View → App Download → App Sign-up (Android + iOS only; Web and Check-up Link excluded from app funnel).
- Separate existing sections: New Member Trend / Sign-up Performance (all channels: Web, iOS, Android, Check-up Link), source breakdown tables, ASO keyword performance, plus Paid Marketing, CRM, SEO, Social Media, GEO areas (out of scope for acquisition updates).

## Brand personality & voice

- Professional, data-driven analytics tone; Turkish UI labels and insights ("vs Eki", "Toplam").
- Insights concise, executive-ready, highlight platform-specific dynamics and positive organic-discovery signals (Explore/Search share).

## Visual design & UX direction

- Vite + React + Tailwind CSS + Lucide React icons (no extra UI packages).
- Dashboard tabs: Toplam / Android / iOS; funnel stages show MoM volume-growth badges on the right (e.g. "↑ %X vs Eki"), distinct from conversion-rate labels at funnel arrows.
- Turkish number formatting: comma decimal, dot thousands (18.185, %27,94, −3,33 pp); one-decimal precision for badges/changes.
- Components: FunnelChart, ProductPageFunnelDashboard, SourceBreakdown, AppGrowthDashboard, data hooks (`useGrowthData.ts`) pulling from DB.
- KPI cards, charts, tables; platform-aware insight boxes change per selected tab.

## Decisions, constraints & rationale

- November 2026 is now the latest/default month; October 2026 is the comparison baseline ("vs Eyl" labels replaced with "vs Eki").
- MoM volume-growth badges ≠ conversion rates — concepts must stay distinct in UI.
- Corrected final October values (old ones were wrong): Android PPV 6.705 / DL 2.706 / SU 307; iOS PPV 10.019 / DL 2.524 / SU 695; total PPV 16.724 / DL 5.230 / SU 1.002; all sign-ups 3.394. October source splits: Android Ads 2.217 / Browse 132 / Not attributed 357; iOS Ads 2.272 / Search 179 / Browse 73.
- November final values: Android 8.143 / 2.522 / 259; iOS 10.042 / 2.558 / 620; total 18.185 / 5.080 / 879 (PPV→DL 27,94%, DL→SU 17,30%, end-to-end 4,83%). All sign-ups 3.171: Check-up Link 2.071, iOS 620, Web 221, Android 259. App share of sign-ups fell 29,5% → 27,7%.
- Source mix November: Android Ads 77,5% / Explore 9,3% / Not attributed 13,2%; iOS Ads 86,0% / Search 11,2% / Browse 2,7%.
- Funnel now spans Ocak–Kasım 2026; DB range is Aralık 2025 – Kasım 2026.
- When updating existing sections, never duplicate cards/charts/tabs or create parallel components — update in place (incl. existing New Member Trend section).
- Do not touch Keyword Performance, Paid Marketing, CRM, SEO, Social Media, GEO sections.
- TrendChart contains a fixed month annotation ("Ekim 2026 verileri final...") that needed manual updating when the latest month changed.

## Open questions & assumptions

- PPV values appear hardcoded in the hook while downloads/sign-ups come from DB — may need consolidation.
- DB is source of truth; future months follow the same insert + hook + component update pattern.
- Unclear whether funnel component is reusable beyond App Growth & ASO.