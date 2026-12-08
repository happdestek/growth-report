import type { ReactNode } from 'react';
import { AlertTriangle, ArrowRight, BarChart2, CheckCircle2, ClipboardList, Clock, Info, Layers, Search, Sparkles, Target, TrendingDown, TrendingUp } from 'lucide-react';

const SUMMARY = [
  { label: 'EKİM 2026', value: '61,1K', note: 'Generative AI Impressions', accent: 'gray' },
  { label: 'KASIM 2026', value: '72,3K', note: 'Generative AI Impressions', accent: 'emerald', badge: 'EN SON' },
];

const KPI_ROW = [
  { label: 'AI Tıklama', value: '2,14K', prev: 'Ekim 2,84K', delta: '-%24,6', tone: 'red' },
  { label: 'AI CTR', value: '%3,0', prev: 'Ekim %4,6', delta: '-1,6 puan', tone: 'red' },
  { label: 'AI Tık Payı (toplam organik tık içinde)', value: '%15,2', prev: 'Ekim %14,0', delta: '+1,2 puan', tone: 'green' },
  { label: 'Web Ort. Konum', value: '10,5', prev: 'Ekim 10,0', delta: '+0,5', tone: 'red' },
];

const BANDS = [
  { label: 'Ekim → Kasım · AI gösterim (ham)', detail: '61,1K → 72,3K · +11,2K', value: '+%18,3', tone: 'green' },
  { label: 'Ekim → Kasım · 11 Kasım anomalisi hariç', detail: '60,9K → 58,4K · -2,5K', value: '-%4,1', tone: 'amber' },
  { label: 'Ekim → Kasım · AI tıklama', detail: '2,84K → 2,14K · -700', value: '-%24,6', tone: 'red' },
];

const WEEKLY_CLICKS = [
  ['1–7 Kas', 563],
  ['8–14 Kas', 554],
  ['15–21 Kas', 486],
  ['22–28 Kas', 391],
  ['29–30 Kas (2 gün)', 145],
] as const;

const WEEKLY_IMPRESSIONS = [
  { label: '1–7 Kas', value: 13357 },
  { label: '8–14 Kas', value: 27635, highlight: true, note: 'anomali hariç 13.876' },
  { label: '15–21 Kas', value: 14199 },
  { label: '22–28 Kas', value: 13025 },
  { label: '29–30 Kas (2 gün)', value: 4074 },
];

const CATEGORY_TABLE: { group: string; click: string; dClick: string; imp: string; dImp: string; ctr: string; pos: string }[] = [
  { group: 'AR Nöbetçi Eczane', click: '1.780 → 1.270', dClick: '-%29', imp: '13,2K → 11,0K', dImp: '-%17', ctr: '%13,5 → %11,6', pos: '6,1 → 6,0' },
  { group: '/tr Blog', click: '187 → 216', dClick: '+%16', imp: '16,6K → 26,0K', dImp: '+%57', ctr: '%1,1 → %0,8', pos: '12,9 → 12,8' },
  { group: 'RU Nöbetçi Eczane', click: '236 → 185', dClick: '-%22', imp: '3,1K → 2,2K', dImp: '-%29', ctr: '%7,5 → %8,3', pos: '6,3 → 6,1' },
  { group: 'Online Doktor', click: '145 → 168', dClick: '+%16', imp: '4,7K → 6,0K', dImp: '+%27', ctr: '%3,1 → %2,8', pos: '9,8 → 10,0' },
  { group: 'TR Nöbetçi Eczane', click: '306 → 128', dClick: '-%58', imp: '13,7K → 7,3K', dImp: '-%47', ctr: '%2,2 → %1,8', pos: '9,6 → 9,8' },
  { group: 'EN Duty Pharmacy', click: '82 → 65', dClick: '-%21', imp: '5,2K → 2,3K', dImp: '-%56', ctr: '%1,6 → %2,8', pos: '—' },
  { group: 'Check-Up', click: '44 → 45', dClick: '+%2', imp: '1,7K → 2,5K', dImp: '+%47', ctr: '%2,6 → %1,8', pos: '11,8 → 12,6' },
  { group: 'Evde Sağlık', click: '24 → 24', dClick: '0', imp: '1.060 → 932', dImp: '-%12', ctr: '%2,3 → %2,6', pos: '11,8 → 13,5' },
  { group: 'Ana sayfalar', click: '13 → 12', dClick: '-%8', imp: '1,41K → 1,02K', dImp: '-%28', ctr: '%0,9 → %1,2', pos: '4,2 → 5,6' },
  { group: '/hakkimizda', click: '5 → 6', dClick: '+1', imp: '154 → 153', dImp: '0', ctr: '%3,2 → %3,9', pos: '3,5 → 4,0' },
  { group: 'Psikolojik testler', click: '0', dClick: '—', imp: '0', dImp: '—', ctr: '—', pos: '—' },
];

const CONTENT_GROWTH = [
  ['Göz rengi değiştirme ameliyatı mümkün mü', '122 → 1.535', '+1.413'],
  ['Açılmış ilaçların kullanım süreleri', '1.323 → 2.035', '23 tık'],
  ['B12, D vitamini ve demir ilişkisi', '598 → 1.172', '+%96'],
  ['Akciğer tutulması nasıl geçer', '745 → 1.245', '17 tık'],
  ['Nikotin zehirlenmesi', '1.126 → 1.574', '14 tık'],
  ['Regl döneminde check-up', '263 → 588', '+%124'],
  ['Sempatik ne demek', '0 → 626', 'YENİ'],
];

const CONTENT_DECLINE = [
  ['/duty-pharmacy/ar (AR hub)', '1.848 → 1.607', 'tık 103 → 72'],
  ['/duty-pharmacy/ar/bursa', '578 → 301', 'tık 80 → 29'],
  ['/duty-pharmacy/ar/istanbul', '796 → 550', 'tık 77 → 47'],
  ['/duty-pharmacy/ru/antalya', '650 → 306', '-%53'],
  ['/duty-pharmacy/en/istanbul', '464 → 184', '-%60'],
  ['Renkli reçete sistemi', '908 → 622', '-%31'],
];

const STATUS_ITEMS = [
  ['GEO Hazırlık Skoru', '63 / 100', 'Önceki: 63 / 100 · Aralık’ta yeniden hesaplanacak.', 'blue'],
  ['Tamamlanan Ana Alan', '/hakkimizda + Organization şeması', '4 dilde canlı (6 Kas); Organization + MedicalOrganization tüm şablonlarda; llms.txt Kasım sürümü.', 'emerald'],
  ['Genel Durum', 'Rollout kısmen başladı', 'Hizmet sayfalarında tarih altyapısı ve ana sayfada /hakkimizda gövde linki eksik. Organization şeması ve tarih altyapısı (blog/nöbetçi eczane) canlı — kalem listesi Aralık’ta yeniden sayılacak.', 'amber'],
];

const BLOCKERS: { title: string; badge: string; tone: 'green' | 'amber' | 'red'; text: string }[] = [
  { title: 'Search Console Generative AI ayarı', badge: 'Dahil', tone: 'green', text: 'AI raporu veri üretiyor; robots.txt’te AI kısıtı yok.' },
  { title: 'Kanonik marka / tüzel kişi', badge: 'Uygulandı', tone: 'green', text: 'Şemada yayında: Happ Health · Happ Teknoloji ve Sağlık A.Ş. · parentOrganization MLPCare.' },
  { title: 'YouTube OAuth', badge: 'Yetki bekliyor', tone: 'amber', text: 'Video içeriklerin GEO içerik planına alınabilmesi için kanal API yetkisi gerekiyor.' },
  { title: 'Bilgi doğrulaması', badge: 'Operasyon teyidi bekliyor', tone: 'amber', text: 'Canlıda kullanılan bazı kurumsal ve operasyonel bilgilerin kaynakları doğrulanmalı.' },
  { title: 'AR nöbetçi eczane AI tık kaybı', badge: 'Öncelik', tone: 'red', text: 'AI tıkının %59’u bu sayfalardan; Kasım’da -510 tık (-%29).' },
  { title: 'Psikolojik testler AI’da görünmüyor', badge: 'İzleme', tone: 'amber', text: 'SEO uyumlu hale getirildi ama Kasım’da 0 AI gösterimi; llms.txt’te de yer almıyor.' },
];

const BLOCKER_BADGE = {
  green: 'bg-emerald-50 text-emerald-700 border-emerald-100',
  amber: 'bg-amber-50 text-amber-700 border-amber-100',
  red: 'bg-red-50 text-red-600 border-red-100',
};

const COMPLETED_ACTIONS = [
  ['/hakkimizda GEO uygulaması — TR/EN/RU/AR, AboutPage + FAQ (8) + Breadcrumb, 6 Kas canlı', 'Doğrulandı'],
  ['Organization + MedicalOrganization şeması tüm şablonlara taşındı (legalName, MLPCare bağı, 7 alternateName, 5 sameAs)', 'Tamamlandı'],
  ['Kanonik marka / tüzel kişi kararı — şemada yayında', 'Uygulandı'],
  ['Tarih altyapısı (datePublished/dateModified + görünür tarih) — blog ve nöbetçi eczane sayfalarında canlı', 'Tamamlandı'],
  ['Psikolojik test sayfaları soru-cevap + metinle SEO uyumlu hale getirildi (canlı: MedicalWebPage + FAQPage 6 soru + Breadcrumb + ItemList)', 'Yapıldı'],
  ['Evde Sağlık il/ilçe sayfaları açıldı; SEO uyumu gözden geçiriliyor', 'Gözden geçiriliyor'],
  ['llms.txt Kasım sürümüne güncellendi (şirket kimliği, MERSİS, 4 dil, hizmet özeti)', 'Güncellendi'],
  ['AI agent ile 4 dilde 136 içerik üretildi', 'Tamamlandı'],
  ['Search Console Generative AI raporu ve haftalık Semrush + GSC kelime takibi düzeni kuruldu', 'Aktif'],
  ['11 Kasım anomalisi için Google’a geri bildirim gönderildi', 'Gönderildi'],
];

const NEXT_ACTIONS = [
  'AR nöbetçi eczane AI tıklamasını koru: AR hub ve büyük şehir sayfalarında liste üstüne tarih + kaynak satırı ve kısa tanım cümlesi',
  'Hizmet sayfalarına (Check-Up, Evde Sağlık, Online Doktor) datePublished/dateModified + görünür güncelleme tarihi',
  'Ana sayfaya /hakkimizda gövde linki + "Medical Park ve Liv Hospital grubunun dijital sağlık platformu" tanım cümlesi',
  'Blog → hizmet köprüsü: AI’da yükselen yazılara (açılmış ilaçlar, B12, nikotin, regl check-up) ilgili hizmete bağlamsal link + tanım ve FAQ bloğu',
  'Psikolojik testleri llms.txt’e ekle; hub title ve test URL düzeltmeleri',
  'GEO hazırlık skorunu ve teknik kalem listesini yeniden hesapla',
  'Haftalık AI tıklama takibini kategori bazında (AR nöbetçi eczane, blog, hizmetler) haftalık rapora ekle',
];

const COLORS = {
  blue: 'border-blue-100 bg-blue-50 text-blue-700',
  emerald: 'border-emerald-100 bg-emerald-50 text-emerald-700',
  amber: 'border-amber-100 bg-amber-50 text-amber-700',
};

function SectionHeader({ icon, title, subtitle }: { icon: ReactNode; title: string; subtitle: string }) {
  return <div className="flex items-center gap-2.5 mb-4"><div className="w-8 h-8 bg-slate-100 rounded-xl flex items-center justify-center text-slate-600">{icon}</div><div><h3 className="text-sm font-bold text-gray-900 tracking-tight">{title}</h3><p className="text-xs text-gray-400">{subtitle}</p></div></div>;
}

function Table({ headers, rows }: { headers: string[]; rows: string[][] }) {
  return <div className="overflow-x-auto rounded-xl border border-gray-100"><table className="w-full text-xs border-collapse"><thead><tr className="bg-gray-50">{headers.map(header => <th key={header} className="text-left px-3 py-2.5 font-semibold text-gray-500 uppercase tracking-wider whitespace-nowrap">{header}</th>)}</tr></thead><tbody>{rows.map((row, rowIndex) => <tr key={`${row[0]}-${rowIndex}`} className="border-t border-gray-100 hover:bg-gray-50/60 transition-colors">{row.map((cell, cellIndex) => <td key={`${row[0]}-${cellIndex}`} className={`px-3 py-2.5 ${cellIndex === 0 ? 'font-semibold text-gray-700' : 'text-gray-600'} ${cellIndex > 0 ? 'text-right tabular-nums' : ''}`}>{cell}</td>)}</tr>)}</tbody></table></div>;
}

function StatusCard({ label, value, note, color }: { label: string; value: string; note: string; color: string }) {
  return <div className={`rounded-xl border p-4 flex flex-col gap-2 ${COLORS[color as keyof typeof COLORS]}`}><p className="text-[10px] font-semibold uppercase tracking-wider opacity-75">{label}</p><p className="text-xl font-bold leading-snug">{value}</p><p className="text-xs leading-relaxed opacity-80">{note}</p></div>;
}

function deltaTone(delta: string) {
  if (delta.startsWith('+')) return 'text-emerald-600';
  if (delta.startsWith('-')) return 'text-red-500';
  return 'text-gray-400';
}

function Band({ band }: { band: typeof BANDS[0] }) {
  const tone = band.tone === 'green'
    ? 'bg-gradient-to-r from-emerald-500 to-teal-500'
    : band.tone === 'amber'
      ? 'bg-gradient-to-r from-amber-500 to-orange-500'
      : 'bg-gradient-to-r from-red-500 to-rose-500';
  return (
    <div className={`rounded-xl ${tone} px-5 py-3.5 flex items-center justify-between gap-4`}>
      <div className="flex items-center gap-2.5">{band.tone === 'green' ? <TrendingUp size={16} className="text-white" /> : <TrendingDown size={16} className="text-white" />}<div><p className="text-[11px] font-semibold text-white/85 uppercase tracking-wider">{band.label}</p><p className="text-xs text-white/70">{band.detail}</p></div></div>
      <p className="text-xl font-bold text-white whitespace-nowrap">{band.value}</p>
    </div>
  );
}

export default function GEODashboard() {
  const maxWeeklyClicks = Math.max(...WEEKLY_CLICKS.map(([, v]) => v));
  const maxWeeklyImpressions = Math.max(...WEEKLY_IMPRESSIONS.map(w => w.value));

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-1"><h2 className="text-xl font-bold text-gray-900 tracking-tight">GEO & AI Visibility</h2><p className="text-sm text-gray-400">Proje durum raporu · Kasım 2026 (1–30 Kasım vs 1–31 Ekim)</p></div>

      <section className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
        <SectionHeader icon={<Target size={16} />} title="Ölçüm · Ekim vs Kasım 2026" subtitle="Generative AI görünürlüğü · Search Console AI raporu" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">{SUMMARY.map((item, index) => <div key={item.label} className={`rounded-2xl border-2 p-5 ${index === 1 ? 'border-emerald-200 bg-emerald-50' : 'border-gray-200 bg-gray-50'}`}><div className="flex items-center gap-2"><p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">{item.label}</p>{item.badge && <span className="text-[9px] font-bold bg-emerald-100 text-emerald-700 px-1.5 py-0.5 rounded-full">{item.badge}</span>}</div><p className="text-[10px] text-gray-400 mt-1">{item.note}</p><p className={`text-3xl font-bold tracking-tight mt-3 ${index === 1 ? 'text-emerald-700' : 'text-gray-700'}`}>{item.value}</p></div>)}</div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">{KPI_ROW.map(kpi => <div key={kpi.label} className="rounded-xl border border-gray-100 bg-gray-50 p-3.5 flex flex-col gap-1.5"><p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider leading-snug">{kpi.label}</p><p className="text-lg font-bold text-gray-800 tabular-nums">{kpi.value}</p><div className="flex items-center gap-1.5 flex-wrap"><span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded-md ${kpi.tone === 'green' ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-500'}`}>{kpi.delta}</span><span className="text-[10px] text-gray-400">{kpi.prev}</span></div></div>)}</div>
        <div className="flex flex-col gap-2.5 mb-4">{BANDS.map(band => <Band key={band.label} band={band} />)}</div>
        <div className="rounded-xl bg-slate-800 px-4 py-3"><p className="text-xs text-slate-200 leading-relaxed">AI görünürlüğü web aramadan daha dayanıklı: web gösterimi -%46 düşerken AI gösterimi (anomali hariç) yalnızca -%4 geriledi ve AI’ın toplam organik tıklamadaki payı %14,0’ten %15,2’ye çıktı. Tıklama kaybının büyük kısmı Arapça nöbetçi eczane sayfalarından (-510 tık). /hakkimizda değişiklikleri 6 Kasım’da canlıya alındı; etkisi Aralık’ta ölçülecek.</p></div>
      </section>

      <section className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
        <SectionHeader icon={<BarChart2 size={16} />} title="Haftalık Trend" subtitle="Kasım 2026 · haftalık AI tıklama ve gösterim" />
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
          <div>
            <p className="text-xs font-bold text-gray-700 mb-3">AI Tıklama</p>
            <div className="flex flex-col gap-3">
              {WEEKLY_CLICKS.map(([label, value]) => <div key={label} className="flex items-center gap-3"><span className="text-[11px] font-semibold w-32 shrink-0 text-gray-500">{label}</span><div className="flex-1 h-7 bg-gray-50 rounded-lg overflow-hidden"><div className="h-full rounded-lg bg-blue-500 flex items-center justify-end pr-2" style={{ width: `${Math.max((value / maxWeeklyClicks) * 100, 12)}%` }}><span className="text-[10px] font-bold text-white">{value.toLocaleString('tr-TR')}</span></div></div></div>)}
            </div>
          </div>
          <div>
            <p className="text-xs font-bold text-gray-700 mb-3">AI Gösterim</p>
            <div className="flex flex-col gap-3">
              {WEEKLY_IMPRESSIONS.map(week => <div key={week.label} className="flex items-center gap-3"><span className="text-[11px] font-semibold w-32 shrink-0 text-gray-500">{week.label}</span><div className="flex-1 h-7 bg-gray-50 rounded-lg overflow-hidden"><div className={`h-full rounded-lg flex items-center justify-end pr-2 ${week.highlight ? 'bg-red-500' : 'bg-blue-500'}`} style={{ width: `${Math.max((week.value / maxWeeklyImpressions) * 100, 12)}%` }}><span className="text-[10px] font-bold text-white">{week.value.toLocaleString('tr-TR')}</span></div></div>{week.highlight && <span className="text-[9px] font-semibold text-red-500 bg-red-50 border border-red-100 px-1.5 py-0.5 rounded-full whitespace-nowrap">{week.note}</span>}</div>)}
            </div>
          </div>
        </div>
        <div className="mt-4 rounded-xl bg-blue-50 border border-blue-100 px-4 py-3"><p className="text-xs text-blue-700 leading-relaxed">Gösterim haftalık 13–14K bandında sabit; tıklama her hafta düşüyor (563 → 391, -%31). Hafta sonu zirveleri sürüyor: AI tıklamalarının çoğu hafta sonu nöbetçi eczane aramalarından.</p></div>
        <p className="text-[10px] text-gray-400 leading-relaxed mt-3">11 Kasım: tek günlük anomali (15.714 gösterim). Kaynak /en/blog/yesil-receteli-ilaclar-nedir; sağlıkla ilgisiz, yetişkin içerikli bir spam sorgu. Sayfa temiz, ilgili backlink yok, 12 Kasım’da normale döndü. Google’a geri bildirim gönderildi. KPI’dan hariç tutuldu.</p>
      </section>

      <section className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5"><SectionHeader icon={<Layers size={16} />} title="Kategori Bazında AI Görünürlüğü" subtitle="Generative AI tık · gösterim · CTR · web konumu · 1–31 Ekim → 1–30 Kasım" />
        <div className="overflow-x-auto rounded-xl border border-gray-100"><table className="w-full text-xs border-collapse"><thead><tr className="bg-gray-50">{['Sayfa grubu', 'AI Tık', 'Δ', 'AI Gösterim', 'Δ', 'AI CTR', 'Web Konum'].map(h => <th key={h} className="text-left px-3 py-2.5 font-semibold text-gray-500 uppercase tracking-wider whitespace-nowrap">{h}</th>)}</tr></thead><tbody>{CATEGORY_TABLE.map(row => <tr key={row.group} className="border-t border-gray-100 hover:bg-gray-50/60 transition-colors"><td className="px-3 py-2.5 font-semibold text-gray-700 whitespace-nowrap">{row.group}</td><td className="px-3 py-2.5 text-right tabular-nums text-gray-600 whitespace-nowrap">{row.click}</td><td className={`px-3 py-2.5 text-right tabular-nums font-semibold whitespace-nowrap ${deltaTone(row.dClick)}`}>{row.dClick}</td><td className="px-3 py-2.5 text-right tabular-nums text-gray-600 whitespace-nowrap">{row.imp}</td><td className={`px-3 py-2.5 text-right tabular-nums font-semibold whitespace-nowrap ${deltaTone(row.dImp)}`}>{row.dImp}</td><td className="px-3 py-2.5 text-right tabular-nums text-gray-600 whitespace-nowrap">{row.ctr}</td><td className="px-3 py-2.5 text-right tabular-nums text-gray-600 whitespace-nowrap">{row.pos}</td></tr>)}</tbody></table></div>
        <div className="mt-4 flex flex-col gap-2">
          <div className="rounded-xl bg-emerald-50 border border-emerald-100 px-4 py-3"><p className="text-xs text-emerald-700 leading-relaxed">Stratejik hizmetler AI’da büyüyor: Türkçe blog +%57, Check-Up +%47, Online Doktor +%27 gösterim.</p></div>
          <div className="rounded-xl bg-red-50 border border-red-100 px-4 py-3"><p className="text-xs text-red-600 leading-relaxed">AI tıklamasının %59’u hâlâ AR nöbetçi eczaneden geliyor (1.270 / 2.140) ve en büyük kayıp da orada. Psikolojik test sayfaları Kasım’da AI’da hiç görünmedi.</p></div>
        </div>
      </section>

      <section className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
        <SectionHeader icon={<TrendingUp size={16} />} title="Yüksek Büyüme Gösteren İçerikler" subtitle="Generative AI gösterimi · 1–31 Ekim → 1–30 Kasım" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5"><div><p className="text-xs font-bold text-emerald-700 mb-2">Yükselenler</p><div className="flex flex-col gap-2">{CONTENT_GROWTH.map(row => <div key={row[0]} className="flex items-center justify-between gap-3 rounded-lg border border-emerald-100 bg-emerald-50/40 px-3 py-2"><span className="text-xs text-gray-700">{row[0]}</span><span className="text-[11px] font-semibold text-emerald-700 whitespace-nowrap">{row[1]} · {row[2]}</span></div>)}</div></div><div><p className="text-xs font-bold text-red-600 mb-2">Gerileyenler</p><div className="flex flex-col gap-2">{CONTENT_DECLINE.map(row => <div key={row[0]} className="flex items-center justify-between gap-3 rounded-lg border border-red-100 bg-red-50/40 px-3 py-2"><span className="text-xs text-gray-700">{row[0]}</span><span className="text-[11px] font-semibold text-red-600 whitespace-nowrap">{row[1]} · {row[2]}</span></div>)}</div></div></div>
        <p className="text-[11px] text-gray-500 leading-relaxed mt-4">AI görünürlüğü sağlık-bilgi blog yazılarında büyüyor; kayıp ağırlıklı olarak AR nöbetçi eczane sayfalarında. “Göz rengi değiştirme” ayın en büyük gösterim kazananı oldu.</p>
      </section>

      <section className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
        <SectionHeader icon={<Sparkles size={16} />} title="Şu An Neredeyiz?" subtitle="Mevcut durum özeti · Kasım" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">{STATUS_ITEMS.map(item => <StatusCard key={item[0]} label={item[0]} value={item[1]} note={item[2]} color={item[3]} />)}</div>
        <div className="mt-4 rounded-xl bg-slate-800 px-4 py-3"><p className="text-xs text-slate-300 leading-relaxed">Organization şeması tüm şablonlarda, tarih altyapısı blog ve nöbetçi eczane sayfalarında canlı. /hakkimizda AI gösterimi yatay (154 → 153); ölçülebilir etki henüz yok.</p></div>
      </section>

      <section className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5"><SectionHeader icon={<AlertTriangle size={16} />} title="Açık Konular" subtitle="Öncelikli engeller ve takip listesi" /><div className="grid grid-cols-1 md:grid-cols-2 gap-3">{BLOCKERS.map((item, index) => <div key={item.title} className="rounded-xl border border-gray-100 p-4 flex flex-col gap-2"><div className="flex items-start gap-2"><span className="w-6 h-6 rounded-lg bg-gray-100 flex items-center justify-center text-[11px] font-bold text-gray-500 shrink-0">{index + 1}</span><div><p className="text-sm font-semibold text-gray-800">{item.title}</p><span className={`inline-flex text-[10px] font-semibold px-2 py-0.5 mt-1 rounded-full border ${BLOCKER_BADGE[item.tone]}`}>{item.badge}</span></div></div><p className="text-xs text-gray-500 leading-relaxed">{item.text}</p></div>)}</div></section>

      <section className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
        <SectionHeader icon={<ClipboardList size={16} />} title="Aksiyon Listesi" subtitle="Yapılanlar · Yapılacaklar · Kasım 2026" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2"><span className="text-emerald-500 text-sm font-bold">✓</span><h4 className="text-xs font-bold text-gray-700">Yapılanlar (Ekim–Kasım)</h4></div>
            <div className="rounded-xl border border-gray-100 overflow-hidden">
              <table className="w-full text-xs">
                <thead><tr className="bg-gray-50 border-b border-gray-100"><th className="text-left px-3 py-2 font-semibold text-gray-400 uppercase tracking-wider">İş</th><th className="text-right px-3 py-2 font-semibold text-gray-400 uppercase tracking-wider">Durum</th></tr></thead>
                <tbody className="divide-y divide-gray-50">{COMPLETED_ACTIONS.map(([action, status]) => <tr key={action} className="hover:bg-gray-50/60 transition-colors"><td className="px-3 py-2 text-[11px] text-gray-700 leading-snug">{action}</td><td className="px-3 py-2 text-right whitespace-nowrap"><span className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${status === 'Gözden geçiriliyor' ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700'}`}>{status}</span></td></tr>)}</tbody>
              </table>
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2"><span className="text-blue-500 text-sm font-bold">→</span><h4 className="text-xs font-bold text-gray-700">Yapılacaklar (Aralık)</h4></div>
            <div className="rounded-xl border border-gray-100 bg-gray-50/40 px-4 py-3 flex flex-col gap-2">{NEXT_ACTIONS.map((action, index) => <div key={index} className="flex items-start gap-2.5"><span className="w-6 h-6 rounded-lg bg-blue-600 text-white flex items-center justify-center text-[10px] font-bold shrink-0">{index + 1}</span><p className="text-[11px] text-gray-700 leading-relaxed">{action}</p></div>)}</div>
          </div>
        </div>
      </section>

      <section className="bg-slate-800 rounded-2xl p-5 flex flex-col gap-3"><div className="flex items-center gap-2.5"><div className="w-8 h-8 rounded-xl bg-slate-700 flex items-center justify-center"><ClipboardList size={16} className="text-slate-300" /></div><div><h3 className="text-sm font-bold text-slate-100 tracking-tight">Yönetim Özeti · Kasım 2026</h3><p className="text-xs text-slate-500">Genel değerlendirme</p></div></div><div className="flex flex-col gap-2.5"><p className="text-sm text-slate-300 leading-relaxed">AI özelliklerinden gelen tıklama 2,84K’dan 2,14K’ya indi (-%25). Gösterim 72,3K’ya çıktı ama artışın tamamı 11 Kasım’daki tek günlük anomaliden; anomali hariç AI görünürlüğü -%4 ile neredeyse yatay, aynı dönemde web gösterimi -%46.</p><p className="text-sm text-slate-300 leading-relaxed">AI, organik trafiğin daha dayanıklı parçası: AI’ın toplam organik tıklamadaki payı %14,0’ten %15,2’ye çıktı. Kayıp ağırlıklı olarak AR nöbetçi eczane sayfalarında.</p><p className="text-sm text-slate-300 leading-relaxed">Stratejik hizmetler AI’da büyüyor (blog +%57, Check-Up +%47, Online Doktor +%27). /hakkimizda ve Organization şeması canlı, llms.txt güncel; Aralık önceliği hizmet sayfalarında tarih altyapısı, ana sayfa tanımı ve blogdan hizmete köprü.</p></div></section>

      <div className="rounded-2xl bg-slate-100 border border-gray-200 px-5 py-4 flex items-start gap-3"><Info size={14} className="text-gray-500 shrink-0 mt-0.5" /><p className="text-[10px] text-gray-500 leading-relaxed">Kaynak: Google Search Console › Generative AI features ve Search results, www.happ.health, 1–30 Kasım 2026 vs 1–31 Ekim 2026. Anomali hariç değerler /en/blog/yesil-receteli-ilaclar-nedir sayfasının gösterimi (Kasım 13,9K, Ekim 221) çıkarılarak hesaplandı.</p></div>
    </div>
  );
}
