import { TrendingUp, TrendingDown, Minus, Search, FileText, BarChart2, Lightbulb, Info, X } from 'lucide-react';
import { useState } from 'react';

const SEO_KPI = [
  { label: 'Clicks', current: 7755, prev: 8352, format: (n: number) => n.toLocaleString('tr-TR'), color: 'blue', changeLabel: '−%7' },
  { label: 'Impressions', current: 657000, prev: 857000, format: (n: number) => n >= 1000000 ? (n / 1000000).toFixed(2) + 'M' : Math.round(n / 1000) + 'K', color: 'emerald', changeLabel: '−%23' },
  { label: 'CTR', current: 1.2, prev: 1.0, format: (n: number) => n.toFixed(1) + '%', color: 'amber', changeLabel: '+0.2 pp' },
  { label: 'Average Position', current: 11.5, prev: 10.8, format: (n: number) => n.toFixed(1), color: 'slate', lowerIsBetter: true, changeLabel: '+0.7 worse' },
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
  { month: 'Aralık 2026 (1–20)', clicks: 7755, impressions: 657000, ctr: 1.20, position: 11.5, note: 'Ay içi · düşüş yavaşladı' },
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
    clicks: '5.653', clicksDelta: '−%5', impr: '420K', imprDelta: '−%24', ctr: '1.30%', ctrDelta: '+0,2 pp', pos: '10.1', posDelta: '+0,5 worse',
    ekim: '11–30 Kas: Clicks 5.933 · Impr. 551K · CTR 1.10%',
    sentence: 'Kayıp Türkçe sayfalarda; Arapça sayfalar büyüyor.',
    breakdown: ['TR 1.298 → 842 (−%35)', 'AR 4.019 → 4.259 (+%6)', 'RU 477 → 474 (−%1)', 'EN 139 → 58 (−%58)'],
  },
  {
    name: 'Blog İçerikleri', icon: '📝', color: 'emerald',
    clicks: '555', clicksDelta: '+%1', impr: '199K', imprDelta: '−%19', ctr: '0.30%', ctrDelta: '+0,1 pp', pos: '14.3', posDelta: '+1,1 worse',
    ekim: '11–30 Kas: Clicks 550 · Impr. 247K · CTR 0.20%',
    sentence: 'Tıklama yatay, gösterim azaldı; Türkçe blog 486 → 511.',
  },
  {
    name: 'Check-up', icon: '🩺', color: 'amber',
    clicks: '85', clicksDelta: '−%17', impr: '3,6K', imprDelta: '−%1', ctr: '2.30%', ctrDelta: '−0,5 pp', pos: '10.2', posDelta: '+1,3 worse',
    ekim: '11–30 Kas: Clicks 102 · Impr. 3,6K · CTR 2.80%',
    sentence: 'Gösterim yatay; konum ilk sayfanın sonuna kaydı.',
  },
  {
    name: 'Evde Sağlık', icon: '🏠', color: 'teal',
    clicks: '91', clicksDelta: '−%11', impr: '7,2K', imprDelta: '+%2', ctr: '1.30%', ctrDelta: '−0,2 pp', pos: '13.3', posDelta: '+0,8 worse',
    ekim: '11–30 Kas: Clicks 102 · Impr. 7,0K · CTR 1.50%',
    sentence: "Organik yatay; Google Ads desteği Aralık'ta başladı, 'evde serum' Semrush'ta ilk 100 dışından 13. sıraya çıktı.",
  },
  {
    name: 'Online Doktor', icon: '🩺', color: 'blue',
    clicks: '1.348', clicksDelta: '−%14', impr: '105K', imprDelta: '−%12', ctr: '1.30%', ctrDelta: '0', pos: '10.4', posDelta: '+0,1 worse',
    ekim: '11–30 Kas: Clicks 1.561 · Impr. 120K · CTR 1.30%',
    sentence: "Trafiğin %94'ü doktor profil sayfalarından; doktor adıyla aramalar azaldı.",
  },
];

const DEC_UPS = [
  'AR Nöbetçi Eczane tıklama +%6 (4.019 → 4.259)',
  'AR Bursa 108 → 208 · Bağcılar 12 → 46 · Konya 93 → 118',
  'AR Kahramanmaraş 93 → 114 · RU Antalya 102 → 119',
  'Online çocuk sağlığı doktor profili 4 → 25',
  'CTR %1,0 → %1,2',
];

const DEC_DOWNS = [
  'TR Nöbetçi Eczane tıklama −%35 (1.298 → 842)',
  'Online Doktor tıklama −%14 (1.561 → 1.348)',
  '/tr ana sayfa 121 → 73 · marka "happ" sorguları 112 → 73',
  'AR hub (/duty-pharmacy/ar) 87 → 53 · AR Seyhan 145 → 108',
  'Check-Up Medical Park sayfası 63 → 43',
];

const DONE_GROUPS: { group: string; items: string[] }[] = [
  {
    group: 'İndeksleme ve sitemap',
    items: [
      'Evde sağlık il/ilçe sayfaları EN/RU/AR’de indekse açıldı; hreflang tr/en/ru/ar/x-default (21.12)',
      '/duty-pharmacy/ru ve /ar kök sayfaları ana sitemap’e eklendi; doktor ve editör sitemap’leri yalnızca açılan adresleri bildiriyor (04–10.12)',
      'Nöbetçi eczane ilçe sitemap’i sabitlendi; Eyüpsultan, Kahramankazan, Aksu eklendi (02.12)',
    ],
  },
  {
    group: '404 / 5xx ve yönlendirmeler (10 düzeltme)',
    items: [
      'Eczane detay sayfalarındaki 500 hatası giderildi (08.12)',
      'Biten kampanya, eski Check-Up, doktor, blog ve editör adresleri 404 yerine doğru sayfaya 301; zincir yönlendirmeler kaldırıldı (02–18.12)',
    ],
  },
  {
    group: 'Başlık ve sayfa yapısı',
    items: [
      'Tek H1 (ana sayfa 4 dil, doktor detay); nöbetçi eczanede tekrarlayan H2 kaldırıldı (07–10.12)',
      'Evde sağlık ve Bizden Haberler title’larına marka eki; Online Doktor’da “24 branş” yerine gerçek sayı (28) (02–15.12)',
    ],
  },
  {
    group: 'Yerel içerik ve dil kalitesi',
    items: [
      'AR/RU nöbetçi eczanede il/ilçe adları yerel alfabede, 81 il + 62 ilçe (09.12) — canlıda; AR tık 11–30 Kas → 1–20 Ara +%6',
      'İstanbul hub + 12 ilçeye özel giriş metni, mahalle bilgisi ve SSS, 4 dilde (10.12)',
      'Evde sağlık il/ilçe sayfaları yeni tasarım; eczane sayfalarında şablon metin kısaltıldı, SSS 9 → 2–3 soru (03–11.12)',
    ],
  },
  {
    group: 'İç linkleme',
    items: [
      'Mega menü başlıkları ana hizmet sayfalarına link; nöbetçi eczane il/ilçe sayfalarına evde sağlık yönlendirme kutusu (02–11.12)',
    ],
  },
  {
    group: 'Görsel ve performans',
    items: [
      'Blog/haber görselleri sabit 16:9 (CLS 0); yazar avatarı ~29 KB → ~3 KB (01–18.12)',
    ],
  },
  {
    group: 'Ücretli destek',
    items: [
      'Google Ads: İstanbul + Ankara nöbetçi eczane kampanyaları (1–20 Ara 64,0K tık)',
      'Evde Sağlık İstanbul kampanyası başladı (1–20 Ara 201 tık, ₺3.202, 4 dönüşüm; evde uyku testi 22 tık, 1 dönüşüm)',
    ],
  },
];

const DEC_ITEMS: { text: string; tag: 'Teknik' | 'İçerik' | 'Teknik + İçerik' }[] = [
  { text: 'Nöbetçi eczane hub’ı konum izni olmadan dolu liste göstersin; İstanbul il sayfası ilçe gezginine dönsün', tag: 'Teknik' },
  { text: 'Cloudflare önbelleği temizlensin: /en, /ru, /ar evde sağlık sayfalarında eski noindex HTML', tag: 'Teknik' },
  { text: 'Evde sağlık sitemap’i Search Console’a yeniden gönderilsin; ana sitemap /home/updatesitemap ile yeniden üretilsin', tag: 'Teknik' },
  { text: 'Evde sağlık kataloğunda RU/AR hizmet kategorileri eksik (Beylikdüzü: tr/en 149, ar 15, ru 5)', tag: 'Teknik' },
  { text: 'Doktor profil sayfaları: Physician şeması, güncelleme tarihi, hastane adlı title; /online-doktor ana sayfasına branş listesi ve içerik', tag: 'Teknik + İçerik' },
  { text: 'Evde sağlık ilçe metinleri ve AR/RU çoğul kalıpları kontrol edilsin; 1 Ocak için “bugün eczaneler açık mı” içeriği', tag: 'İçerik' },
  { text: 'Deploy sonrası etki Search Console’da ölçülsün (404/5xx, EN/RU/AR evde sağlık indekslenme)', tag: 'Teknik' },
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
        <span className={`text-sm px-3 py-1 rounded-full font-semibold ${colorMap[kpi.color]}`}>Aralık (1–20)</span>
      </div>
      <div className="text-2xl font-bold text-gray-900 tabular-nums">{kpi.format(kpi.current)}</div>
      <div className="flex items-center justify-between">
        <span className="text-xs text-gray-400">11–30 Kas: <span className="text-gray-600 font-medium">{kpi.format(kpi.prev)}</span></span>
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
        <h1 className="text-2xl font-bold text-gray-900 tracking-tight">SEO 12 Aylık Performans Analizi</h1>
        <p className="text-sm text-gray-400">Ekim 2025 — Aralık 2026 · Google Search Console verileri</p>
      </div>

      {/* KPI Section */}
      <section>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {SEO_KPI.map(kpi => <KPICard key={kpi.label} kpi={kpi} />)}
        </div>
        <div className="mt-3 flex flex-col gap-2">
          <div className="bg-blue-50 border border-blue-100 rounded-xl px-4 py-3">
            <p className="text-xs text-blue-700 leading-relaxed">
              <span className="font-semibold">Not:</span> Karşılaştırma son 20 gün (1–20 Ara) ile önceki 20 gün (11–30 Kas) arasında. Veri 20 Aralık'a kadar; tam ay güncellemesi Ocak başında.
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
                <p className="text-xs text-gray-400">Ekim 2025 — Aralık 2026 performans özeti</p>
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
                    const isAralik = row.month === 'Aralık 2026 (1–20)';
                    const isKasim = row.month === 'Kasım 2026';
                    const isMart = row.month === 'Mart';
                    const isOcak = row.month === 'Ocak';
                    const isSubat = row.month === 'Şubat';
                    const isAgustos = row.month === 'Ağustos';
                    return (
                      <tr key={i} className={`border-t border-gray-100 ${isAralik ? 'bg-blue-50/60' : isKasim ? 'bg-blue-50/30' : isAgustos ? 'bg-blue-50/40' : isMart ? 'bg-emerald-50/40' : isOcak ? 'bg-blue-50/40' : isSubat ? 'bg-amber-50/40' : 'hover:bg-gray-50/60'} transition-colors`}>
                        <td className="px-3 py-2.5 font-semibold text-gray-700">
                          <div className="flex items-center gap-1.5">
                            {row.month}
                            {isAralik && <span className="text-[9px] bg-blue-100 text-blue-700 font-bold px-1.5 py-0.5 rounded-full">SON AY</span>}
                            {isMart && !isAgustos && <span className="text-[9px] bg-emerald-100 text-emerald-700 font-bold px-1.5 py-0.5 rounded-full">EN YÜKSEK IMP.</span>}
                            {isOcak && <span className="text-[9px] bg-blue-100 text-blue-600 font-bold px-1.5 py-0.5 rounded-full">EN YÜKSEK CLICK</span>}
                            {isSubat && <span className="text-[9px] bg-amber-100 text-amber-600 font-bold px-1.5 py-0.5 rounded-full">GEÇİCİ DÜŞÜŞ</span>}
                          </div>
                        </td>
                        <td className={`px-3 py-2.5 text-right tabular-nums font-semibold ${isAralik ? 'text-blue-700' : isKasim ? 'text-blue-600' : isAgustos ? 'text-blue-600' : isOcak ? 'text-blue-600' : 'text-gray-700'}`}>{row.clicks.toLocaleString('tr-TR')}</td>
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
            <p className="text-[11px] text-gray-400 leading-relaxed mt-3">Yıllık: 1–20 Aralık 2025 29.500 → 1–20 Aralık 2026 7.755 tıklama (−%74).</p>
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
                'Son 20 günde tıklama −%7, gösterim −%23; CTR %1,0 → %1,2; ortalama konum 10,8 → 11,5.',
                'Kaybın %76\'sı TR Nöbetçi Eczane\'den (1.298 → 842, −456 tık); "nöbetçi eczane" ana kelimesi ilk 100 dışında.',
                'AR Nöbetçi Eczane büyüyor: 4.019 → 4.259 (+%6); Bursa 108 → 208, Bağcılar 12 → 46. Arapça şehir adları 9 Aralık\'ta canlıya alındı.',
                'Online Doktor −%14 (1.561 → 1.348); kaybın tamamına yakını doktor profil sayfalarından (doktor adıyla yapılan aramalar).',
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-xs text-gray-600">
                  <span className="w-4 h-4 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5 font-bold text-[9px]">{i + 1}</span>
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-4 bg-amber-50 rounded-xl p-3 border border-amber-100">
              <p className="text-xs font-semibold text-amber-700 mb-1">Aralık 2026 · Yönetim değerlendirmesi</p>
              <p className="text-xs text-amber-700 leading-relaxed">Düşüş son 20 günde −%7'ye yavaşladı. Kayıp TR nöbetçi eczanede yoğunlaşıyor; Google Ads ile İstanbul ve Ankara'da nöbetçi eczane trafiği reklamla destekleniyor (1–20 Kas → 1–20 Ara: 21,2K → 64,0K reklam tıklaması). AR tarafı yerel dil düzeltmeleriyle büyüyor.</p>
            </div>
            <div className="mt-2 bg-slate-800 rounded-xl p-3 border border-slate-700">
              <p className="text-[10px] font-semibold text-slate-300 uppercase tracking-wider mb-1">YÖNETİM ÖZETİ</p>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                Organik trafik son 20 günde −%7. TR nöbetçi eczane kaybı sürerken AR +%6 büyüdü. Ocak önceliği: master'daki 37 SEO geliştirmesinin canlıya çıkışı, nöbetçi eczane hub'ının dolu listesi ve doktor profil sayfalarının güçlendirilmesi.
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
              if (delta.includes('worse')) return 'text-red-500';
              if (delta.startsWith('iyileşti')) return 'text-emerald-500';
              const d = delta.replace(/−/g, '-');
              if (d.startsWith('+') && d !== '+0' && delta !== '0') return 'text-emerald-500';
              if (d.startsWith('-')) return 'text-red-500';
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
                    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${c.bg} ${c.text}`}>Aralık (1–20)</span>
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
                    <span className={`text-[10px] font-semibold ${deltaColor(cat.posDelta)}`}>{cat.posDelta}</span>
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
              Takip edilen 26 nöbetçi eczane kelimesinin 25'inde Google AI Overview gösteriyor. Genel 'nöbetçi eczane' kelimesinde ilk 100 dışındayız; il kelimelerinde toparlanma var.
            </p>
          </div>
        </div>
      </section>

      {/* Kasım Özeti */}
      <section className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
        <h2 className="text-sm font-bold text-gray-700 uppercase tracking-wider mb-4 flex items-center gap-2">
          <BarChart2 size={14} className="text-gray-400" />
          Aralık Özeti · Yükselen / Düşen · 11–30 Kas → 1–20 Ara
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div>
            <p className="text-xs font-bold text-emerald-700 mb-2 flex items-center gap-1.5"><TrendingUp size={13} /> Yükselenler</p>
            <div className="flex flex-col gap-2">
              {DEC_UPS.map(item => <div key={item} className="flex items-start gap-2 rounded-lg border border-emerald-100 bg-emerald-50/40 px-3 py-2"><TrendingUp size={12} className="text-emerald-500 shrink-0 mt-0.5" /><span className="text-xs text-gray-700">{item}</span></div>)}
            </div>
          </div>
          <div>
            <p className="text-xs font-bold text-red-600 mb-2 flex items-center gap-1.5"><TrendingDown size={13} /> Düşenler</p>
            <div className="flex flex-col gap-2">
              {DEC_DOWNS.map(item => <div key={item} className="flex items-start gap-2 rounded-lg border border-red-100 bg-red-50/40 px-3 py-2"><TrendingDown size={12} className="text-red-500 shrink-0 mt-0.5" /><span className="text-xs text-gray-700">{item}</span></div>)}
            </div>
          </div>
        </div>

        <div className="mt-5 pt-4 border-t border-gray-100">
          <p className="text-xs font-bold text-gray-700">5 — Aksiyonlar</p>
          <p className="text-[10px] text-gray-400 mt-1 mb-3">1–21 Aralık 2026 · 37 SEO geliştirmesi · Kaynak: HAPP_NEW deposu master dalı commit kayıtları · Canlıya çıkış deploy takvimine bağlı</p>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2"><span className="text-emerald-500 text-sm font-bold">✓</span><h4 className="text-xs font-bold text-gray-700">Yapılanlar</h4></div>
              <div className="rounded-xl border border-gray-100 bg-gray-50/40 px-4 py-3 flex flex-col gap-2">
                {DONE_GROUPS.map(({ group, items }, gIndex) => (
                  <div key={gIndex} className={gIndex > 0 ? 'pt-1.5' : ''}>
                    <p className="text-[11px] font-bold text-gray-800 mb-1">{group}</p>
                    <div className="flex flex-col gap-1">
                      {items.map((item, index) => <div key={index} className="flex items-start gap-2.5"><span className="w-5 h-5 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center text-[9px] font-bold shrink-0 mt-0.5">✓</span><p className="text-[11px] text-gray-700 leading-relaxed">{item}</p></div>)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2"><span className="text-blue-500 text-sm font-bold">→</span><h4 className="text-xs font-bold text-gray-700">Ocak</h4></div>
              <div className="rounded-xl border border-gray-100 bg-gray-50/40 px-4 py-3 flex flex-col gap-2">
                {DEC_ITEMS.map((item, index) => <div key={index} className="flex items-start gap-2.5"><span className="w-5 h-5 rounded-lg bg-blue-600 text-white flex items-center justify-center text-[9px] font-bold shrink-0 mt-0.5">{index + 1}</span><p className="text-[11px] text-gray-700 leading-relaxed flex-1">{item.text}</p><span className="text-[9px] font-semibold text-gray-400 bg-gray-100 rounded-full px-2 py-0.5 shrink-0 mt-0.5">{item.tag}</span></div>)}
              </div>
            </div>
          </div>
          <p className="text-[10px] text-gray-400 mt-3">Liste commit kayıtlarından derlenmiştir; trafik etkisi deploy sonrasında Search Console verisiyle ölçülecek.</p>
        </div>
      </section>

      <div className="rounded-2xl bg-slate-100 border border-gray-200 px-5 py-4 flex items-start gap-3"><Info size={14} className="text-gray-500 shrink-0 mt-0.5" /><p className="text-[10px] text-gray-500 leading-relaxed">Kaynak: Google Search Console, 1–20 Aralık 2026 vs 11–30 Kasım 2026 · Semrush TR, 20 Kas → 20 Ara · Google Ads, 1–20 Aralık.</p></div>
    </div>
  );
}
