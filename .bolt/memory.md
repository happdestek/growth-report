# Project memory

## Product intent & audience

- App Growth & ASO analytics dashboard tracking app store acquisition (Google Play / App Store) for internal product/management stakeholders.
- Funnel: Product Page View → App Download → App Sign-up (Android + iOS only; Web and Check-up Link excluded from app funnel).
- Sections: New Member Trend / Sign-up Performance (all channels: Web, iOS, Android, Check-up Link), source breakdown tables, iOS / Android ASO Keyword Performance, plus Paid Marketing, CRM, SEO, Social Media, GEO areas (out of scope for acquisition/ASO updates).
- ASO snapshots come from App Radar weekly reports, supplied by user via pasted data — only visible rows may be used; never invent or extrapolate rankings.

## Brand personality & voice

- Professional, data-driven analytics tone; Turkish UI labels and insights ("vs Eki", "Toplam", "Sıralamaya girdi").
- Insights concise, executive-ready; highlight platform-specific dynamics and positive organic-discovery signals (Explore/Search share).

## Visual design & UX direction

- Vite + React + Tailwind CSS + Lucide React icons (no extra UI packages).
- Dashboard tabs: Toplam / Android / iOS; funnel stages show MoM volume-growth badges on the right (e.g. "↑ %X vs Eki"), distinct from conversion-rate labels at funnel arrows.
- ASO keyword sections structure: Keyword Table → Core Visibility → Rising Keywords → Watchlist → Management Insight; color semantics: green = improvement, red = decline, neutral = stable, IN = newly ranked.
- Turkish number formatting: comma decimal, dot thousands (18.185, %27,94, −3,33 pp); one-decimal precision for badges/changes.
- Components: FunnelChart, ProductPageFunnelDashboard, SourceBreakdown, AppGrowthDashboard, data hooks (`useGrowthData.ts`) pulling from DB.
- KPI cards, charts, tables; platform-aware insight boxes change per selected tab.

## Decisions, constraints & rationale

- Monthly funnel data: November 2026 is latest/default (Oct baseline "vs Eki"). Nov: total PPV 18.185 / DL 5.080 / SU 879 (PPV→DL 27,94%, DL→SU 17,30%, end-to-end 4,83%); all sign-ups 3.171 (Check-up Link 2.071, iOS 620, Web 221, Android 259). Corrected Oct: Android 6.705/2.706/307; iOS 10.019/2.524/695; total 16.724/5.230/1.002; all SU 3.394.
- Source mix Nov: Android Ads 77,5% / Explore 9,3% / Not attributed 13,2%; iOS Ads 86,0% / Search 11,2% / Browse 2,7%. App share of sign-ups fell 29,5% → 27,7%.
- Funnel spans Ocak–Kasım 2026; DB range Aralık 2025 – Kasım 2026.
- ASO keyword snapshots are historical; update only the latest snapshot occurrence (tables, cards, tooltips, date labels, insights) — never delete historical snapshots.
- Latest ASO snapshot period: 01/12/2026 → 07/12/2026 (report date 08/12/2026), applied to both iOS and Android keyword performance.
- Android keywords (latest): core stable — evde doktor #1, happ #3, evde sağlık #8. Risers: online doktor +20 (#160→#140), randevu +4, dijital sağlık +3, nöbetçi eczane +3; new IN: görüntülü doktor görüşmesi #111, doktor randevusu #188. Watchlist: doktor randevusu al 75→154 (−79), online muayene −5, online diyetisyen −5, hastane −2.
- iOS keywords (latest): core Top 2 (check up / checkup / evde doktor ~#2), check-up #11; risers park +53, kan alma +16, psikolog IN #113; declines medical −212, diyetisyen −158, hemşire −149, terapi −105.
- MoM volume-growth badges ≠ conversion rates — concepts must stay distinct in UI.
- When updating existing sections, never duplicate cards/charts/tabs or create parallel components — update in place (incl. New Member Trend).
- Do not touch Keyword Performance scope beyond requested platform, Paid Marketing, CRM, SEO, Social Media, GEO, download performance, funnel, sign-up, source breakdown sections.
- TrendChart contains a fixed month annotation ("Ekim 2026 verileri final...") that needed manual updating when the latest month changed.

## Open questions & assumptions

- PPV values appear hardcoded in the hook while downloads/sign-ups come from DB — may need consolidation.
- DB is source of truth for funnel; ASO data is manually pasted per weekly snapshot (no DB ingestion yet).
- Future months/snapshots follow the same pattern: insert data + update hook + update components in place, latest snapshot only.
- Unclear whether funnel component is reusable beyond App Growth & ASO.
- "doktor randevusu al" −79 move flagged for re-check in next weekly snapshot (single-week snapshot, may be noise).