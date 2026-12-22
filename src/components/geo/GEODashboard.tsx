import type { ReactNode } from 'react';
import { AlertTriangle, ArrowRight, BarChart2, CheckCircle2, ClipboardList, Clock, Info, Layers, Search, Sparkles, Target, TrendingDown, TrendingUp } from 'lucide-react';

const SUMMARY = [
  { label: '1–20 KASIM 2026', value: '52,9K', note: 'Generative AI Impressions', accent: 'gray' },
  { label: '1–20 ARALIK 2026', value: '36,9K', note: 'Generative AI Impressions', accent: 'emerald', badge: 'EN SON' },
];

const KPI_ROW = [
  { label: 'AI Tıklama', value: '1.405', prev: 'Kas 1.499', delta: '-%6,3', tone: 'red' },
  { label: 'AI CTR', value: '%3,8', prev: 'Kas %2,8', delta: '+1,0 puan', tone: 'green' },
  { label: 'AI Tık Payı (toplam organik tık içinde)', value: '%18,2', prev: 'Kas %14,9', delta: '+3,3 puan', tone: 'green' },
  { label: 'Web Ort. Konum', value: '11,5', prev: 'Kas 10,3', delta: '+1,2', tone: 'red' },
];

const BANDS = [
  { label: 'KAS → ARA · AI gösterim (ham)', detail: '52,9K → 36,9K · -16,0K', value: '-%30,2', tone: 'red' },
  { label: 'KAS → ARA · 11 Kasım anomalisi hariç', detail: '39,0K → 36,9K · -2,1K', value: '-%5,4', tone: 'amber' },
  { label: 'KAS → ARA · AI tıklama', detail: '1.499 → 1.405 · -94', value: '-%6,3', tone: 'red' },
];

const WEEKLY_CLICKS = [
  ['1–6 Ara (6 gün)', 364],
  ['7–13 Ara', 522],
  ['14–20 Ara', 519],
] as const;

const WEEKLY_IMPRESSIONS = [
  { label: '1–6 Ara (6 gün)', value: 11809 },
  { label: '7–13 Ara', value: 12789 },
  { label: '14–20 Ara', value: 12302 },
];

const CATEGORY_TABLE: { group: string; click: string; dClick: string; imp: string; dImp: string; ctr: string; pos: string }[] = [
  { group: 'AR Nöbetçi Eczane', click: '900 → 840', dClick: '-%7', imp: '6.916 → 8.175', dImp: '+%18', ctr: '%13,0 → %10,3', pos: '6,1 → 5,9' },
  { group: '/tr Blog', click: '135 → 161', dClick: '+%19', imp: '17,3K → 17,0K', dImp: '-%2', ctr: '%0,8 → %0,9', pos: '12,9 → 13,1' },
  { group: 'RU Nöbetçi Eczane', click: '138 → 91', dClick: '-%34', imp: '1.535 → 1.349', dImp: '-%12', ctr: '%9,0 → %6,7', pos: '6,0 → 6,0' },
  { group: 'Online Doktor', click: '108 → 137', dClick: '+%27', imp: '3.911 → 4.068', dImp: '+%4', ctr: '%2,8 → %3,4', pos: '9,4 → 10,4' },
  { group: 'TR Nöbetçi Eczane', click: '105 → 77', dClick: '-%27', imp: '5.082 → 3.142', dImp: '-%38', ctr: '%2,1 → %2,5', pos: '9,5 → 11,0' },
  { group: 'EN Duty Pharmacy', click: '46 → 19', dClick: '-%59', imp: '1.831 → 640', dImp: '-%65', ctr: '%2,5 → %3,0', pos: '7,9 → 8,7' },
  { group: 'Check-Up', click: '29 → 34', dClick: '+%17', imp: '1.571 → 1.488', dImp: '-%5', ctr: '%1,8 → %2,3', pos: '12,5 → 11,9' },
  { group: 'Evde Sağlık', click: '13 → 25', dClick: '+%92', imp: '632 → 638', dImp: '+%1', ctr: '%2,1 → %3,9', pos: '13,3 → 13,7' },
  { group: 'Ana sayfalar', click: '—', dClick: '—', imp: '—', dImp: '—', ctr: '—', pos: '5,4 → 6,0 (/tr)' },
  { group: '/hakkimizda', click: '2 → 0', dClick: '-2', imp: '96 → 97', dImp: '0', ctr: '%2,1 → %0', pos: '—' },
  { group: 'Psikolojik testler', click: '1 → 0', dClick: '—', imp: '24 → 16', dImp: '—', ctr: '—', pos: '—' },
];

const CONTENT_GROWTH = [
  ['Mide bulantısını kesen yöntemler', '5 → 290', 'YENİ'],
  ['İzole ne demek', '11 → 277', 'YENİ'],
  ['/duty-pharmacy/ar/bursa', '168 → 380', 'tık 22 → 39'],
  ['Açılmış ilaçların kullanım süreleri', '1.324 → 1.666', '+%26'],
  ['Nikotin zehirlenmesi', '904 → 1.117', 'tık 6 → 16'],
  ['Beyaz ekmeğin zararları', '79 → 252', '+173'],
  ['/duty-pharmacy/ar/mersin', '88 → 191', 'tık 17 → 22'],
];

const CONTENT_DECLINE = [
  ['/duty-pharmacy/ar (AR hub)', '988 → 806', 'tık 52 → 40'],
  ['/duty-pharmacy/ar/gaziantep', '389 → 222', 'tık 27 → 15'],
  ['Eczane kaçta kapanır ve açılır', '1.023 → 771', '-%25'],
  ['Hazır şalgam suyunun zararları', '903 → 659', '-%27'],
  ['Tiroid hastası zayıflama iğnesi', '794 → 574', '-%28'],
  ['/duty-pharmacy/en/istanbul', '143 → 57', '-%60'],
];

const STATUS_ITEMS = [
  ['GEO Kontrol Listesi', '7 / 10', 'Eksik: hizmet sayfalarında tarih altyapısı · ana sayfada /hakkimizda gövde linki · psikolojik testler llms.txt’te değil.', 'blue'],
  ['Tamamlanan Ana Alan', 'AR şehir adları', 'AR/RU nöbetçi eczanede 81 il + 62 ilçe yerel alfabede (title, H1, meta, FAQ); canlıda.', 'emerald'],
  ['Genel Durum', 'AI tıkı dengelendi', 'Kasım’daki haftalık düşüş durdu, AI payı %18,2. AR hub title’ında tarih ve hizmet sayfalarında tarih altyapısı hâlâ eksik.', 'amber'],
];

const BLOCKERS: { title: string; badge: string; tone: 'green' | 'amber' | 'red'; text: string }[] = [
  { title: 'Search Console Generative AI ayarı', badge: 'Dahil', tone: 'green', text: 'AI raporu veri üretiyor; robots.txt’te AI kısıtı yok.' },
  { title: 'Kanonik marka / tüzel kişi', badge: 'Uygulandı', tone: 'green', text: 'Şemada yayında: Happ Health · Happ Teknoloji ve Sağlık A.Ş. · parentOrganization MLPCare.' },
  { title: 'YouTube OAuth', badge: 'Yetki bekliyor', tone: 'amber', text: 'Video içeriklerin GEO içerik planına alınabilmesi için kanal API yetkisi gerekiyor.' },
  { title: 'Bilgi doğrulaması', badge: 'Operasyon teyidi bekliyor', tone: 'amber', text: 'Canlıda kullanılan bazı kurumsal ve operasyonel bilgilerin kaynakları doğrulanmalı.' },
  { title: 'AR nöbetçi eczane AI tık payı', badge: 'İzleme', tone: 'amber', text: 'AI tıkının %60’ı hâlâ bu sayfalardan (840 / 1.405); gösterim +%18 arttı ama AI CTR %13,0’den %10,3’e indi.' },
  { title: 'Psikolojik testler AI’da görünmüyor', badge: 'İzleme', tone: 'amber', text: 'SEO uyumlu hale getirildi ama Aralık MTD’de 0 AI tıkı; llms.txt’te de yer almıyor.' },
];

const BLOCKER_BADGE = {
  green: 'bg-emerald-50 text-emerald-700 border-emerald-100',
  amber: 'bg-amber-50 text-amber-700 border-amber-100',
  red: 'bg-red-50 text-red-600 border-red-100',
};

const COMPLETED_ACTIONS = [
  ['AR/RU nöbetçi eczane il/ilçe adları yerel alfabede (81 il + 62 ilçe)', 'Canlıda doğrulandı'],
  ['/duty-pharmacy/ar kök sayfasında il kartları Arapça talebe göre sıralandı; konumsuz açılışta yönlendirici başlık', 'Master’da'],
  ['/hakkimizda GEO uygulaması — TR/EN/RU/AR, AboutPage + FAQ + Breadcrumb', 'Doğrulandı'],
  ['Organization + MedicalOrganization şeması tüm şablonlarda', 'Tamamlandı'],
  ['Tarih altyapısı — blog ve nöbetçi eczane sayfalarında', 'Tamamlandı'],
  ['Kampanya popup, çark ve çerez penceresine data-nosnippet', 'Master’da'],
  ['Psikolojik test sayfaları soru-cevap + metinle SEO uyumlu', 'Yapıldı'],
  ['AI agent ile blog üretimi; yeni yazılar AI’da görünür oldu', 'Devam ediyor'],
  ['11 Kasım anomalisi Aralık’ta tekrarlanmadı (52 gösterim)', 'Kapandı'],
];

const NEXT_ACTIONS = [
  'AR hub title’ına günün tarihi; hub AI tıkı 52 → 40',
  'Hizmet sayfalarına (Check-Up, Evde Sağlık, Online Doktor) datePublished/dateModified + görünür tarih',
  'Ana sayfa gövdesine /hakkimizda linki + "Medical Park ve Liv Hospital grubunun dijital sağlık platformu" tanım cümlesi',
  'Psikolojik testleri llms.txt’e ekle; AI’da hâlâ görünmüyor',
  'Blog → hizmet köprüsü: AI’da yükselen yazılara (mide bulantısı, nikotin, açılmış ilaçlar) ilgili hizmete link',
  'Online Doktor web konumunu toparla (9,4 → 10,4)',
  'Aralık tam ay verisiyle (1–31 Ara vs 1–30 Kas) Ocak başında güncelle',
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
      <div className="flex flex-col gap-1"><h2 className="text-xl font-bold text-gray-900 tracking-tight">GEO & AI Visibility</h2><p className="text-sm text-gray-400">Proje durum raporu · Aralık 2026 (1–20 Aralık vs 1–20 Kasım)</p></div>

      <section className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
        <SectionHeader icon={<Target size={16} />} title="Ölçüm · Kasım vs Aralık 2026" subtitle="Generative AI görünürlüğü · Search Console AI raporu" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">{SUMMARY.map((item, index) => <div key={item.label} className={`rounded-2xl border-2 p-5 ${index === 1 ? 'border-emerald-200 bg-emerald-50' : 'border-gray-200 bg-gray-50'}`}><div className="flex items-center gap-2"><p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">{item.label}</p>{item.badge && <span className="text-[9px] font-bold bg-emerald-100 text-emerald-700 px-1.5 py-0.5 rounded-full">{item.badge}</span>}</div><p className="text-[10px] text-gray-400 mt-1">{item.note}</p><p className={`text-3xl font-bold tracking-tight mt-3 ${index === 1 ? 'text-emerald-700' : 'text-gray-700'}`}>{item.value}</p></div>)}</div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">{KPI_ROW.map(kpi => <div key={kpi.label} className="rounded-xl border border-gray-100 bg-gray-50 p-3.5 flex flex-col gap-1.5"><p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider leading-snug">{kpi.label}</p><p className="text-lg font-bold text-gray-800 tabular-nums">{kpi.value}</p><div className="flex items-center gap-1.5 flex-wrap"><span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded-md ${kpi.tone === 'green' ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-500'}`}>{kpi.delta}</span><span className="text-[10px] text-gray-400">{kpi.prev}</span></div></div>)}</div>
        <div className="flex flex-col gap-2.5 mb-4">{BANDS.map(band => <Band key={band.label} band={band} />)}</div>
        <div className="rounded-xl bg-slate-800 px-4 py-3"><p className="text-xs text-slate-200 leading-relaxed">AI görünürlüğü web aramadan daha dayanıklı: web tıklaması -%23 düşerken AI tıklaması yalnızca -%6 geriledi ve AI’ın toplam organik tıklamadaki payı %14,9’dan %18,2’ye çıktı. Ham gösterimdeki -%30’un nedeni Kasım’daki 11 Kasım anomalisi; anomali hariç değişim -%5. Arapça şehir adları 9 Aralık’ta canlıya alındı.</p></div>
      </section>

      <section className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
        <SectionHeader icon={<BarChart2 size={16} />} title="Haftalık Trend" subtitle="Aralık 2026 · haftalık AI tıklama ve gösterim" />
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
              {WEEKLY_IMPRESSIONS.map(week => <div key={week.label} className="flex items-center gap-3"><span className="text-[11px] font-semibold w-32 shrink-0 text-gray-500">{week.label}</span><div className="flex-1 h-7 bg-gray-50 rounded-lg overflow-hidden"><div className="h-full rounded-lg bg-blue-500 flex items-center justify-end pr-2" style={{ width: `${Math.max((week.value / maxWeeklyImpressions) * 100, 12)}%` }}><span className="text-[10px] font-bold text-white">{week.value.toLocaleString('tr-TR')}</span></div></div></div>)}
            </div>
          </div>
        </div>
        <div className="mt-4 rounded-xl bg-blue-50 border border-blue-100 px-4 py-3"><p className="text-xs text-blue-700 leading-relaxed">Kasım’da haftadan haftaya düşen AI tıklaması (563 → 391) Aralık’ta dengelendi; son iki hafta Kasım’ın haftalık ortalamasına (525) döndü.</p></div>
        <p className="text-[10px] text-gray-400 leading-relaxed mt-3">Aralık 2026 verisi 1–20 Aralık MTD dönemidir. 1–6 Aralık 6 günlük kısmi haftadır; Kasım’daki 11 Kasım anomalisi bu ay tekrarlanmadı.</p>
      </section>

      <section className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5"><SectionHeader icon={<Layers size={16} />} title="Kategori Bazında AI Görünürlüğü" subtitle="Generative AI tık · gösterim · CTR · web konumu · 1–20 Kasım → 1–20 Aralık" />
        <div className="overflow-x-auto rounded-xl border border-gray-100"><table className="w-full text-xs border-collapse"><thead><tr className="bg-gray-50">{['Sayfa grubu', 'AI Tık', 'Δ', 'AI Gösterim', 'Δ', 'AI CTR', 'Web Konum'].map(h => <th key={h} className="text-left px-3 py-2.5 font-semibold text-gray-500 uppercase tracking-wider whitespace-nowrap">{h}</th>)}</tr></thead><tbody>{CATEGORY_TABLE.map(row => <tr key={row.group} className="border-t border-gray-100 hover:bg-gray-50/60 transition-colors"><td className="px-3 py-2.5 font-semibold text-gray-700 whitespace-nowrap">{row.group}</td><td className="px-3 py-2.5 text-right tabular-nums text-gray-600 whitespace-nowrap">{row.click}</td><td className={`px-3 py-2.5 text-right tabular-nums font-semibold whitespace-nowrap ${deltaTone(row.dClick)}`}>{row.dClick}</td><td className="px-3 py-2.5 text-right tabular-nums text-gray-600 whitespace-nowrap">{row.imp}</td><td className={`px-3 py-2.5 text-right tabular-nums font-semibold whitespace-nowrap ${deltaTone(row.dImp)}`}>{row.dImp}</td><td className="px-3 py-2.5 text-right tabular-nums text-gray-600 whitespace-nowrap">{row.ctr}</td><td className="px-3 py-2.5 text-right tabular-nums text-gray-600 whitespace-nowrap">{row.pos}</td></tr>)}</tbody></table></div>
        <div className="mt-4 flex flex-col gap-2">
          <div className="rounded-xl bg-emerald-50 border border-emerald-100 px-4 py-3"><p className="text-xs text-emerald-700 leading-relaxed">Stratejik hizmetler AI’da büyüyor: Evde Sağlık +%92, Online Doktor +%27, Türkçe blog +%19, Check-Up +%17 tık.</p></div>
          <div className="rounded-xl bg-red-50 border border-red-100 px-4 py-3"><p className="text-xs text-red-600 leading-relaxed">AI tıklamasının %60’ı hâlâ AR nöbetçi eczaneden geliyor (840 / 1.405); gösterim +%18 artsa da AI CTR %13,0’ten %10,3’e indi. Psikolojik testler ve /hakkimizda AI’da hâlâ görünmüyor.</p></div>
        </div>
      </section>

      <section className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
        <SectionHeader icon={<TrendingUp size={16} />} title="Yüksek Büyüme Gösteren İçerikler" subtitle="Generative AI gösterimi · 1–20 Kasım → 1–20 Aralık" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5"><div><p className="text-xs font-bold text-emerald-700 mb-2">Yükselenler</p><div className="flex flex-col gap-2">{CONTENT_GROWTH.map(row => <div key={row[0]} className="flex items-center justify-between gap-3 rounded-lg border border-emerald-100 bg-emerald-50/40 px-3 py-2"><span className="text-xs text-gray-700">{row[0]}</span><span className="text-[11px] font-semibold text-emerald-700 whitespace-nowrap">{row[1]} · {row[2]}</span></div>)}</div></div><div><p className="text-xs font-bold text-red-600 mb-2">Gerileyenler</p><div className="flex flex-col gap-2">{CONTENT_DECLINE.map(row => <div key={row[0]} className="flex items-center justify-between gap-3 rounded-lg border border-red-100 bg-red-50/40 px-3 py-2"><span className="text-xs text-gray-700">{row[0]}</span><span className="text-[11px] font-semibold text-red-600 whitespace-nowrap">{row[1]} · {row[2]}</span></div>)}</div></div></div>
        <p className="text-[11px] text-gray-500 leading-relaxed mt-4">Yeni blog yazıları AI’da hızla görünür oldu; AR tarafında Bursa ve Mersin büyürken hub ve Gaziantep geriledi.</p>
      </section>

      <section className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
        <SectionHeader icon={<Sparkles size={16} />} title="Şu An Neredeyiz?" subtitle="Mevcut durum özeti · Aralık" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">{STATUS_ITEMS.map(item => <StatusCard key={item[0]} label={item[0]} value={item[1]} note={item[2]} color={item[3]} />)}</div>
        <div className="mt-4 rounded-xl bg-slate-800 px-4 py-3"><p className="text-xs text-slate-300 leading-relaxed">AR şehir adları canlıda; AR hub title’ında tarih ve hizmet sayfalarında tarih altyapısı hâlâ eksik. AI tıkı dengelendi, AI payı %18,2.</p></div>
      </section>

      <section className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5"><SectionHeader icon={<AlertTriangle size={16} />} title="Açık Konular" subtitle="Öncelikli engeller ve takip listesi" /><div className="grid grid-cols-1 md:grid-cols-2 gap-3">{BLOCKERS.map((item, index) => <div key={item.title} className="rounded-xl border border-gray-100 p-4 flex flex-col gap-2"><div className="flex items-start gap-2"><span className="w-6 h-6 rounded-lg bg-gray-100 flex items-center justify-center text-[11px] font-bold text-gray-500 shrink-0">{index + 1}</span><div><p className="text-sm font-semibold text-gray-800">{item.title}</p><span className={`inline-flex text-[10px] font-semibold px-2 py-0.5 mt-1 rounded-full border ${BLOCKER_BADGE[item.tone]}`}>{item.badge}</span></div></div><p className="text-xs text-gray-500 leading-relaxed">{item.text}</p></div>)}</div></section>

      <section className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
        <SectionHeader icon={<ClipboardList size={16} />} title="Aksiyon Listesi" subtitle="Yapılanlar · Yapılacaklar · Aralık 2026" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2"><span className="text-emerald-500 text-sm font-bold">✓</span><h4 className="text-xs font-bold text-gray-700">Yapılanlar (Kasım–Aralık)</h4></div>
            <div className="rounded-xl border border-gray-100 overflow-hidden">
              <table className="w-full text-xs">
                <thead><tr className="bg-gray-50 border-b border-gray-100"><th className="text-left px-3 py-2 font-semibold text-gray-400 uppercase tracking-wider">İş</th><th className="text-right px-3 py-2 font-semibold text-gray-400 uppercase tracking-wider">Durum</th></tr></thead>
                <tbody className="divide-y divide-gray-50">{COMPLETED_ACTIONS.map(([action, status]) => <tr key={action} className="hover:bg-gray-50/60 transition-colors"><td className="px-3 py-2 text-[11px] text-gray-700 leading-snug">{action}</td><td className="px-3 py-2 text-right whitespace-nowrap"><span className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${status === 'Gözden geçiriliyor' ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700'}`}>{status}</span></td></tr>)}</tbody>
              </table>
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2"><span className="text-blue-500 text-sm font-bold">→</span><h4 className="text-xs font-bold text-gray-700">Yapılacaklar (Aralık sonu – Ocak)</h4></div>
            <div className="rounded-xl border border-gray-100 bg-gray-50/40 px-4 py-3 flex flex-col gap-2">{NEXT_ACTIONS.map((action, index) => <div key={index} className="flex items-start gap-2.5"><span className="w-6 h-6 rounded-lg bg-blue-600 text-white flex items-center justify-center text-[10px] font-bold shrink-0">{index + 1}</span><p className="text-[11px] text-gray-700 leading-relaxed">{action}</p></div>)}</div>
          </div>
        </div>
      </section>

      <section className="bg-slate-800 rounded-2xl p-5 flex flex-col gap-3"><div className="flex items-center gap-2.5"><div className="w-8 h-8 rounded-xl bg-slate-700 flex items-center justify-center"><ClipboardList size={16} className="text-slate-300" /></div><div><h3 className="text-sm font-bold text-slate-100 tracking-tight">Yönetim Özeti · Kasım 2026</h3><p className="text-xs text-slate-500">Genel değerlendirme</p></div></div><div className="flex flex-col gap-2.5"><p className="text-sm text-slate-300 leading-relaxed">AI tıklaması -%6 ile web aramaya göre (-%23) çok daha dayanıklı; AI’ın organik tık payı %18,2’ye çıktı.</p><p className="text-sm text-slate-300 leading-relaxed">Stratejik hizmetlerde AI tıkı büyüyor: Evde Sağlık +%92, Online Doktor +%27.</p><p className="text-sm text-slate-300 leading-relaxed">Ocak önceliği: AR hub tarihi, hizmet sayfalarında tarih altyapısı ve ana sayfa tanımı.</p></div></section>

      <div className="rounded-2xl bg-slate-100 border border-gray-200 px-5 py-4 flex items-start gap-3"><Info size={14} className="text-gray-500 shrink-0 mt-0.5" /><p className="text-[10px] text-gray-500 leading-relaxed">Kaynak: Google Search Console › Generative AI features ve Search results, www.happ.health, 1–20 Aralık 2026 vs 1–20 Kasım 2026. Ham gösterim karşılaştırması 11 Kasım anomalisini içerir; anomali hariç değer ayrı bantta gösterilir.</p></div>
    </div>
  );
}
