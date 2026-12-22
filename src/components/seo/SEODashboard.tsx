import { Search, TrendingUp, TrendingDown, Minus, AlertCircle, Info, MousePointerClick, Eye, Percent, MapPin, Megaphone, Lightbulb } from 'lucide-react';

// ─── Period ───────────────────────────────────────────────────────────────────

const PERIOD_CHIPS = ['Bu dönem: 1–20 Aralık 2026', 'Karşılaştırma: 1–20 Kasım 2026 (ayın aynı günleri)'];
const SOURCE_LINE = 'Kaynak: Google Search Console (web arama) · Semrush Position Tracking TR (20 Kas → 20 Ara) · Google Ads (1–20 Ara)';

// ─── Section 1 — KPI ──────────────────────────────────────────────────────────

const KPI = [
  { label: 'Web Tıklama', value: '7.746', prev: '1–20 Kas: 10.092', dir: 'down' as const, change: '−%23,2', icon: <MousePointerClick size={16} className="text-blue-600" /> },
  { label: 'Web Gösterim', value: '656K', prev: '1–20 Kas: 1,20M', dir: 'down' as const, change: '−%45,2', icon: <Eye size={16} className="text-blue-600" /> },
  { label: 'CTR', value: '%1,2', prev: '1–20 Kas: %0,8', dir: 'up' as const, change: '+0,4 puan', icon: <Percent size={16} className="text-blue-600" /> },
  { label: 'Ortalama Konum', value: '11,5', prev: '1–20 Kas: 10,3', dir: 'down' as const, change: '1,2 sıra geriledi', icon: <MapPin size={16} className="text-blue-600" /> },
];

const PACE_BAND = 'Son 20 gün vs önceki 20 gün (1–20 Ara vs 11–30 Kas): tıklama 8.352 → 7.746 · −%7,3 · konum 10,8 → 11,5';

// ─── Section 2 — Düşüşün Kaynağı ──────────────────────────────────────────────

const LOSS_SOURCES = [
  { name: 'TR Nöbetçi Eczane', delta: -1371, before: 2213, after: 842 },
  { name: 'Online Doktor / Anında Doktor', delta: -518, before: 1866, after: 1348 },
  { name: 'RU Nöbetçi Eczane', delta: -91, before: 565, after: 474 },
  { name: 'Marka ("happ" sorguları)', delta: -79, before: 152, after: 73 },
  { name: 'EN Duty Pharmacy', delta: -73, before: 131, after: 58 },
];
const LOSS_NOTE = 'Kaybın %58\'i TR nöbetçi eczaneden; "nöbetçi eczane" ana kelimesi ilk 100 dışına çıktı. Aynı dönemde nöbetçi eczane Google Ads tıklamaları İstanbul + Ankara\'da 21,2K\'dan 64,0K\'ya çıktı; reklamlar organik tıklamanın bir kısmını üstleniyor olabilir.';

// ─── Section 3 — Kategori Tablosu ─────────────────────────────────────────────

type CatRow = {
  name: string;
  clicksBefore: number; clicksAfter: number; clicksDelta: string; clicksUp: boolean;
  posBefore: number; posAfter: number; posBetter: boolean | null;
  paceDelta: string; paceUp: boolean | null;
};

const CATEGORY_ROWS: CatRow[] = [
  { name: 'AR Nöbetçi Eczane',                 clicksBefore: 4218, clicksAfter: 4259, clicksDelta: '+%1',  clicksUp: true,  posBefore: 6.1,  posAfter: 5.9,  posBetter: true,  paceDelta: '+%6',  paceUp: true  },
  { name: 'Online Doktor / Anında Doktor',     clicksBefore: 1866, clicksAfter: 1348, clicksDelta: '-%28', clicksUp: false, posBefore: 9.4,  posAfter: 10.4, posBetter: false, paceDelta: '-%14', paceUp: false },
  { name: 'TR Nöbetçi Eczane',                 clicksBefore: 2213, clicksAfter: 842,  clicksDelta: '-%62', clicksUp: false, posBefore: 9.5,  posAfter: 11.0, posBetter: false, paceDelta: '-%35', paceUp: false },
  { name: 'Türkçe Blog',                       clicksBefore: 489,  clicksAfter: 511,  clicksDelta: '+%4',  clicksUp: true,  posBefore: 12.9, posAfter: 13.1, posBetter: false, paceDelta: '+%5',  paceUp: true  },
  { name: 'RU Nöbetçi Eczane',                 clicksBefore: 565,  clicksAfter: 474,  clicksDelta: '-%16', clicksUp: false, posBefore: 6.0,  posAfter: 6.0,  posBetter: null,  paceDelta: '-%1',  paceUp: false },
  { name: 'Check-Up',                          clicksBefore: 142,  clicksAfter: 127,  clicksDelta: '-%11', clicksUp: false, posBefore: 12.5, posAfter: 11.9, posBetter: true,  paceDelta: '-%11', paceUp: false },
  { name: 'Evde Sağlık',                       clicksBefore: 84,   clicksAfter: 86,   clicksDelta: '+%2',  clicksUp: true,  posBefore: 13.3, posAfter: 13.7, posBetter: false, paceDelta: '-%7',  paceUp: false },
  { name: 'EN Duty Pharmacy',                  clicksBefore: 131,  clicksAfter: 58,   clicksDelta: '-%56', clicksUp: false, posBefore: 7.9,  posAfter: 8.7,  posBetter: false, paceDelta: '—',    paceUp: null  },
];

const fmtPos = (n: number) => n.toLocaleString('tr-TR', { minimumFractionDigits: 1, maximumFractionDigits: 1 });

// ─── Section 4 — Yükselenler / Düşenler ───────────────────────────────────────

const RISERS = [
  'AR nöbetçi eczane · Bursa · 115 → 208',
  'AR nöbetçi eczane · Mersin · 58 → 97',
  'AR nöbetçi eczane · Bağcılar · 13 → 46',
  'Online Endokrinoloji doktor sayfası · 0 → 28',
  '"nikotin zehirlenmesi belirtileri" · 1 → 7 · konum 5,7 → 2,9',
];
const FALLERS = [
  '/tr ana sayfa · 152 → 71',
  '"happ" / "happ health" (marka) · 126 → 51',
  'AR nöbetçi eczane · Şanlıurfa · 111 → 54',
  'AR nöbetçi eczane · Seyhan · 163 → 108',
  '"nöbetçi eczane" (genel) · 31 → 6',
];

// ─── Section 5 — Semrush ──────────────────────────────────────────────────────

const SEMRUSH_UP = [
  'en yakın nöbetçi eczane 81 → 17',
  'gaziantep nöbetçi eczane 38 → 13',
  'adana nöbetçi eczane 30 → 15',
  'samsun nöbetçi eczane 25 → 12',
  'ankara nöbetçi eczane 24 → 14',
  'evde serum ilk 100 dışı → 13',
  'evde kan alma 25 → 16',
];
const SEMRUSH_DOWN = [
  'nöbetçi eczane 25 → ilk 100 dışı',
  'en yakın eczane 23 → ilk 100 dışı',
  'şanlıurfa nöbetçi eczane 19 → 40',
  'online doktor 24 → 53',
  'online psikolog 31 → 81',
  'check-up 36 → 81',
  'evde uyku testi 18 → 48',
];
const SEMRUSH_STABLE = ['nöbetçi eczane esenyurt 15 → 15'];

// ─── Section 6 — Google Ads ───────────────────────────────────────────────────

const ADS_KPIS = [
  { label: 'Gösterim', value: '3.661' },
  { label: 'Tıklama', value: '201' },
  { label: 'CTR', value: '%5,5' },
  { label: 'Maliyet', value: '₺3.202', sub: 'Dönüşüm 4 · dönüşüm başı ₺801' },
];
const ADS_ROWS = [
  { group: 'İstanbul genel',          impr: '2.034', clicks: '134', ctr: '%6,6', cost: '₺2.144', conv: '1' },
  { group: 'Evde serum',              impr: '1.249', clicks: '40',  ctr: '%3,2', cost: '₺765',   conv: '2' },
  { group: 'Evde uyku testi',         impr: '293',   clicks: '22',  ctr: '%7,5', cost: '₺227',   conv: '1' },
  { group: 'Evde doktor / hemşire',   impr: '85',    clicks: '5',   ctr: '%5,9', cost: '₺66',    conv: '0' },
];
const ADS_ORGANIC_NOTE = "Organik etki: 'evde serum' ilk 100 dışından 13. sıraya çıktı; organik Evde Sağlık tıkı yatay (84 → 86). 'evde uyku testi' organikte 18 → 48 geriledi; reklam bu kelimede trafiği taşıyor.";

// ─── Section 7 — Özet ─────────────────────────────────────────────────────────

const SUMMARY = [
  'Web tıklaması 1–20 Kasım\'a göre −%23, önceki 20 güne göre −%7; düşüşün %58\'i TR nöbetçi eczaneden.',
  'AR nöbetçi eczane toparlandı (tık +%1, konum 6,1 → 5,9); Semrush\'ta 5 il kelimesi 10+ sıra yükseldi.',
  'Takip: Online Doktor konumu (9,4 → 10,4), marka aramaları (152 → 73 tık) ve nöbetçi eczane reklamlarının organik tıklamaya etkisi.',
];

// ─── Small pieces ─────────────────────────────────────────────────────────────

function CardHeader({ icon, title, subtitle }: { icon: React.ReactNode; title: string; subtitle?: string }) {
  return (
    <div className="flex items-center gap-2.5 mb-4">
      <div className="w-8 h-8 bg-slate-50 rounded-xl flex items-center justify-center shrink-0">{icon}</div>
      <div>
        <p className="text-sm font-semibold text-gray-800">{title}</p>
        {subtitle && <p className="text-xs text-gray-400">{subtitle}</p>}
      </div>
    </div>
  );
}

function DirIcon({ dir, className = '' }: { dir: 'up' | 'down' | 'flat'; className?: string }) {
  if (dir === 'up') return <TrendingUp size={12} className={className} />;
  if (dir === 'down') return <TrendingDown size={12} className={className} />;
  return <Minus size={12} className={className} />;
}

// ─── Main ─────────────────────────────────────────────────────────────────────

export default function SEODashboard() {
  const maxLoss = Math.max(...LOSS_SOURCES.map(s => Math.abs(s.delta)));

  return (
    <div className="min-h-screen bg-slate-50">
      <main className="max-w-screen-2xl mx-auto px-6 py-6 flex flex-col gap-5">

        {/* Title + period chips */}
        <div className="flex flex-col gap-2">
          <h2 className="text-xl font-bold text-gray-900 tracking-tight">SEO Performansı</h2>
          <div className="flex flex-wrap items-center gap-2">
            {PERIOD_CHIPS.map(chip => (
              <span key={chip} className="text-xs font-semibold text-blue-700 bg-blue-50 border border-blue-100 px-3 py-1 rounded-full">
                {chip}
              </span>
            ))}
          </div>
          <p className="text-[11px] text-gray-400">{SOURCE_LINE}</p>
        </div>

        {/* Section 1 — KPI cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {KPI.map(k => (
            <div key={k.label} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 flex flex-col gap-1.5">
              <div className="flex items-center gap-2">
                {k.icon}
                <span className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider">{k.label}</span>
              </div>
              <span className="text-2xl font-bold text-gray-900 tabular-nums">{k.value}</span>
              <span className="text-xs text-gray-400">{k.prev}</span>
              <span className={`inline-flex items-center gap-1 text-xs font-bold w-fit px-1.5 py-0.5 rounded-md ${
                k.dir === 'up' ? 'text-emerald-600 bg-emerald-50' : k.dir === 'down' ? 'text-red-500 bg-red-50' : 'text-gray-400 bg-gray-50'
              }`}>
                <DirIcon dir={k.dir} />
                {k.change}
              </span>
            </div>
          ))}
        </div>

        <div className="flex items-start gap-2 bg-amber-50 border border-amber-100 rounded-xl px-4 py-2.5">
          <AlertCircle size={13} className="text-amber-500 mt-0.5 shrink-0" />
          <p className="text-[11px] text-amber-700 leading-relaxed">{PACE_BAND}</p>
        </div>

        {/* Section 2 — Düşüşün Kaynağı */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
          <CardHeader
            icon={<TrendingDown size={16} className="text-red-500" />}
            title="Düşüşün Kaynağı"
            subtitle="1–20 Kas → 1–20 Ara tıklama kaybı · toplam −2.346"
          />
          <div className="flex flex-col gap-2">
            {LOSS_SOURCES.map(s => (
              <div key={s.name} className="flex items-center gap-3">
                <span className="w-56 shrink-0 text-xs font-medium text-gray-700 truncate">{s.name}</span>
                <div className="flex-1 h-7 bg-gray-50 rounded-lg overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-red-400 to-red-500 rounded-lg flex items-center justify-end px-2"
                    style={{ width: `${(Math.abs(s.delta) / maxLoss) * 100}%` }}
                  />
                </div>
                <span className="w-44 shrink-0 text-right text-xs tabular-nums">
                  <span className="font-bold text-red-500">−{Math.abs(s.delta).toLocaleString('tr-TR')}</span>
                  <span className="text-gray-400 ml-1.5">({s.before.toLocaleString('tr-TR')} → {s.after.toLocaleString('tr-TR')})</span>
                </span>
              </div>
            ))}
          </div>
          <div className="mt-4 flex gap-2.5 items-start bg-slate-800 rounded-xl px-4 py-3">
            <Info size={13} className="text-slate-400 mt-0.5 shrink-0" />
            <p className="text-[11px] text-slate-300 leading-relaxed">{LOSS_NOTE}</p>
          </div>
        </div>

        {/* Section 3 — Kategori tablosu */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
          <CardHeader
            icon={<Search size={16} className="text-blue-600" />}
            title="Kategori Performansı"
            subtitle="Google Search Console · 1–20 Kas → 1–20 Ara"
          />
          <div className="overflow-x-auto rounded-xl border border-gray-100">
            <table className="w-full text-xs border-collapse min-w-[760px]">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100">
                  <th className="text-left px-4 py-2.5 font-semibold text-gray-500 uppercase tracking-wider">Sayfa Grubu</th>
                  <th className="text-right px-4 py-2.5 font-semibold text-gray-500 uppercase tracking-wider">Tık 1–20 Kas → 1–20 Ara</th>
                  <th className="text-right px-4 py-2.5 font-semibold text-gray-500 uppercase tracking-wider">Δ</th>
                  <th className="text-right px-4 py-2.5 font-semibold text-gray-500 uppercase tracking-wider">Konum</th>
                  <th className="text-right px-4 py-2.5 font-semibold text-gray-500 uppercase tracking-wider">Son 20 gün Δ (vs 11–30 Kas)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {CATEGORY_ROWS.map(r => (
                  <tr key={r.name} className="hover:bg-gray-50/60 transition-colors">
                    <td className="px-4 py-2.5 font-semibold text-gray-700">{r.name}</td>
                    <td className="px-4 py-2.5 text-right tabular-nums text-gray-600">
                      {r.clicksBefore.toLocaleString('tr-TR')} → <span className="font-bold text-gray-800">{r.clicksAfter.toLocaleString('tr-TR')}</span>
                    </td>
                    <td className="px-4 py-2.5 text-right">
                      <span className={`inline-flex items-center gap-0.5 font-bold tabular-nums ${r.clicksUp ? 'text-emerald-600' : 'text-red-500'}`}>
                        <DirIcon dir={r.clicksUp ? 'up' : 'down'} />
                        {r.clicksDelta}
                      </span>
                    </td>
                    <td className="px-4 py-2.5 text-right tabular-nums text-gray-600">
                      {fmtPos(r.posBefore)} → <span className="font-bold text-gray-800">{fmtPos(r.posAfter)}</span>
                      {r.posBetter !== null && (
                        <span className={`ml-1.5 inline-flex items-center ${r.posBetter ? 'text-emerald-600' : 'text-red-500'}`}>
                          <DirIcon dir={r.posBetter ? 'up' : 'down'} />
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-2.5 text-right">
                      {r.paceUp === null ? (
                        <span className="text-gray-300">—</span>
                      ) : (
                        <span className={`inline-flex items-center gap-0.5 font-bold tabular-nums ${r.paceUp ? 'text-emerald-600' : 'text-red-500'}`}>
                          <DirIcon dir={r.paceUp ? 'up' : 'down'} />
                          {r.paceDelta}
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-[10px] text-gray-400">Konumda düşük sayı daha iyidir: yeşil ▲ konum iyileşmesi, kırmızı ▼ konum gerilemesi gösterir.</p>
        </div>

        {/* Section 4 — Yükselenler / Düşenler */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
            <CardHeader icon={<TrendingUp size={16} className="text-emerald-500" />} title="Yükselenler" subtitle="GSC tık, 1–20 Kas → 1–20 Ara" />
            <ul className="flex flex-col gap-1.5">
              {RISERS.map(item => (
                <li key={item} className="flex items-center gap-2 text-xs text-gray-700 bg-emerald-50/60 border border-emerald-50 rounded-lg px-3 py-2">
                  <TrendingUp size={11} className="text-emerald-500 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
            <CardHeader icon={<TrendingDown size={16} className="text-red-500" />} title="Düşenler" subtitle="GSC tık, 1–20 Kas → 1–20 Ara" />
            <ul className="flex flex-col gap-1.5">
              {FALLERS.map(item => (
                <li key={item} className="flex items-center gap-2 text-xs text-gray-700 bg-red-50/60 border border-red-50 rounded-lg px-3 py-2">
                  <TrendingDown size={11} className="text-red-500 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Section 5 — Semrush */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
          <CardHeader
            icon={<Search size={16} className="text-orange-500" />}
            title="Semrush Sıralama"
            subtitle="Semrush Position Tracking · TR · 20 Kasım → 20 Aralık 2026"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="flex flex-col gap-1.5">
              <p className="text-[11px] font-bold text-emerald-600 uppercase tracking-wider flex items-center gap-1"><TrendingUp size={11} />Yükselen</p>
              {SEMRUSH_UP.map(item => (
                <p key={item} className="text-xs text-gray-700 bg-emerald-50/60 border border-emerald-50 rounded-lg px-3 py-1.5">{item}</p>
              ))}
            </div>
            <div className="flex flex-col gap-1.5">
              <p className="text-[11px] font-bold text-red-500 uppercase tracking-wider flex items-center gap-1"><TrendingDown size={11} />Düşen</p>
              {SEMRUSH_DOWN.map(item => (
                <p key={item} className="text-xs text-gray-700 bg-red-50/60 border border-red-50 rounded-lg px-3 py-1.5">{item}</p>
              ))}
            </div>
            <div className="flex flex-col gap-1.5">
              <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1"><Minus size={11} />Sabit</p>
              {SEMRUSH_STABLE.map(item => (
                <p key={item} className="text-xs text-gray-700 bg-gray-50 border border-gray-100 rounded-lg px-3 py-1.5">{item}</p>
              ))}
            </div>
          </div>
        </div>

        {/* Section 6 — Google Ads */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
          <CardHeader
            icon={<Megaphone size={16} className="text-amber-500" />}
            title="Evde Sağlık Google Ads · evde_saglik_istanbul_search · 1–20 Aralık 2026"
            subtitle="1–20 Kasım'da bu kampanyada harcama yoktu."
          />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-4">
            {ADS_KPIS.map(k => (
              <div key={k.label} className="bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 flex flex-col gap-1">
                <span className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider">{k.label}</span>
                <span className="text-xl font-bold text-gray-800 tabular-nums">{k.value}</span>
                {k.sub && <span className="text-[10px] text-gray-400">{k.sub}</span>}
              </div>
            ))}
          </div>
          <div className="overflow-x-auto rounded-xl border border-gray-100">
            <table className="w-full text-xs border-collapse min-w-[640px]">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100">
                  <th className="text-left px-4 py-2.5 font-semibold text-gray-500 uppercase tracking-wider">Reklam Grubu</th>
                  <th className="text-right px-4 py-2.5 font-semibold text-gray-500 uppercase tracking-wider">Gösterim</th>
                  <th className="text-right px-4 py-2.5 font-semibold text-gray-500 uppercase tracking-wider">Tık</th>
                  <th className="text-right px-4 py-2.5 font-semibold text-gray-500 uppercase tracking-wider">CTR</th>
                  <th className="text-right px-4 py-2.5 font-semibold text-gray-500 uppercase tracking-wider">Maliyet</th>
                  <th className="text-right px-4 py-2.5 font-semibold text-gray-500 uppercase tracking-wider">Dönüşüm</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {ADS_ROWS.map(r => (
                  <tr key={r.group} className="hover:bg-gray-50/60 transition-colors">
                    <td className="px-4 py-2.5 font-semibold text-gray-700">{r.group}</td>
                    <td className="px-4 py-2.5 text-right tabular-nums text-gray-600">{r.impr}</td>
                    <td className="px-4 py-2.5 text-right tabular-nums text-gray-600">{r.clicks}</td>
                    <td className="px-4 py-2.5 text-right tabular-nums text-gray-600">{r.ctr}</td>
                    <td className="px-4 py-2.5 text-right tabular-nums text-gray-600">{r.cost}</td>
                    <td className="px-4 py-2.5 text-right tabular-nums font-bold text-gray-800">{r.conv}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-3 flex gap-2 items-start bg-blue-50 border border-blue-100 rounded-lg px-3 py-2">
            <Lightbulb size={12} className="text-blue-500 mt-0.5 shrink-0" />
            <p className="text-[11px] text-blue-700 leading-relaxed">{ADS_ORGANIC_NOTE}</p>
          </div>
        </div>

        {/* Section 7 — Özet */}
        <div className="bg-slate-800 rounded-2xl px-5 py-4 flex gap-3 items-start">
          <div className="w-7 h-7 rounded-lg bg-slate-700 flex items-center justify-center shrink-0 mt-0.5">
            <Info size={14} className="text-slate-300" />
          </div>
          <div className="flex flex-col gap-1.5">
            <p className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Özet · 1–20 Aralık 2026</p>
            <ul className="text-sm text-slate-400 flex flex-col gap-2">
              {SUMMARY.map((line, i) => (
                <li key={i} className="flex gap-2">
                  <span className="text-slate-500 shrink-0">•</span>
                  {line}
                </li>
              ))}
            </ul>
          </div>
        </div>

      </main>
    </div>
  );
}
