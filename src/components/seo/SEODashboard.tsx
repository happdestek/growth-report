import { TrendingUp, TrendingDown, Minus, Search, FileText, BarChart2, Lightbulb, Info, X } from 'lucide-react';
import { useState } from 'react';

const SEO_KPI = [
  { label: 'Clicks', current: 14100, prev: 20300, format: (n: number) => (n / 1000).toFixed(1) + 'K', color: 'blue', changeLabel: '-%30' },
  { label: 'Impressions', current: 1580000, prev: 2900000, format: (n: number) => (n / 1000000).toFixed(2) + 'M', color: 'emerald', changeLabel: '-%46' },
  { label: 'CTR', current: 0.9, prev: 0.7, format: (n: number) => n.toFixed(1) + '%', color: 'amber', changeLabel: '+0.2 pp' },
  { label: 'Average Position', current: 10.5, prev: 10.0, format: (n: number) => n.toFixed(1), color: 'slate', lowerIsBetter: true, changeLabel: '+0.5 worse' },
];

const MONTHLY_TREND = [
  { month: 'Ekim 2025',  clicks: 56566,  impressions: 8599623,  ctr: 0.66, position: 7.8,  note: 'Baz değer' },
  { month: 'Kasım', clicks: 49613,  impressions: 7879672,  ctr: 0.63, position: 7.8,  note: 'Mevsimsel düşüş' },
  { month: 'Aralık',clicks: 50430,  impressions: 8358377,  ctr: 0.60, position: 8.1,  note: 'Yeni içerikler indeksleniyor' },
  { month: 'Ocak',  clicks: 61199,  impressions: 9576143,  ctr: 0.64, position: 8.1,  note: 'En yüksek click' },
  { month: 'Şubat', clicks: 48567,  impressions: 7864568,  ctr: 0.62, position: 8.0,  note: 'Kısa ay + altyapı geçişi + 500 hataları' },
  { month: 'Mart',  clicks: 58953,  impressions: 9899527,  ctr: 0.60, position: 8.1,  note: 'En yüksek impression' },
  { month: 'Nisan', clicks: 44100,  impressions: 8140000,  ctr: 0.53, position: 8.3,  note: '' },
  { month: 'Mayıs',   clicks: 54900,  impressions: 9470000, ctr: 0.60, position: 8.6,  note: 'Tıklama ve gösterim artışı' },
  { month: 'Haziran', clicks: 34500,  impressions: 6060000, ctr: 0.60, position: 8.8,  note: 'Mevsimsel düşüş' },
  { month: 'Temmuz',  clicks: 28400,  impressions: 4740000, ctr: 0.60, position: 9.0,  note: 'Görünürlük hacminde daralma' },
  { month: 'Ağustos', clicks: 27600,  impressions: 4550000, ctr: 0.60, position: 9.3,  note: 'Stabilizasyon sinyali' },
  { month: 'Eylül 2026', clicks: 24458, impressions: 4142857, ctr: 0.60, position: 9.5, note: 'Canlı öncesi karşılaştırma' },
  { month: 'Ekim 2026', clicks: 20300, impressions: 2900000, ctr: 0.70, position: 10.0, note: 'Canlı sonrası ilk ay' },
  { month: 'Kasım 2026', clicks: 14100, impressions: 1580000, ctr: 0.90, position: 10.5, note: 'Düşüş sürüyor' },
];

const catColorMap: Record<string, { bg: string; text: string; border: string }> = {
  blue: { bg: 'bg-blue-50', text: 'text-blue-600', border: 'border-blue-100' },
  emerald: { bg: 'bg-emerald-50', text: 'text-emerald-600', border: 'border-emerald-100' },
  amber: { bg: 'bg-amber-50', text: 'text-amber-600', border: 'border-amber-100' },
  teal: { bg: 'bg-teal-50', text: 'text-teal-600', border: 'border-teal-100' },
};

interface NobetciRow {
  month: string;
  trClicks: number;
  arClicks: number;
  totalClicks: number;
  totalImpressions: number;
  partial?: boolean;
}

const NOBETCI_MONTHLY: NobetciRow[] = [
  { month: 'Ekim 2025',  trClicks: 41769, arClicks: 10808, totalClicks: 52577, totalImpressions: 7771411 },
  { month: 'Kasım 2025', trClicks: 35619, arClicks: 10260, totalClicks: 45879, totalImpressions: 6982662 },
  { month: 'Aralık 2025',trClicks: 35216, arClicks: 11025, totalClicks: 46241, totalImpressions: 7273224 },
  { month: 'Ocak 2026',  trClicks: 45229, arClicks: 11517, totalClicks: 56746, totalImpressions: 8357113 },
  { month: 'Şubat 2026', trClicks: 36349, arClicks: 8352,  totalClicks: 44701, totalImpressions: 6680766 },
  { month: 'Mart 2026',  trClicks: 44150, arClicks: 11747, totalClicks: 55897, totalImpressions: 8779400 },
  { month: 'Nisan 2026', trClicks: 27445, arClicks: 7421,  totalClicks: 30558, totalImpressions: 6468901 },
  { month: 'Mayıs 2026', trClicks: 26500, arClicks: 4400,  totalClicks: 30900, totalImpressions: 6750000 },
  { month: 'Haziran 2026', trClicks: 0, arClicks: 0, totalClicks: 28390, totalImpressions: 3540000, partial: true },
  { month: 'Temmuz 2026',  trClicks: 0, arClicks: 0, totalClicks: 16400, totalImpressions: 3670000, partial: true },
  { month: 'Ağustos 2026', trClicks: 0, arClicks: 0, totalClicks: 15700, totalImpressions: 3530000, partial: true },
  { month: 'Ekim 2026', trClicks: 6284, arClicks: 9951, totalClicks: 16235, totalImpressions: 2396405 },
  { month: 'Kasım 2026', trClicks: 2720, arClicks: 6320, totalClicks: 10100, totalImpressions: 1110000 },
];

const CATEGORY_MONTHLY: Record<string, { month: string; clicks: number; impressions: number; ctr: string; position?: number; note?: string; highlight?: 'warn' | 'peak' }[]> = {
  'Blog İçerikleri': [
    { month: 'Kasım 2026', clicks: 1030, impressions: 354000, ctr: '0.30%', position: 13.8 },
    { month: 'Ekim 2026', clicks: 811, impressions: 232066, ctr: '0.30%', position: 14.9, note: 'İlk tam ay' },
    { month: 'Pre-live · 7 Ağu–6 Eyl', clicks: 503, impressions: 198664, ctr: '0.30%', position: 17.2, note: 'Karşılaştırma' },
    { month: 'Ağustos 2026', clicks: 472, impressions: 190000, ctr: '0.20%', position: 16.6, note: '' },
    { month: 'Temmuz 2026', clicks: 416, impressions: 160000, ctr: '0.30%', position: 17.0, note: '' },
    { month: 'Haziran 2026', clicks: 402, impressions: 175000, ctr: '0.20%', note: '' },
    { month: 'Mayıs 2026', clicks: 386, impressions: 156000, ctr: '0.25%', position: 15.6, note: '' },
    { month: 'Nisan 2026', clicks: 432, impressions: 201000, ctr: '0.21%', note: 'En yüksek impression' },
    { month: 'Mart 2026', clicks: 436, impressions: 171564, ctr: '0.25%', note: 'En yüksek gösterim' },
    { month: 'Şubat 2026', clicks: 694, impressions: 161396, ctr: '0.43%' },
    { month: 'Ocak 2026', clicks: 723, impressions: 160503, ctr: '0.45%', note: '70 yeni blog eklendi' },
    { month: 'Aralık 2025', clicks: 688, impressions: 143294, ctr: '0.48%', note: 'Yeni içerikler indeksleniyor' },
    { month: 'Kasım 2025', clicks: 655, impressions: 106774, ctr: '0.61%' },
    { month: 'Ekim 2025', clicks: 642, impressions: 100524, ctr: '0.64%', note: 'Baz değer' },
  ],
  'Check-up': [
    { month: 'Kasım 2026', clicks: 147, impressions: 5500, ctr: '2.70%', position: 9.2 },
    { month: 'Ekim 2026', clicks: 187, impressions: 6700, ctr: '2.80%', position: 13.0, note: 'İlk tam ay' },
    { month: 'Pre-live · 7 Ağu–6 Eyl', clicks: 110, impressions: 6267, ctr: '1.80%', position: 12.1, note: 'Karşılaştırma' },
    { month: 'Ağustos 2026', clicks: 119, impressions: 5990, ctr: '2.00%', position: 12.4, note: '' },
    { month: 'Temmuz 2026', clicks: 127, impressions: 4270, ctr: '3.00%', position: 10.6, note: '' },
    { month: 'Haziran 2026', clicks: 134, impressions: 5100, ctr: '2.65%', position: 12.1, note: '' },
    { month: 'Mayıs 2026', clicks: 118, impressions: 4350,  ctr: '2.71%', position: 10.7, note: '' },
    { month: 'Nisan 2026', clicks: 159, impressions: 5996,  ctr: '2.65%', position: 7.21, note: '' },
    { month: 'Mart 2026',  clicks: 152, impressions: 6253,  ctr: '2.43%', position: 9.6, highlight: 'warn', note: 'Ramazan Bayramı etkisi' },
    { month: 'Şubat 2026', clicks: 197, impressions: 5660,  ctr: '3.48%', position: 7.9 },
    { month: 'Ocak 2026',  clicks: 282, impressions: 6940,  ctr: '4.06%', position: 8.6, highlight: 'peak' },
    { month: 'Aralık 2025',clicks: 201, impressions: 10340, ctr: '1.94%', position: 7.7 },
    { month: 'Kasım 2025', clicks: 179, impressions: 9046,  ctr: '1.98%', position: 6.5 },
    { month: 'Ekim 2025',  clicks: 224, impressions: 9711,  ctr: '2.31%', position: 7.1 },
  ],
  'Evde Sağlık': [
    { month: 'Kasım 2026', clicks: 151, impressions: 10500, ctr: '1.40%', position: 13.1 },
    { month: 'Ekim 2026', clicks: 125, impressions: 6623, ctr: '1.90%', position: 11.9, note: 'İlk tam ay' },
    { month: 'Pre-live · 7 Ağu–6 Eyl', clicks: 86, impressions: 5480, ctr: '1.60%', position: 14.5, note: 'Karşılaştırma' },
    { month: 'Ağustos 2026', clicks: 92, impressions: 5440, ctr: '1.70%', position: 14.0, note: '' },
    { month: 'Temmuz 2026', clicks: 113, impressions: 5130, ctr: '2.20%', position: 11.4, note: '' },
    { month: 'Haziran 2026', clicks: 106, impressions: 4600, ctr: '2.30%', position: 10.4, note: '' },
    { month: 'Mayıs 2026', clicks: 100, impressions: 4490, ctr: '2.23%', position: 10.6, note: '' },
    { month: 'Nisan 2026', clicks: 137, impressions: 6289, ctr: '2.18%', position: 7.65, note: '' },
    { month: 'Mart 2026',  clicks: 132, impressions: 6179, ctr: '2.14%', position: 7.7, highlight: 'warn', note: 'Ramazan Bayramı etkisi' },
    { month: 'Şubat 2026', clicks: 165, impressions: 4994, ctr: '3.30%', position: 9.1 },
    { month: 'Ocak 2026',  clicks: 184, impressions: 6177, ctr: '2.98%', position: 8.6, highlight: 'peak' },
    { month: 'Aralık 2025',clicks: 136, impressions: 8088, ctr: '1.68%', position: 7.4 },
    { month: 'Kasım 2025', clicks: 152, impressions: 6130, ctr: '2.48%', position: 7.0 },
    { month: 'Ekim 2025',  clicks: 125, impressions: 4825, ctr: '2.59%', position: 6.8 },
  ],
};

type CategoryCard = {
  name: string;
  icon: string;
  color: keyof typeof catColorMap;
  clicks: string;
  clicksDelta: string;
  impr: string;
  imprDelta: string;
  ctr: string;
  ctrDelta: string;
  pos: string;
  posDelta: string;
  ekim: string;
  sentence: string;
  breakdown?: string[];
};

const CATEGORY_CARDS: CategoryCard[] = [
  {
    name: 'Nöbetçi Eczane', icon: '💊', color: 'blue',
    clicks: '10.100', clicksDelta: '-%38', impr: '1,11M', imprDelta: '-%54', ctr: '0.90%', ctrDelta: '+0,2 pp', pos: '9.4', posDelta: '+0,1',
    ekim: 'Ekim: Clicks 16.235 · Impr. 2,4M · CTR 0.70%',
    sentence: 'Kayıp tüm dillerde; en sert düşüş Türkçe sayfalarda.',
    breakdown: ['TR 6.280 → 2.720 (−%57)', 'AR 8.180 → 6.320 (−%23)', 'RU 1.310 → 801 (−%39)', 'EN 351 → 183 (−%48)'],
  },
  {
    name: 'Blog İçerikleri', icon: '📝', color: 'emerald',
    clicks: '1.030', clicksDelta: '+%27', impr: '354K', imprDelta: '+%53', ctr: '0.30%', ctrDelta: '0', pos: '13.8', posDelta: 'iyileşti (14,9)',
    ekim: 'Ekim: Clicks 811 · Impr. 232K · CTR 0.30%',
    sentence: 'Tıklama ve gösterim büyüdü, konum iyileşti; CTR hâlâ düşük.',
  },
  {
    name: 'Check-up', icon: '🩺', color: 'amber',
    clicks: '147', clicksDelta: '-%9', impr: '5,5K', imprDelta: '+%8', ctr: '2.70%', ctrDelta: '-0,5 pp', pos: '9.2', posDelta: '+0,3',
    ekim: 'Ekim: Clicks 162 · Impr. 5,1K · CTR 3.20%',
    sentence: 'Gösterim arttı, tık ve CTR hafif geriledi.',
  },
  {
    name: 'Evde Sağlık', icon: '🏠', color: 'teal',
    clicks: '151', clicksDelta: '+%17', impr: '10,5K', imprDelta: '+%46', ctr: '1.40%', ctrDelta: '-0,4 pp', pos: '13.1', posDelta: '+1,3',
    ekim: 'Ekim: Clicks 129 · Impr. 7,2K · CTR 1.80%',
    sentence: 'Tık ve gösterim büyüdü; konum 2. sayfaya kaydı.',
  },
  {
    name: 'Online Doktor', icon: '🩺', color: 'blue',
    clicks: '2.540', clicksDelta: '-%12', impr: '182K', imprDelta: '+%26', ctr: '1.40%', ctrDelta: '-0,6 pp', pos: '10.0', posDelta: '+0,2',
    ekim: 'Ekim: Clicks 2.880 · Impr. 144K',
    sentence: 'Görünürlük büyüdü, tıklama gerisinde kaldı.',
  },
];

const NOV_UPS = [
  'Blog tıklama +%27 (811 → 1.030), konum 14,9 → 13,8',
  'Evde Sağlık tıklama +%17 (129 → 151), gösterim +%46',
  'Online Doktor gösterim +%26 (144K → 182K)',
  'Check-up gösterim +%8 (5,1K → 5,5K)',
  '/hakkimizda tıklama 18 → 22',
];

const NOV_DOWNS = [
  'TR Nöbetçi Eczane tıklama -%57 (6.280 → 2.720)',
  'AR Nöbetçi Eczane tıklama -%23 (8.180 → 6.320)',
  'RU Nöbetçi Eczane tıklama -%39 (1.310 → 801)',
  '/tr ana sayfa tıklama -%34 (305 → 201), konum 4,2 → 5,6',
  'Online Doktor tıklama -%12 (2.880 → 2.540)',
];

const DONE_ITEMS = [
  'AI agent ile 4 dilde 136 blog içeriği',
  'Nöbetçi eczane uygulama pop-up\'ı (Ekim ~2,47K request)',
  'Düşen ilçelerde Google Ads desteği',
  'Organization şeması ve tarih altyapısı',
  'Psikolojik test sayfaları SEO uyumlu',
  'Evde Sağlık il/ilçe sayfaları açıldı',
];

const DEC_ITEMS = [
  'Nöbetçi eczane hub\'ı konum izni olmadan dolu liste göstersin',
  'İstanbul il sayfası ilçe gezginine dönsün',
  'Hizmet sayfalarına tarih altyapısı',
  'Blog\'dan hizmet sayfalarına iç link',
  'Yüksek gösterim/düşük CTR bloglarda title-meta optimizasyonu',
];

interface CategoryModalProps {
  cat: typeof CATEGORY_CARDS[0];
  onClose: () => void;
}

function CategoryModal({ cat, onClose }: CategoryModalProps) {
  const rows = CATEGORY_MONTHLY[cat.name];
  const isNobetci = cat.name === 'Nöbetçi Eczane';
  const c = catColorMap[cat.color];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />
      <div
        className="relative bg-white rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden"
        onClick={e => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="text-xl">{cat.icon}</span>
            <div>
              <p className="text-sm font-bold text-gray-900">{cat.name}</p>
              <p className="text-xs text-gray-400">{isNobetci ? 'Türkçe + Arapça + Rusça + İngilizce' : cat.name === 'Check-up' ? 'Hizmet sayfaları + doktor sayfaları — branded sorgulara dayanmaktadır' : cat.name === 'Evde Sağlık' ? 'Evde hemşire, serum, radyoloji, yoğun bakım hizmetleri' : 'Aylık performans verisi'}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-xl bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
          >
            <X size={14} className="text-gray-500" />
          </button>
        </div>

        {isNobetci ? (
          <div className="p-5 space-y-4">
            <div className={`rounded-xl px-4 py-3 border ${c.border} ${c.bg}`}>
              <p className={`text-xs font-semibold ${c.text}`}>Site trafiğinin ana kaynağı — toplam tıklamaların %75'inden fazlasını oluşturur</p>
            </div>
            <div className="overflow-x-auto rounded-xl border border-gray-100">
              <table className="w-full text-xs border-collapse">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="text-left px-3 py-2.5 font-semibold text-gray-500 uppercase tracking-wider">Ay</th>
                    <th className="text-right px-3 py-2.5 font-semibold text-gray-500 uppercase tracking-wider">TR Click</th>
                    <th className="text-right px-3 py-2.5 font-semibold text-gray-500 uppercase tracking-wider">AR Click</th>
                    <th className="text-right px-3 py-2.5 font-semibold text-gray-500 uppercase tracking-wider">Toplam Click</th>
                    <th className="text-right px-3 py-2.5 font-semibold text-gray-500 uppercase tracking-wider">Toplam Imp.</th>
                  </tr>
                </thead>
                <tbody>
                  {[...NOBETCI_MONTHLY].reverse().map((row, i) => (
                    <tr key={i} className={`border-t border-gray-100 ${row.month === 'Kasım 2026' ? 'bg-blue-50/40' : 'hover:bg-gray-50/60'} transition-colors`}>
                      <td className="px-3 py-2.5 font-semibold text-gray-700">{row.month}</td>
                      <td className="px-3 py-2.5 text-right tabular-nums text-gray-700 font-medium">{row.partial ? <span className="text-gray-300">—</span> : row.trClicks.toLocaleString('tr-TR')}</td>
                      <td className="px-3 py-2.5 text-right tabular-nums text-blue-600 font-medium">{row.partial ? <span className="text-gray-300">—</span> : row.arClicks.toLocaleString('tr-TR')}</td>
                      <td className={`px-3 py-2.5 text-right tabular-nums font-bold ${c.text}`}>{row.totalClicks.toLocaleString('tr-TR')}</td>
                      <td className="px-3 py-2.5 text-right tabular-nums text-gray-600">{row.totalImpressions.toLocaleString('tr-TR')}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="rounded-xl border border-amber-100 bg-amber-50 px-4 py-3 space-y-2">
              <p className="text-xs font-semibold text-amber-700">Kasım 2026 · Dil kırılımı</p>
              <p className="text-xs text-amber-700 leading-relaxed">TR 6.280 → 2.720 click (-%57) · AR 8.180 → 6.320 (-%23) · RU 1.310 → 801 (-%39) · EN 351 → 183 (-%48). Kayıp tüm dillerde; en sert düşüş Türkçe sayfalarda.</p>
            </div>
          </div>
        ) : rows ? (
          <div className="p-5 space-y-4">
            <div className="overflow-x-auto rounded-xl border border-gray-100">
              <table className="w-full text-xs border-collapse">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="text-left px-3 py-2.5 font-semibold text-gray-500 uppercase tracking-wider">Ay</th>
                    <th className="text-right px-3 py-2.5 font-semibold text-gray-500 uppercase tracking-wider">Tıklamalar</th>
                    <th className="text-right px-3 py-2.5 font-semibold text-gray-500 uppercase tracking-wider">Gösterimler</th>
                    <th className="text-right px-3 py-2.5 font-semibold text-gray-500 uppercase tracking-wider">CTR</th>
                    <th className="text-right px-3 py-2.5 font-semibold text-gray-500 uppercase tracking-wider">Ort. Pos.</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row, i) => (
                    <tr key={i} className={`border-t border-gray-100 ${row.highlight === 'warn' ? 'bg-amber-50/40' : row.highlight === 'peak' ? 'bg-blue-50/40' : row.month === 'Kasım 2026' ? 'bg-blue-50/40' : 'hover:bg-gray-50/60'} transition-colors`}>
                      <td className="px-3 py-2.5 font-semibold text-gray-700">{row.month}</td>
                      <td className={`px-3 py-2.5 text-right tabular-nums font-semibold ${c.text}`}>{row.clicks.toLocaleString('tr-TR')}</td>
                      <td className="px-3 py-2.5 text-right tabular-nums text-gray-600">{row.impressions.toLocaleString('tr-TR')}</td>
                      <td className="px-3 py-2.5 text-right tabular-nums text-gray-600">{row.ctr}</td>
                      <td className="px-3 py-2.5 text-right tabular-nums text-gray-600">{row.position != null ? row.position.toFixed(1) : '—'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className={`rounded-xl p-3 border ${c.border} ${c.bg}`}>
              <p className={`text-xs leading-relaxed ${c.text}`}>{cat.sentence}</p>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}

function pctChange(curr: number, prev: number) {
  if (prev === 0) return null;
  return Math.round(((curr - prev) / prev) * 1000) / 10;
}

function KPICard({ kpi }: { kpi: typeof SEO_KPI[0] }) {
  const change = pctChange(kpi.current, kpi.prev);
  const lowerBetter = 'lowerIsBetter' in kpi && kpi.lowerIsBetter;
  const isPositive = change !== null && (lowerBetter ? change < 0 : change > 0);
  const isNegative = change !== null && (lowerBetter ? change > 0 : change < 0);

  const colorMap: Record<string, string> = {
    blue: 'bg-blue-50 text-blue-600',
    emerald: 'bg-emerald-50 text-emerald-600',
    amber: 'bg-amber-50 text-amber-600',
    slate: 'bg-slate-100 text-slate-600',
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">{kpi.label}</span>
        <span className={`text-sm px-3 py-1 rounded-full font-semibold ${colorMap[kpi.color]}`}>Kasım</span>
      </div>
      <div className="text-2xl font-bold text-gray-900 tabular-nums">{kpi.format(kpi.current)}</div>
      <div className="flex items-center justify-between">
        <span className="text-xs text-gray-400">Ekim: <span className="text-gray-600 font-medium">{kpi.format(kpi.prev)}</span></span>
        {change !== null && (
          <span className={`inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-md ${
            isPositive ? 'bg-emerald-50 text-emerald-600' :
            isNegative ? 'bg-red-50 text-red-500' :
            'bg-gray-50 text-gray-400'
          }`}>
            {isPositive ? <TrendingUp size={11} /> : isNegative ? <TrendingDown size={11} /> : <Minus size={11} />}
            {kpi.changeLabel ?? `${change > 0 ? '+' : ''}${change}%`}
          </span>
        )}
      </div>
    </div>
  );
}

function MiniLineChart() {
  const maxImp = Math.max(...MONTHLY_TREND.map(d => d.impressions));
  const maxClk = Math.max(...MONTHLY_TREND.map(d => d.clicks));
  const W = 100;
  const H = 60;
  const pad = 4;

  const impPoints = MONTHLY_TREND.map((d, i) => {
    const x = pad + (i / (MONTHLY_TREND.length - 1)) * (W - 2 * pad);
    const y = H - pad - ((d.impressions / maxImp) * (H - 2 * pad));
    return `${x},${y}`;
  }).join(' ');

  const clkPoints = MONTHLY_TREND.map((d, i) => {
    const x = pad + (i / (MONTHLY_TREND.length - 1)) * (W - 2 * pad);
    const y = H - pad - ((d.clicks / maxClk) * (H - 2 * pad));
    return `${x},${y}`;
  }).join(' ');

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-full" preserveAspectRatio="none">
      <polyline points={impPoints} fill="none" stroke="#10b981" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
      <polyline points={clkPoints} fill="none" stroke="#3b82f6" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
      {MONTHLY_TREND.map((d, i) => {
        const x = pad + (i / (MONTHLY_TREND.length - 1)) * (W - 2 * pad);
        const y = H - pad - ((d.impressions / maxImp) * (H - 2 * pad));
        return <circle key={i} cx={x} cy={y} r="1.5" fill="#10b981" />;
      })}
      {MONTHLY_TREND.map((d, i) => {
        const x = pad + (i / (MONTHLY_TREND.length - 1)) * (W - 2 * pad);
        const y = H - pad - ((d.clicks / maxClk) * (H - 2 * pad));
        return <circle key={i} cx={x} cy={y} r="1.5" fill="#3b82f6" />;
      })}
    </svg>
  );
}

export default function SEODashboard() {
  const [activeModal, setActiveModal] = useState<typeof CATEGORY_CARDS[0] | null>(null);

  return (
    <div className="flex flex-col gap-6">
      {activeModal && <CategoryModal cat={activeModal} onClose={() => setActiveModal(null)} />}

      {/* Page Title */}
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold text-gray-900 tracking-tight">SEO 11 Aylık Performans Analizi</h1>
        <p className="text-sm text-gray-400">Ekim 2025 — Kasım 2026 · Google Search Console verileri</p>
      </div>

      {/* KPI Section */}
      <section>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {SEO_KPI.map(kpi => <KPICard key={kpi.label} kpi={kpi} />)}
        </div>
        <div className="mt-3 flex flex-col gap-2">
          <div className="bg-blue-50 border border-blue-100 rounded-xl px-4 py-3">
            <p className="text-xs text-blue-700 leading-relaxed">
              <span className="font-semibold">Not:</span> SEO performansı yalnızca ortalama pozisyona göre değil, gösterim (impression) ve tıklama (click) artışı üzerinden değerlendirilmelidir.
            </p>
          </div>
        </div>
      </section>

      {/* Trend + Insights */}
      <div className="grid grid-cols-1 xl:grid-cols-5 gap-5">
        {/* Monthly Trend Table + Chart */}
        <div className="xl:col-span-3 flex flex-col gap-4">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 bg-blue-50 rounded-xl flex items-center justify-center">
                <BarChart2 size={15} className="text-blue-600" />
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-800">Aylık Trend</p>
                <p className="text-xs text-gray-400">Ekim 2025 — Kasım 2026 performans özeti</p>
              </div>
            </div>

            {/* Chart */}
            <div className="h-16 mb-4 relative">
              <MiniLineChart />
              <div className="absolute top-0 right-0 flex items-center gap-3">
                <span className="flex items-center gap-1 text-[10px] text-emerald-600 font-medium"><span className="w-3 h-0.5 bg-emerald-500 inline-block rounded" /> Impressions</span>
                <span className="flex items-center gap-1 text-[10px] text-blue-600 font-medium"><span className="w-3 h-0.5 bg-blue-500 inline-block rounded" /> Clicks</span>
              </div>
            </div>

            <div className="overflow-x-auto rounded-xl border border-gray-100">
              <table className="w-full text-xs border-collapse">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="text-left px-3 py-2.5 font-semibold text-gray-500 uppercase tracking-wider">Ay</th>
                    <th className="text-right px-3 py-2.5 font-semibold text-gray-500 uppercase tracking-wider">Clicks</th>
                    <th className="text-right px-3 py-2.5 font-semibold text-gray-500 uppercase tracking-wider">Impressions</th>
                    <th className="text-right px-3 py-2.5 font-semibold text-gray-500 uppercase tracking-wider">CTR</th>
                    <th className="text-right px-3 py-2.5 font-semibold text-gray-500 uppercase tracking-wider">Avg. Pos.</th>
                    <th className="text-left px-3 py-2.5 font-semibold text-gray-500 uppercase tracking-wider">Trend</th>
                  </tr>
                </thead>
                <tbody>
                  {[...MONTHLY_TREND].reverse().map((row, i) => {
                    const isKasim = row.month === 'Kasım 2026';
                    const isMart = row.month === 'Mart';
                    const isOcak = row.month === 'Ocak';
                    const isSubat = row.month === 'Şubat';
                    const isAgustos = row.month === 'Ağustos';
                    return (
                      <tr key={i} className={`border-t border-gray-100 ${isKasim ? 'bg-blue-50/60' : isAgustos ? 'bg-blue-50/40' : isMart ? 'bg-emerald-50/40' : isOcak ? 'bg-blue-50/40' : isSubat ? 'bg-amber-50/40' : 'hover:bg-gray-50/60'} transition-colors`}>
                        <td className="px-3 py-2.5 font-semibold text-gray-700">
                          <div className="flex items-center gap-1.5">
                            {row.month}
                            {isKasim && <span className="text-[9px] bg-blue-100 text-blue-700 font-bold px-1.5 py-0.5 rounded-full">SON AY</span>}
                            {isMart && !isAgustos && <span className="text-[9px] bg-emerald-100 text-emerald-700 font-bold px-1.5 py-0.5 rounded-full">EN YÜKSEK IMP.</span>}
                            {isOcak && <span className="text-[9px] bg-blue-100 text-blue-600 font-bold px-1.5 py-0.5 rounded-full">EN YÜKSEK CLICK</span>}
                            {isSubat && <span className="text-[9px] bg-amber-100 text-amber-600 font-bold px-1.5 py-0.5 rounded-full">GEÇİCİ DÜŞÜŞ</span>}
                          </div>
                        </td>
                        <td className={`px-3 py-2.5 text-right tabular-nums font-semibold ${isKasim ? 'text-blue-700' : isAgustos ? 'text-blue-600' : isOcak ? 'text-blue-600' : 'text-gray-700'}`}>{row.clicks.toLocaleString('tr-TR')}</td>
                        <td className={`px-3 py-2.5 text-right tabular-nums font-semibold ${isMart ? 'text-emerald-600' : 'text-gray-700'}`}>{row.impressions.toLocaleString('tr-TR')}</td>
                        <td className="px-3 py-2.5 text-right tabular-nums text-gray-700">{row.ctr.toFixed(2)}%</td>
                        <td className="px-3 py-2.5 text-right tabular-nums text-gray-700">{row.position.toFixed(2)}</td>
                        <td className="px-3 py-2.5 text-left tabular-nums text-gray-400 text-[11px]">{row.note}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <p className="text-[11px] text-gray-400 leading-relaxed mt-3">Yıllık: Kasım 2025 49.613 → Kasım 2026 14.100 tıklama (−%72).</p>
          </div>
        </div>

        {/* Insights */}
        <div className="xl:col-span-2 flex flex-col gap-4">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 bg-amber-50 rounded-xl flex items-center justify-center">
                <Lightbulb size={15} className="text-amber-500" />
              </div>
              <p className="text-sm font-semibold text-gray-800">SEO İçgörüleri</p>
            </div>
            <ul className="flex flex-col gap-2.5">
              {[
                'Kasım\'da tıklama −%30, gösterim −%46; ortalama konum 10,0 → 10,5.',
                'Kaybın ana kaynağı yine TR Nöbetçi Eczane (−%57 tık).',
                'Blog ve Evde Sağlık büyüdü; Blog\'da konum 14,9 → 13,8 iyileşti.',
                'Online Doktor ve Check-Up\'ta gösterim arttı, tık hafif geriledi.',
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-xs text-gray-600">
                  <span className="w-4 h-4 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5 font-bold text-[9px]">{i + 1}</span>
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-4 bg-amber-50 rounded-xl p-3 border border-amber-100">
              <p className="text-xs font-semibold text-amber-700 mb-1">Kasım 2026 · Yönetim değerlendirmesi</p>
              <p className="text-xs text-amber-700 leading-relaxed">Düşüş Kasım'da hızlandı ve TR Nöbetçi Eczane'yle sınırlı kalmadı: Arapça, Rusça ve İngilizce nöbetçi eczane sayfaları da geriledi. Büyüyen tek alanlar Blog ve Evde Sağlık.</p>
            </div>
            <div className="mt-2 bg-slate-800 rounded-xl p-3 border border-slate-700">
              <p className="text-[10px] font-semibold text-slate-300 uppercase tracking-wider mb-1">Yönetim Özeti</p>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                Nöbetçi eczane trafiği kaybediliyor; hizmet tarafında görünürlük artıyor ama henüz tıklamaya dönmüyor. Aralık önceliği: nöbetçi eczane hub'ı ve hizmet sayfalarının ilk sayfaya taşınması.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Category Performance */}
      <section>
        <h2 className="text-sm font-bold text-gray-700 uppercase tracking-wider mb-3 flex items-center gap-2">
          <FileText size={14} className="text-gray-400" />
          Kategori Performansı
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {CATEGORY_CARDS.map(cat => {
            const c = catColorMap[cat.color];
            const deltaColor = (delta: string) => {
              if (delta.startsWith('+') && delta !== '0') return 'text-emerald-500';
              if (delta.startsWith('-')) return 'text-red-500';
              return 'text-gray-400';
            };
            return (
              <div key={cat.name} className={`bg-white rounded-2xl border ${c.border} shadow-sm p-5 flex flex-col gap-3`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">{cat.icon}</span>
                    <span className="text-sm font-semibold text-gray-800">{cat.name}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${c.bg} ${c.text}`}>Kasım 2026</span>
                    <button
                      onClick={() => setActiveModal(cat)}
                      className={`w-7 h-7 rounded-lg ${c.bg} ${c.text} flex items-center justify-center hover:opacity-80 transition-opacity`}
                      title="Detayları Gör"
                    >
                      <Info size={13} />
                    </button>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="flex flex-col">
                    <span className="text-[10px] text-gray-400 uppercase tracking-wider font-medium">Clicks</span>
                    <span className={`text-sm font-bold ${c.text}`}>{cat.clicks}</span>
                    <span className={`text-[10px] font-semibold ${deltaColor(cat.clicksDelta)}`}>{cat.clicksDelta}</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] text-gray-400 uppercase tracking-wider font-medium">Impr.</span>
                    <span className={`text-sm font-bold ${c.text}`}>{cat.impr}</span>
                    <span className={`text-[10px] font-semibold ${deltaColor(cat.imprDelta)}`}>{cat.imprDelta}</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] text-gray-400 uppercase tracking-wider font-medium">CTR</span>
                    <span className={`text-sm font-bold ${c.text}`}>{cat.ctr}</span>
                    <span className={`text-[10px] font-semibold ${deltaColor(cat.ctrDelta)}`}>{cat.ctrDelta}</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] text-gray-400 uppercase tracking-wider font-medium">Avg. Pos.</span>
                    <span className={`text-sm font-bold ${c.text}`}>{cat.pos}</span>
                    <span className={`text-[10px] font-semibold ${cat.posDelta.startsWith('iyileşti') ? 'text-emerald-500' : deltaColor(cat.posDelta)}`}>{cat.posDelta}</span>
                  </div>
                </div>
                <p className="text-[10px] text-gray-400">{cat.ekim}</p>
                {cat.breakdown && (
                  <div className="grid grid-cols-2 gap-1.5 border-t border-gray-100 pt-2">
                    {cat.breakdown.map(item => <span key={item} className="text-[10px] font-semibold text-gray-600 bg-gray-50 border border-gray-100 rounded-lg px-2 py-1 text-center">{item}</span>)}
                  </div>
                )}
                <p className="text-xs text-gray-500 leading-relaxed border-t border-gray-100 pt-3">{cat.sentence}</p>
              </div>
            );
          })}
        </div>

        {/* Nobetci Eczane Note */}
        <div className="mt-4 bg-orange-50 border border-orange-200 rounded-2xl px-5 py-4 flex gap-3 items-start text-orange-950 shadow-sm">
          <div className="w-7 h-7 rounded-lg bg-slate-700 flex items-center justify-center shrink-0 mt-0.5">
            <Search size={13} className="text-slate-300" />
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">Nöbetçi Eczane — Google Değişikliği</p>
            <p className="text-sm text-slate-400 leading-relaxed">
              Google nöbetçi eczane sorgularında harita ve resmi kaynakları öne çıkarıyor; agregatör siteler de pay alıyor.
            </p>
          </div>
        </div>
      </section>

      {/* Kasım Özeti */}
      <section className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
        <h2 className="text-sm font-bold text-gray-700 uppercase tracking-wider mb-4 flex items-center gap-2">
          <BarChart2 size={14} className="text-gray-400" />
          Kasım Özeti · Yükselen / Düşen
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div>
            <p className="text-xs font-bold text-emerald-700 mb-2 flex items-center gap-1.5"><TrendingUp size={13} /> Yükselenler</p>
            <div className="flex flex-col gap-2">
              {NOV_UPS.map(item => <div key={item} className="flex items-start gap-2 rounded-lg border border-emerald-100 bg-emerald-50/40 px-3 py-2"><TrendingUp size={12} className="text-emerald-500 shrink-0 mt-0.5" /><span className="text-xs text-gray-700">{item}</span></div>)}
            </div>
          </div>
          <div>
            <p className="text-xs font-bold text-red-600 mb-2 flex items-center gap-1.5"><TrendingDown size={13} /> Düşenler</p>
            <div className="flex flex-col gap-2">
              {NOV_DOWNS.map(item => <div key={item} className="flex items-start gap-2 rounded-lg border border-red-100 bg-red-50/40 px-3 py-2"><TrendingDown size={12} className="text-red-500 shrink-0 mt-0.5" /><span className="text-xs text-gray-700">{item}</span></div>)}
            </div>
          </div>
        </div>

        <div className="mt-5 pt-4 border-t border-gray-100">
          <p className="text-xs font-bold text-gray-700 mb-3">5 — Aksiyonlar</p>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2"><span className="text-emerald-500 text-sm font-bold">✓</span><h4 className="text-xs font-bold text-gray-700">Yapılanlar</h4></div>
              <div className="rounded-xl border border-gray-100 bg-gray-50/40 px-4 py-3 flex flex-col gap-2">
                {DONE_ITEMS.map((item, index) => <div key={index} className="flex items-start gap-2.5"><span className="w-5 h-5 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center text-[9px] font-bold shrink-0 mt-0.5">✓</span><p className="text-[11px] text-gray-700 leading-relaxed">{item}</p></div>)}
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2"><span className="text-blue-500 text-sm font-bold">→</span><h4 className="text-xs font-bold text-gray-700">Aralık</h4></div>
              <div className="rounded-xl border border-gray-100 bg-gray-50/40 px-4 py-3 flex flex-col gap-2">
                {DEC_ITEMS.map((item, index) => <div key={index} className="flex items-start gap-2.5"><span className="w-5 h-5 rounded-lg bg-blue-600 text-white flex items-center justify-center text-[9px] font-bold shrink-0 mt-0.5">{index + 1}</span><p className="text-[11px] text-gray-700 leading-relaxed">{item}</p></div>)}
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="rounded-2xl bg-slate-100 border border-gray-200 px-5 py-4 flex items-start gap-3"><Info size={14} className="text-gray-500 shrink-0 mt-0.5" /><p className="text-[10px] text-gray-500 leading-relaxed">Kaynak: Google Search Console, 1–30 Kasım 2026 vs 1–31 Ekim 2026.</p></div>
    </div>
  );
}
