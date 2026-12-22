import { TrendingUp, TrendingDown, Minus, AlertCircle, Info } from 'lucide-react';

const GOOGLE_MONTHLY = [
  { metric: 'Cost',           subat: '₺54.719',  mart: '₺53.043',  nisan: '₺54.127,14', nisanRaw: 54127.14, mayis: '₺46.178,33', mayisRaw: 46178.33, haziran: '₺44.507,07', haziranRaw: 44507.07, temmuz: '₺54.852,49', temmuzRaw: 54852.49, agustos: '₺63.647,81', agustosRaw: 63647.81, eylul: '₺28.260,81', eylulRaw: 28260.81, ekim: '₺28.993,23', ekimRaw: 28993.23, kasim: '₺40.814,62', kasimRaw: 40814.62, aralik: '₺30.496,15', aralikRaw: 30496.15, lowerBetter: true },
  { metric: 'Click',          subat: '25.371',   mart: '39.817',   nisan: '56.115',     nisanRaw: 56115,    mayis: '29.863',     mayisRaw: 29863,    haziran: '23.126',    haziranRaw: 23126,   temmuz: '22.930',     temmuzRaw: 22930,    agustos: '27.437',    agustosRaw: 27437,   eylul: '23.008',     eylulRaw: 23008, ekim: '24.096', ekimRaw: 24096, kasim: '36.833', kasimRaw: 36833, aralik: '71.482', aralikRaw: 71482 },
  { metric: 'Impression',     subat: '496.920',  mart: '824.381',  nisan: '1.158.780',  nisanRaw: 1158780,  mayis: '737.090',    mayisRaw: 737090,   haziran: '462.963',   haziranRaw: 462963,  temmuz: '382.915',   temmuzRaw: 382915,   agustos: '632.051',  agustosRaw: 632051,  eylul: '447.699',    eylulRaw: 447699, ekim: '333.313', ekimRaw: 333313, kasim: '269.333', kasimRaw: 269333, aralik: '₺280.488', aralikRaw: 280488 },
  { metric: 'CTR',            subat: '%5,11',    mart: '%4,83',    nisan: '%4,84',      nisanRaw: 4.84,     mayis: '%4,05',      mayisRaw: 4.05,     haziran: '%5,00',     haziranRaw: 5.00,    temmuz: '%5,99',     temmuzRaw: 5.99,     agustos: '%4,34',    agustosRaw: 4.34,    eylul: '%5,14',      eylulRaw: 5.14, ekim: '%7,23', ekimRaw: 7.23, kasim: '%13,68', kasimRaw: 13.68, aralik: '%25,48', aralikRaw: 25.48 },
  { metric: 'Avg CPC',        subat: '₺2,16',    mart: '₺1,33',    nisan: '₺0,96',      nisanRaw: 0.96,     mayis: '₺1,55',      mayisRaw: 1.55,     haziran: '₺1,92',     haziranRaw: 1.92,    temmuz: '₺2,39',     temmuzRaw: 2.39,     agustos: '₺2,32',    agustosRaw: 2.32,    eylul: '₺1,23',      eylulRaw: 1.23, ekim: '₺1,20', ekimRaw: 1.20, kasim: '₺1,11', kasimRaw: 1.11, aralik: '₺0,43', aralikRaw: 0.43, lowerBetter: true },
];

const META_MONTHLY = [
  { metric: 'Cost',                  subat: '₺42.568', mart: '₺46.313', nisan: '₺45.013', nisanRaw: 45013, mayis: '₺45.123', mayisRaw: 45123, haziran: '₺38.451', haziranRaw: 38451, temmuz: '₺37.067', temmuzRaw: 37067, agustos: '₺42.028', agustosRaw: 42028, eylul: '₺41.087', eylulRaw: 41087, ekim: '₺43.184', ekimRaw: 43184, kasim: '₺44.075', kasimRaw: 44075, aralik: '₺31.115', aralikRaw: 31115, lowerBetter: true },
  { metric: 'Total App Installs',     subat: '558', mart: '507', nisan: '699', mayis: '864', haziran: '755', temmuz: '753', agustos: '990', agustosRaw: 990, eylul: '1.884', eylulRaw: 1884, ekim: '2.297', ekimRaw: 2297, kasim: '2.067', kasimRaw: 2067, aralik: '2.434', aralikRaw: 2434 },
  { metric: 'iOS Avg CPI',            subat: '—', mart: '—', nisan: '—', mayis: '—', haziran: '—', temmuz: '—', agustos: '₺13,15', agustosRaw: 13.15, eylul: '₺13,28', eylulRaw: 13.28, ekim: '₺14,74', ekimRaw: 14.74, kasim: '₺16,73', kasimRaw: 16.73, aralik: '₺11,35', aralikRaw: 11.35, lowerBetter: true },
  { metric: 'Android Avg CPI',        subat: '₺37,60', subatRaw: 37.60, mart: '₺45,74', martRaw: 45.74, nisan: '₺32,17', nisanRaw: 32.17, mayis: '₺27,11', mayisRaw: 27.11, haziran: '₺27,09', haziranRaw: 27.09, temmuz: '₺24,34', temmuzRaw: 24.34, agustos: '₺28,07', agustosRaw: 28.07, eylul: '₺30,39', eylulRaw: 30.39, ekim: '₺17,81', ekimRaw: 17.81, kasim: '₺20,46', kasimRaw: 20.46, aralik: '₺10,79', aralikRaw: 10.79, lowerBetter: true },
  { metric: 'Total Clicks',            subat: '5.653', mart: '6.695', nisan: '8.415', nisanRaw: 8415, mayis: '10.625', mayisRaw: 10625, haziran: '10.410', haziranRaw: 10410, temmuz: '6.966', temmuzRaw: 6966, agustos: '8.002', agustosRaw: 8002, eylul: '7.317', eylulRaw: 7317, ekim: '10.986', ekimRaw: 10986, kasim: '13.819', kasimRaw: 13819, aralik: '13.644', aralikRaw: 13644 },
  { metric: 'Total Impressions',      subat: '840.515', mart: '885.729', nisan: '1.193.335', nisanRaw: 1193335, mayis: '1.056.189', mayisRaw: 1056189, haziran: '813.089', haziranRaw: 813089, temmuz: '933.074', temmuzRaw: 933074, agustos: '1.062.570', agustosRaw: 1062570, eylul: '885.787', eylulRaw: 885787, ekim: '747.273', ekimRaw: 747273, kasim: '912.625', kasimRaw: 912625, aralik: '670.025', aralikRaw: 670025 },
  { metric: 'Instagram Traffic CTR', subat: '%0,67', mart: '%0,76', nisan: '%0,71', nisanRaw: 0.71, mayis: '%1,01', mayisRaw: 1.01, haziran: '%1,28', haziranRaw: 1.28, temmuz: '%0,75', temmuzRaw: 0.75, agustos: '%0,75', agustosRaw: 0.75, eylul: '%4,64', eylulRaw: 4.64, ekim: '%5,54', ekimRaw: 5.54, kasim: '%6,75', kasimRaw: 6.75, aralik: '%7,14', aralikRaw: 7.14 },
];

const GOOGLE_CAMPAIGN_HIGHLIGHTS = [
  {
    color: 'slate',
    title: 'EN VERİMLİ KAMPANYA — DÜŞÜK MALİYETLİ YOL TARİFİ',
    campaign: 'nöbetçi_eczane_ankara_search_13.11',
    period: '1–30 Kasım 2026',
    type: 'Search',
    budget: '₺150→₺300 / gün',
    badge: 'Best Efficiency · Highest Click Growth',
    metrics: [
      { label: 'Clicks', value: '14.749' }, { label: 'CTR', value: '%32,5' },
      { label: 'Avg CPC', value: '₺0,31' }, { label: 'Spend', value: '₺4.560' },
    ],
    comment: 'Ankara Nöbetçi Eczane harcaması ₺1.801’den ₺4.560’a çıktı, tık 3.931’den 14.749’a yükseldi; ₺0,31 CPC ve %32,5 CTR ile hesabın en verimli kampanyası oldu.',
  },
  {
    color: 'emerald',
    title: 'ANA TRAFİK KAYNAĞI — REKOR CTR',
    campaign: 'nobetci-eczane-istanbul',
    period: '1–30 Kasım 2026',
    type: 'Search · ₺300 / gün',
    badge: 'CTR %15,2 → %22,6',
    metrics: [
      { label: 'Clicks', value: '18.812' }, { label: 'CTR', value: '%22,6' },
      { label: 'Spend', value: '₺9.121' }, { label: 'IS Loss (Budget)', value: '%60,4' },
    ],
    comment: 'Nöbetçi Eczane İstanbul aynı bütçeyle Ekim’e göre %7 daha fazla tık aldı (17.550 → 18.812), CTR %15,2’den %22,6’ya çıktı. Gösterim payı bütçe kaybı %60 — bütçe artışı ek hacim getirebilir.',
  },
  {
    color: 'blue',
    title: 'YENİ KAMPANYA — İLK TAM AY',
    campaign: 'anindadoktor_search',
    period: '1–30 Kasım 2026',
    type: 'Search',
    badge: 'First Full Month · IS Loss (Budget) %68',
    metrics: [
      { label: 'Spend', value: '₺11.958' }, { label: 'Clicks', value: '1.101' }, { label: 'Conversions', value: '175' }, { label: 'Cost / Conv', value: '₺68,33' },
    ],
    comment: 'Anında Doktor arama kampanyası ilk tam ayında ₺11.958 harcadı, 1.101 tık ve 175 dönüşüm getirdi (₺68,33/dönüşüm). Gösterim payı %32; kaybın %68’i bütçeden.',
  },
  {
    color: 'amber',
    title: 'EN YÜKSEK HARCAMA — DÖNÜŞÜM TANIMSIZ',
    campaign: 'Check up - Search- 22.01',
    period: '1–30 Kasım 2026',
    type: 'Search · ₺400 / gün',
    badge: 'IS Loss (Rank) %80,6',
    metrics: [
      { label: 'Spend', value: '₺12.165' }, { label: 'Clicks', value: '1.794' }, { label: 'Conversions', value: '0' }, { label: 'Search IS', value: '<%10' },
    ],
    comment: 'Check-Up ₺12.165 ile en çok harcayan kampanya oldu ancak dönüşüm 0. Gösterim payı %10’un altında, kaybın %80,6’sı sıralamadan. Hedef görünürlük olduğu için sıralama (Ad Rank / kalite puanı) iyileştirmesi öncelikli.',
  },
  {
    color: 'rose',
    title: 'POLİTİKA KISITI — DURDURULDU',
    campaign: 'ios_app_install',
    period: 'Kasım 2026',
    badge: 'Policy Restriction · Paused',
    metrics: [
      { label: 'Spend', value: '₺2.100' }, { label: 'Installs', value: '33' }, { label: 'CPI', value: '₺63,64' },
    ],
    comment: 'iOS App Install kampanyası politika kısıtı nedeniyle Kasım’da durduruldu: ₺2.100 harcama, 33 install (₺63,64 CPI).',
  },
  {
    color: 'slate',
    title: 'YENİ KAMPANYA — MARKA ARAMA',
    campaign: 'marka_search_happ',
    period: 'Kasım 2026',
    badge: 'First Month · IS Loss (Rank) %67',
    metrics: [
      { label: 'Spend', value: '₺911' }, { label: 'Clicks', value: '242' }, { label: 'Search IS', value: '%31' },
    ],
    comment: 'Marka kampanyası ilk ayında ₺911 harcadı, 242 tık aldı; gösterim payı %31, kaybın %67’si sıralamadan.',
  },
];

const META_CAMPAIGN_HIGHLIGHTS = [
  {
    color: 'amber',
    title: 'INSTAGRAM TRAFFIC — EN UCUZ TRAFİK',
    campaign: 'instagram_traffic_idrar_23.10',
    period: '1–21 Ara 2026 · karşılaştırma 1–21 Kas 2026',
    badge: 'Highest Traffic CTR',
    metrics: [
      { label: 'Harcama', value: '₺4.158' }, { label: 'Profil ziyareti', value: '6.260' }, { label: 'Ziyaret başı', value: '₺0,66' }, { label: 'CTR', value: '%7,16' }, { label: 'Status', value: 'ACTIVE' },
    ],
    comment: "İdrar yolu odaklı traffic reklamı aynı bütçeyle Kasım'ın aynı dönemine göre 2 katından fazla profil ziyareti getirdi.",
  },
  {
    color: 'blue',
    title: 'IOS — UZUN SOLUKLU',
    campaign: 'ios_Nhangidiyet_19.06',
    period: '1–21 Ara 2026 · karşılaştırma 1–21 Kas 2026',
    badge: 'Creative Fatigue Watch',
    metrics: [
      { label: 'Harcama', value: '₺5.469' }, { label: 'Install', value: '437' }, { label: 'CPI', value: '₺12,51' }, { label: 'Önceki CPI', value: '₺16,30' }, { label: 'CTR', value: '%0,41' }, { label: 'Status', value: 'ACTIVE' },
    ],
    comment: "CPI Kasım'a göre %23 iyileşti ama CTR %0,41 ile hesabın en düşüğü; bütçe ilaç hatırlatıcıya kaydıkça payı azaldı.",
  },
  {
    color: 'emerald',
    title: 'ANDROID — VERİMLİLİK İYİLEŞTİ',
    campaign: 'android_hangidiyet2_19.06',
    period: '1–21 Ara 2026 · karşılaştırma 1–21 Kas 2026',
    badge: 'Improving CPI',
    metrics: [
      { label: 'Harcama', value: '₺2.260' }, { label: 'Install', value: '162' }, { label: 'CPI', value: '₺13,95' }, { label: 'Önceki CPI', value: '₺18,91' }, { label: 'Status', value: 'ACTIVE' },
    ],
    comment: "Android Hangi Diyet kreatifinin CPI'ı %26 iyileşti.",
  },
  {
    color: 'rose',
    title: 'DURDURULANLAR',
    campaign: 'android/ios_nobetcieczane_v2',
    period: '1–21 Ara 2026 · karşılaştırma 1–21 Kas 2026',
    badge: 'Paused',
    metrics: [
      { label: 'Harcama', value: '₺3.291' }, { label: 'Install', value: '212' }, { label: 'CPI', value: '₺15,52' }, { label: 'Status', value: 'PAUSED' },
    ],
    comment: "Ekim–Kasım'ın ana kreatifi olan Nöbetçi Eczane V2, ilaç hatırlatıcı yayına girince durduruldu.",
  },
];

const colorMap: Record<string, { bg: string; text: string; border: string; icon: string }> = {
  emerald: { bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200', icon: 'text-emerald-500' },
  blue:    { bg: 'bg-blue-50',    text: 'text-blue-700',    border: 'border-blue-200',    icon: 'text-blue-500' },
  amber:   { bg: 'bg-amber-50',   text: 'text-amber-700',   border: 'border-amber-200',   icon: 'text-amber-500' },
  rose:    { bg: 'bg-rose-50',    text: 'text-rose-700',    border: 'border-rose-200',    icon: 'text-rose-500' },
  slate:   { bg: 'bg-slate-100',  text: 'text-slate-700',   border: 'border-slate-200',   icon: 'text-slate-500' },
};

function pctChange(curr: number, prev: number) {
  if (prev === 0) return null;
  return ((curr - prev) / prev) * 100;
}

function ChangeBadge({ curr, prev, lowerBetter }: { curr: number; prev: number; lowerBetter?: boolean }) {
  const change = pctChange(curr, prev);
  if (change === null) return null;
  const isGood = lowerBetter ? change < 0 : change > 0;
  const isBad  = lowerBetter ? change > 0 : change < 0;
  return (
    <span className={`inline-flex items-center gap-0.5 text-[10px] font-semibold px-1.5 py-0.5 rounded-md ml-1 ${
      isGood ? 'bg-emerald-50 text-emerald-600' :
      isBad  ? 'bg-red-50 text-red-500' :
               'bg-gray-50 text-gray-400'
    }`}>
      {change > 0 ? <TrendingUp size={9} /> : change < 0 ? <TrendingDown size={9} /> : <Minus size={9} />}
      {change > 0 ? '+' : ''}{change.toFixed(1)}%
    </span>
  );
}

export default function PaidMarketingDashboard() {
  return (
    <div className="space-y-8">

      {/* Section 1 — KPI Cards */}
      <section>
        <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-4 mb-4">
          <KPICard label="Toplam Ads Harcama"     value="₺61.611,07"   sub="1–21 Ara 2026 · karşılaştırma 1–21 Kas 2026" color="violet"  change="↑ %9,3"  />
          <KPICard label="Google Ads Harcama"    value="₺30.496,15"   sub="1–21 Ara 2026 · karşılaştırma 1–21 Kas 2026" color="blue"    change="↑ %16,6" />
          <KPICard label="Meta Ads Harcama"      value="₺31.114,92"   sub="1–21 Ara 2026 · karşılaştırma 1–21 Kas 2026" color="rose"    change="↑ %2,9"  />
          <KPICard label="Google Ads Click"      value="71.482"       sub="1–21 Ara 2026 · karşılaştırma 1–21 Kas 2026" color="emerald" change="↑ %188,8" />
          <KPICard label="Google Ads Impression" value="280.488"      sub="1–21 Ara 2026 · karşılaştırma 1–21 Kas 2026" color="amber"   change="↑ %34,7" />
          <KPICard label="Google Ads Avg CPC"    value="₺0,43"        sub="1–21 Ara 2026 · karşılaştırma 1–21 Kas 2026" color="slate"   change="↓ %59,6" lowerBetter />
        </div>
        <div className="bg-slate-50 border border-slate-200 rounded-2xl px-5 py-3">
          <p className="text-sm text-slate-700 leading-relaxed">
            Aralık'ın ilk 21 gününde toplam reklam harcaması Kasım'ın aynı dönemine göre %9,3 arttı (₺61.611). Meta'da 7 Aralık'ta yayına giren İlaç Hatırlatıcı kreatifleri, neredeyse aynı bütçeyle app install'ı %74 artırdı ve ortalama CPI'ı ₺18,63'ten ₺11,06'ya indirdi. Google Ads'te nöbetçi eczane kampanyalarında tık 3 katına çıktı. Aralık'ta yeni açılan Evde Sağlık İstanbul arama kampanyası (evde uyku testi dahil 4 reklam grubu) ilk sonuçlarını vermeye başladı.
          </p>
        </div>
      </section>

      {/* Section 2 & 3 — Monthly Tables */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Google Ads */}
        <section>
          <SectionHeader title="Google Ads" subtitle="Aylık Özet" />
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-100 bg-gray-50">
                    <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider whitespace-nowrap">Metrik</th>
                    <th className="text-right px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Şubat</th>
                    <th className="text-right px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Mart</th>
                    <th className="text-right px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Nisan</th>
                    <th className="text-right px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Mayıs</th>
                    <th className="text-right px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Haziran</th>
                    <th className="text-right px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Temmuz</th>
                    <th className="text-right px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Ağustos</th>
                    <th className="text-right px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Eylül</th>
                    <th className="text-right px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Ekim</th>
                    <th className="text-right px-4 py-3 text-xs font-semibold text-blue-700 uppercase tracking-wider">Kasım</th>
                    <th className="text-right px-4 py-3 text-xs font-semibold text-emerald-700 uppercase tracking-wider whitespace-nowrap">ARALIK (1–21)</th>
                  </tr>
                </thead>
                <tbody>
                  {GOOGLE_MONTHLY.map((row, i) => (
                    <tr key={row.metric} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'}>
                      <td className="px-4 py-3 font-medium text-gray-700 whitespace-nowrap">{row.metric}</td>
                      <td className="px-4 py-3 text-right text-gray-400 tabular-nums">{row.subat}</td>
                      <td className="px-4 py-3 text-right text-gray-400 tabular-nums">{row.mart}</td>
                      <td className="px-4 py-3 text-right text-gray-400 tabular-nums">{row.nisan}</td>
                      <td className="px-4 py-3 text-right text-gray-400 tabular-nums">{row.mayis}</td>
                      <td className="px-4 py-3 text-right text-gray-400 tabular-nums">{row.haziran}</td>
                      <td className="px-4 py-3 text-right text-gray-400 tabular-nums">{row.temmuz}</td>
                      <td className="px-4 py-3 text-right text-gray-400 tabular-nums">{row.agustos}</td>
                      <td className="px-4 py-3 text-right tabular-nums whitespace-nowrap">
                        <span className={`font-semibold ${row.eylul === '—' ? 'text-gray-300' : 'text-gray-900'}`}>{row.eylul}</span>
                        {row.eylulRaw > 0 && row.agustosRaw > 0 && <ChangeBadge curr={row.eylulRaw} prev={row.agustosRaw} lowerBetter={row.lowerBetter} />}
                      </td>
                      <td className="px-4 py-3 text-right tabular-nums whitespace-nowrap">
                        <span className="font-semibold text-gray-900">{row.ekim}</span>
                        {row.ekimRaw > 0 && row.eylulRaw > 0 && <ChangeBadge curr={row.ekimRaw} prev={row.eylulRaw} lowerBetter={row.lowerBetter} />}
                      </td>
                      <td className="px-4 py-3 text-right tabular-nums whitespace-nowrap">
                        <span className="font-semibold text-gray-900">{row.kasim}</span>
                        {row.kasimRaw > 0 && row.ekimRaw > 0 && <ChangeBadge curr={row.kasimRaw} prev={row.ekimRaw} lowerBetter={row.lowerBetter} />}
                      </td>
                      <td className="px-4 py-3 text-right tabular-nums whitespace-nowrap bg-emerald-50/40">
                        <span className={`font-semibold ${row.aralik === '—' ? 'text-gray-300' : 'text-emerald-700'}`}>{row.aralik}</span>
                        {row.aralikRaw > 0 && row.kasimRaw > 0 && <ChangeBadge curr={row.aralikRaw} prev={row.kasimRaw} lowerBetter={row.lowerBetter} />}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className="mt-3 flex flex-col gap-1.5">
            {[
              'Nöbetçi Eczane İstanbul + Ankara: harcama Kasım\'ın aynı dönemine göre %4 düştü (₺9.902 → ₺9.516), tık 22.471\'den 69.588\'e çıktı. Ortalama CPC ₺0,44\'ten ₺0,14\'e indi. Ankara ₺0,09 CPC ve %35 CTR ile hesabın en verimli kampanyası.',
              'Anında Doktor: harcama %76 arttı (₺4.801 → ₺8.466), tık 416\'dan 887\'ye çıktı. Dönüşüm 73\'ten 84\'e çıktı ama dönüşüm başı maliyet ₺65,77\'den ₺100,96\'ya yükseldi. Kasım\'da sıralamadan gösterim kaybı yoktu, Aralık\'ta %35,7.',
              'Check-Up: gösterim payı %10\'un altından %19,2\'ye çıktı (üst sıra %15,4). Gösterim ise 36.116\'dan 4.760\'a düştü ve CPC ₺5,57\'den ₺13,94\'e yükseldi. Kampanya daha dar sorgularda daha üstte görünüyor. Dönüşüm hâlâ 0.',
              'Marka (Happ): harcama sabit (₺616), gösterim payı %28,4\'ten %40,1\'e çıktı.',
              'iOS App Install kampanyası Kasım\'da politika kısıtı nedeniyle durduruldu (1–21 Kas ₺2.100); Aralık\'ta harcama yok.',
            ].map((t, i) => (
              <p key={i} className="text-xs text-gray-500 leading-relaxed flex gap-2 items-start"><span className="w-1 h-1 rounded-full bg-blue-300 mt-1.5 shrink-0" />{t}</p>
            ))}
          </div>
          <p className="text-[10px] text-gray-400 leading-relaxed mt-2">* Aralık kısmi veridir (21 gün); tam ay kolonlarıyla doğrudan kıyaslanmamalı.</p>

          <div className="mt-5 bg-white rounded-2xl border border-blue-100 shadow-sm p-5">
            <div className="flex items-center gap-2 mb-2"><h3 className="text-sm font-bold text-gray-900">Google Ads: Aralık'ta Yayına Giren Yeni Reklamlar</h3><span className="text-[9px] font-bold px-2 py-0.5 rounded-md bg-blue-100 text-blue-700">YENİ</span></div>
            <p className="text-xs text-gray-500 leading-relaxed mb-4">Evde Sağlık hizmeti şu an yalnızca İstanbul'da sunulduğu için Aralık'ta İstanbul'a hedefli yeni bir arama kampanyası açıldı. Kampanya happ.health/tr/evde-saglik-hizmeti/istanbul ve ilçe sayfalarına trafik gönderiyor.</p>
            <div className="rounded-xl border border-blue-100 bg-blue-50/50 p-4 mb-4">
              <div className="flex items-center gap-2 mb-3"><div><p className="text-xs font-bold text-blue-800">evde_saglik_istanbul_search</p><p className="text-[10px] text-blue-600 mt-1">1–21 Ara 2026 · karşılaştırma 1–21 Kas 2026</p></div><span className="text-[9px] font-bold px-1.5 py-0.5 rounded-md bg-blue-600 text-white">YENİ · Aralık 2026</span></div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {[['Harcama', '₺3.478,34'], ['Tık', '230'], ['Gösterim', '4.183'], ['CTR', '%5,50'], ['CPC', '₺15,12'], ['Dönüşüm', '4 (₺869,59/dönüşüm)'], ['Gösterim payı', '%25,1'], ['Kayıp', 'sıralama %46,3 / bütçe %28,7']].map(([label, value]) => <div key={label} className="rounded-xl bg-white px-3 py-2"><p className="text-[9px] text-gray-400 uppercase tracking-wider">{label}</p><p className="text-xs font-bold text-gray-800 mt-0.5">{value}</p></div>)}
              </div>
              <p className="text-[10px] font-semibold text-amber-700 mt-3">Durum: Teklif stratejisiyle sınırlı</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
              <MetaCampaignCard color="blue" title="istanbul-genel" campaign="evde_saglik_istanbul_search" period="1–21 Ara 2026 · karşılaştırma 1–21 Kas 2026" badge="YENİ" metrics={[{ label: 'Harcama', value: '₺2.214,67' }, { label: 'Tık', value: '141' }, { label: 'CTR', value: '%6,19' }, { label: 'CPC', value: '₺15,71' }, { label: 'Dönüşüm', value: '1' }]} comment="Kampanya bütçesinin %64'ünü kullanan genel İstanbul evde sağlık grubu." />
              <MetaCampaignCard color="emerald" title="evde-serum" campaign="evde_saglik_istanbul_search" period="1–21 Ara 2026 · karşılaştırma 1–21 Kas 2026" metrics={[{ label: 'Harcama', value: '₺822,75' }, { label: 'Tık', value: '45' }, { label: 'CTR', value: '%3,44' }, { label: 'CPC', value: '₺18,28' }, { label: 'Dönüşüm', value: '2' }]} comment="En çok dönüşüm getiren grup (2), ancak CPC kampanyanın en yükseği." />
              <MetaCampaignCard color="amber" title="evde-uyku-testi" campaign="evde_saglik_istanbul_search" period="1–21 Ara 2026 · karşılaştırma 1–21 Kas 2026" badge="Yeni hizmet" metrics={[{ label: 'Harcama', value: '₺346,76' }, { label: 'Tık', value: '36' }, { label: 'CTR', value: '%7,93' }, { label: 'CPC', value: '₺9,63' }, { label: 'Dönüşüm', value: '1' }]} comment="Evde uyku testi reklamları kampanyanın en yüksek CTR'ı ve en düşük CPC'si ile başladı." />
              <MetaCampaignCard color="slate" title="evde-doktor-hemsire" campaign="evde_saglik_istanbul_search" period="1–21 Ara 2026 · karşılaştırma 1–21 Kas 2026" metrics={[{ label: 'Harcama', value: '₺94,16' }, { label: 'Tık', value: '8' }, { label: 'CTR', value: '%5,52' }, { label: 'CPC', value: '₺11,77' }, { label: 'Dönüşüm', value: '0' }]} comment="Düşük hacimde teslimat alıyor; anahtar kelimeler gözden geçirilmeli." />
            </div>
          </div>

          <div className="mt-5">
            <SectionHeader title="Google Ads Görünürlük" subtitle="1–21 Aralık 2026" />
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="overflow-x-auto"><table className="w-full text-xs"><thead><tr className="bg-gray-50 border-b border-gray-100"><th className="text-left px-3 py-2.5 font-semibold text-gray-500">Kampanya</th><th className="text-right px-3 py-2.5 font-semibold text-gray-500">Harcama</th><th className="text-right px-3 py-2.5 font-semibold text-gray-500">Tık</th><th className="text-right px-3 py-2.5 font-semibold text-gray-500">Search IS</th><th className="text-right px-3 py-2.5 font-semibold text-red-500">Kayıp IS (Sıralama)</th><th className="text-right px-3 py-2.5 font-semibold text-orange-500">Kayıp IS (Bütçe)</th></tr></thead><tbody>{[['Check-Up', '₺8.420', '604', '%19,2', '%58,9', '%21,9'], ['Anında Doktor', '₺8.466', '887', '%18,7', '%35,7', '%45,6'], ['Nöbetçi Eczane İstanbul', '₺6.327', '35.125', '%19,1', '%33,5', '%47,4'], ['Nöbetçi Eczane Ankara', '₺3.188', '34.463', '%30,1', '%36,3', '%33,7'], ['Evde Sağlık İstanbul (YENİ)', '₺3.478', '230', '%25,1', '%46,3', '%28,7'], ['Marka (Happ)', '₺616', '173', '%40,1', '%57,3', '%2,6']].map(([campaign, spend, clicks, searchIs, rankLoss, budgetLoss]) => <tr key={campaign} className="border-t border-gray-100"><td className="px-3 py-2.5 font-medium text-gray-700">{campaign}</td><td className="px-3 py-2.5 text-right tabular-nums text-gray-700">{spend}</td><td className="px-3 py-2.5 text-right tabular-nums text-gray-700">{clicks}</td><td className="px-3 py-2.5 text-right tabular-nums text-gray-700">{searchIs}</td><td className="px-3 py-2.5 text-right tabular-nums text-red-600">{rankLoss}</td><td className="px-3 py-2.5 text-right tabular-nums text-orange-600">{budgetLoss}</td></tr>)}</tbody></table></div>
            </div>
          </div>

          {/* Ölçüm Notları */}
          <div className="mt-3 bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 flex gap-2 items-start">
            <Info size={13} className="text-gray-400 mt-0.5 shrink-0" />
            <div className="flex flex-col gap-1.5">
              <p className="text-[11px] text-gray-600 leading-relaxed">Google Ads dönüşümleri: 1–21 Aralık 19.309, 1–21 Kasım 1.440. Aralık dönüşümlerinin %99'u nöbetçi eczane kampanyalarından ve büyük kısmı her tıkta sayılan Yol Tarifi aksiyonundan geliyor. Bu iki dönem arasında dönüşüm karşılaştırması yapılmamalı; dönüşüm kartında yüzde değişim yerine 'ölçüm değişti' etiketi göster.</p>
              <p className="text-[11px] text-gray-500 leading-relaxed">Check-Up için anlamlı dönüşümler (check-up sayfa trafiği, İncele tıkı, sepete ekleme) hâlâ Google Ads'e tanımlı değil.</p>
            </div>
          </div>

        </section>

        {/* Meta Ads */}
        <section>
          <SectionHeader title="Meta Ads" subtitle="Aylık Özet" />
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-100 bg-gray-50">
                    <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider whitespace-nowrap">Metrik</th>
                    <th className="text-right px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Şubat</th>
                    <th className="text-right px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Mart</th>
                    <th className="text-right px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Nisan</th>
                    <th className="text-right px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Mayıs</th>
                    <th className="text-right px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Haziran</th>
                    <th className="text-right px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Temmuz</th>
                    <th className="text-right px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Ağustos</th>
                    <th className="text-right px-4 py-3 text-xs font-semibold text-gray-700 uppercase tracking-wider">Eylül</th>
                    <th className="text-right px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Ekim</th>
                    <th className="text-right px-4 py-3 text-xs font-semibold text-blue-700 uppercase tracking-wider">Kasım</th>
                    <th className="text-right px-4 py-3 text-xs font-semibold text-emerald-700 uppercase tracking-wider whitespace-nowrap">ARALIK (1–21)</th>
                  </tr>
                </thead>
                <tbody>
                  {META_MONTHLY.map((row, i) => (
                    <tr key={row.metric} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'}>
                      <td className="px-4 py-3 font-medium text-gray-700 whitespace-nowrap">{row.metric}</td>
                      <td className="px-4 py-3 text-right text-gray-400 tabular-nums">{row.subat}</td>
                      <td className="px-4 py-3 text-right text-gray-400 tabular-nums">{row.mart}</td>
                      <td className="px-4 py-3 text-right text-gray-400 tabular-nums">{row.nisan}</td>
                      <td className="px-4 py-3 text-right text-gray-400 tabular-nums">{row.mayis}</td>
                      <td className="px-4 py-3 text-right text-gray-400 tabular-nums">{row.haziran}</td>
                      <td className="px-4 py-3 text-right text-gray-400 tabular-nums">{row.temmuz}</td>
                      <td className="px-4 py-3 text-right text-gray-400 tabular-nums">{row.agustos}</td>
                      <td className="px-4 py-3 text-right tabular-nums whitespace-nowrap">
                        <span className={`font-semibold ${row.eylul === '—' ? 'text-gray-300' : 'text-gray-900'}`}>{row.eylul}</span>
                        {row.eylulRaw > 0 && row.agustosRaw > 0 && <ChangeBadge curr={row.eylulRaw} prev={row.agustosRaw} lowerBetter={row.lowerBetter} />}
                      </td>
                      <td className="px-4 py-3 text-right tabular-nums whitespace-nowrap">
                        <span className={`font-semibold ${row.ekim === '—' ? 'text-gray-300' : 'text-gray-900'}`}>{row.ekim}</span>
                        {row.ekimRaw > 0 && row.eylulRaw > 0 && <ChangeBadge curr={row.ekimRaw} prev={row.eylulRaw} lowerBetter={row.lowerBetter} />}
                      </td>
                      <td className="px-4 py-3 text-right tabular-nums whitespace-nowrap">
                        <span className={`font-semibold ${row.kasim === '—' ? 'text-gray-300' : 'text-gray-900'}`}>{row.kasim}</span>
                        {row.kasimRaw > 0 && row.ekimRaw > 0 && <ChangeBadge curr={row.kasimRaw} prev={row.ekimRaw} lowerBetter={row.lowerBetter} />}
                      </td>
                      <td className="px-4 py-3 text-right tabular-nums whitespace-nowrap bg-emerald-50/40">
                        <span className={`font-semibold ${row.aralik === '—' ? 'text-gray-300' : 'text-emerald-700'}`}>{row.aralik}</span>
                        {row.aralikRaw > 0 && row.kasimRaw > 0 && <ChangeBadge curr={row.aralikRaw} prev={row.kasimRaw} lowerBetter={row.lowerBetter} />}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className="text-[10px] text-gray-400 leading-relaxed mt-2">* Aralık kısmi veridir (21 gün); tam ay kolonlarıyla doğrudan kıyaslanmamalı.</p>
          <InsightNote text="Aralık'ın ilk 21 gününde Meta harcaması %2,9 artarken app install 1.397'den 2.434'e çıktı (%74 artış). Ortalama CPI ₺18,63'ten ₺11,06'ya düştü (%41 iyileşme). Bu sıçramanın kaynağı 7 Aralık'ta yayına giren İlaç Hatırlatıcı kreatifleri. Instagram Traffic tarafında profil ziyareti 2.811'den 6.269'a çıktı, ziyaret başı maliyet ₺1,49'dan ₺0,67'ye indi." />
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="bg-emerald-50 border border-emerald-100 rounded-xl px-4 py-3.5"><p className="text-xs font-bold text-emerald-700 mb-1">Install hacmi %74 arttı</p><p className="text-xs text-emerald-600 leading-relaxed">App install 1.397'den 2.434'e çıktı; harcama yalnızca %2,9 arttı.</p></div>
            <div className="bg-emerald-50 border border-emerald-100 rounded-xl px-4 py-3.5"><p className="text-xs font-bold text-emerald-700 mb-1">Android CPI %47 düştü</p><p className="text-xs text-emerald-600 leading-relaxed">Android ortalama CPI ₺20,44'ten ₺10,79'a indi; iOS'ta ₺17,11'den ₺11,35'e (%34 iyileşme).</p></div>
            <div className="bg-emerald-50 border border-emerald-100 rounded-xl px-4 py-3.5"><p className="text-xs font-bold text-emerald-700 mb-1">Instagram Traffic 2 katından fazla</p><p className="text-xs text-emerald-600 leading-relaxed">Profil ziyareti %123 arttı, ziyaret başı maliyet ₺0,67'ye indi; CTR %6,63'ten %7,14'e yükseldi.</p></div>
          </div>
        </section>
      </div>

      {/* Section 4 — Google Highlights */}
      <section>
        <SectionHeader title="Google Ads" subtitle="Öne Çıkan Kampanyalar · Kasım 2026" />
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-4">
          {GOOGLE_CAMPAIGN_HIGHLIGHTS.map(c => (
            <MetaCampaignCard key={c.title} {...c} />
          ))}
        </div>
      </section>

      {/* Section 5 — Meta Ads Highlights */}
      <section>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-3">
          <KPICard label="Toplam Yükleme · Aralık 2026" value="2.434" sub="Kas 1–21: 1.397 → Ara 1–21: 2.434" color="emerald" change="↑ %74" />
          <KPICard label="iOS Ort. CPI" value="₺11,35" sub="Kas ₺17,11 → Ara ₺11,35" color="emerald" change="↓ %34" lowerBetter />
          <KPICard label="Android Ort. CPI" value="₺10,79" sub="Kas ₺20,44 → Ara ₺10,79" color="emerald" change="↓ %47" lowerBetter />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
          <KPICard label="Toplam Harcama" value="₺31.115" sub="1–21 Ara 2026 · karşılaştırma 1–21 Kas 2026" color="slate" change="↑ %2,9" />
          <KPICard label="Toplam Tık" value="13.644" sub="1–21 Ara 2026 · karşılaştırma 1–21 Kas 2026" color="emerald" change="↑ %48,6" />
          <KPICard label="Instagram Traffic CTR" value="%7,14" sub="1–21 Ara 2026 · karşılaştırma 1–21 Kas 2026" color="amber" change="↑ 0,5 puan" />
        </div>
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5 mb-5">
          <div className="flex items-start justify-between gap-3 mb-4"><div><h3 className="text-base font-bold text-emerald-900">Ayın Kreatifi: İlaç Hatırlatıcı</h3><p className="text-xs text-emerald-700 mt-1">7 Aralık'ta yayına girdi · iOS + Android</p><p className="text-[10px] text-emerald-600 mt-1">1–21 Ara 2026 · karşılaştırma 1–21 Kas 2026</p></div><span className="text-[9px] font-bold px-2 py-1 rounded-md bg-emerald-600 text-white">ACTIVE</span></div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">{[['Toplam Harcama', '₺15.481'], ['Toplam Install', '1.596'], ['Ortalama CPI', '₺9,70'], ["Toplam install'ın payı", '%66']].map(([label, value]) => <div key={label} className="rounded-xl bg-white/80 px-3 py-2.5"><p className="text-[9px] text-emerald-700 uppercase tracking-wider font-semibold">{label}</p><p className="text-lg font-bold text-emerald-900 mt-0.5">{value}</p></div>)}</div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
            <div className="rounded-xl bg-white/80 border border-emerald-100 p-3"><p className="text-[10px] font-bold text-emerald-700">ANDROID — android_ilaçhatırlat_07.12 · ACTIVE</p><p className="text-xs text-gray-700 mt-2">Harcama ₺8.438 · Install 907 · CPI ₺9,30 · CTR %1,72</p></div>
            <div className="rounded-xl bg-white/80 border border-emerald-100 p-3"><p className="text-[10px] font-bold text-emerald-700">iOS — ios_ilaçhatırlat_07.12 · ACTIVE</p><p className="text-xs text-gray-700 mt-2">Harcama ₺7.043 · Install 689 · CPI ₺10,22 · CTR %1,56</p></div>
          </div>
          <p className="text-xs text-emerald-800 leading-relaxed">İlaç hatırlatıcı özelliğini anlatan yeni kreatif, yayına girdiği ilk 2 haftada Meta app bütçesinin %57'siyle install'ların %66'sını getirdi. ₺9,70 ortalama CPI ile hesabın bugüne kadarki en verimli kreatifi; Kasım'ın en iyi Android reklamının (Nöbetçi Eczane V2, ₺19,93) yarı maliyetinde install sağlıyor. 16–17 Aralık'ta eklenen ilaçhatırlat4 ve UGChangidiyet3 varyantları henüz teslimat almıyor (4 reklam toplam ₺121, 6 install).</p>
        </div>
        <SectionHeader title="Meta Ads" subtitle="Öne Çıkan Kampanyalar · Aralık 2026" />
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {META_CAMPAIGN_HIGHLIGHTS.map(c => (
            <MetaCampaignCard key={c.title} {...c} />
          ))}
        </div>
        <div className="mt-4 bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5">
          <p className="text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1.5">Bu Ay Test Edilip Durdurulanlar</p>
          <ul className="flex flex-col gap-1.5">
            <li className="text-xs text-gray-600 leading-relaxed flex gap-2 items-start"><span className="w-1 h-1 rounded-full bg-gray-400 mt-1.5 shrink-0" />İdrar yolu app install testi (iOS + Android, 16.11): ₺2.026 harcama, 33 install, ₺61 CPI → durduruldu; aynı mesaj Instagram Traffic’te çok daha verimli.</li>
            <li className="text-xs text-gray-600 leading-relaxed flex gap-2 items-start"><span className="w-1 h-1 rounded-full bg-gray-400 mt-1.5 shrink-0" />Anında Doktor iOS v1: ₺613, 24 install, ₺25,56 CPI → durduruldu. Android v1 ₺20,99 CPI ile devam ediyor.</li>
          </ul>
        </div>
        <div className="mt-3 flex gap-3 items-start bg-rose-50 border border-rose-200 rounded-xl px-4 py-3.5">
          <AlertCircle size={14} className="text-rose-500 mt-0.5 shrink-0" />
          <p className="text-xs text-rose-700 leading-relaxed">
            Android Nöbetçi Eczane V2 kreatifi Kasım’da CPI’ı %30 artırdı (₺15,30 → ₺19,97) ve CTR %1,59’dan %1,34’e indi; iOS versiyonu da benzer seyirde (₺13,43 → ₺15,29). V3 varyasyonları test edilmeli.
          </p>
        </div>



      </section>

      {/* Section 6 — Next Actions */}
      <section>
        <SectionHeader title="Sonraki Aksiyonlar" subtitle="Kasım 2026" />
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <ol className="flex flex-col gap-2.5">
            {[
              'İstanbul Nöbetçi Eczane’de Yol Tarifi, Arama, WhatsApp ve Purchase conversionlarını ayrı raporla.',
              'Esenyurt, Pendik, Sultanbeyli ve Kartal reklam gruplarının incremental click ve Yol Tarifi katkısını takip et.',
              'Ankara kampanyasında ₺19,36 CPA seviyesinin daha yüksek bütçede korunup korunmadığını test et.',
              'Check-Up Search’te search terms, keyword match type, landing page, device, location, audience ve conversion funnel bazında CVR düşüşünü incele.',
              'Check-Up kampanyasında düşük CPC’nin düşük kaliteli trafik nedeniyle oluşup oluşmadığını kontrol et.',
              'Anında Doktor policy rejection çözülene kadar sıfır Ekim trafiğini talep veya kampanya performansı düşüşü olarak yorumlama.',
            ].map((action, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="w-5 h-5 rounded-full bg-slate-700 text-white text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">{i + 1}</span>
                <span className="text-xs text-gray-600 leading-relaxed">{action}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

    </div>
  );
}

function SectionHeader({ title, subtitle, icon }: { title: string; subtitle: string; icon?: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2 mb-3">
      {icon}
      <h2 className="text-sm font-bold text-gray-900">{title}</h2>
      <span className="text-xs text-gray-400 font-medium">{subtitle}</span>
    </div>
  );
}

function KPICard({ label, value, sub, color, change, lowerBetter }: { label: string; value: string; sub: string; color: string; change?: string; lowerBetter?: boolean }) {
  const colors: Record<string, { bg: string; text: string; badge: string; badgeText: string }> = {
    violet:  { bg: 'bg-slate-900',   text: 'text-white',   badge: 'bg-slate-700',   badgeText: 'text-slate-300' },
    blue:    { bg: 'bg-blue-600',    text: 'text-white',   badge: 'bg-blue-500',    badgeText: 'text-blue-100' },
    rose:    { bg: 'bg-rose-500',    text: 'text-white',   badge: 'bg-rose-400',    badgeText: 'text-rose-100' },
    emerald: { bg: 'bg-emerald-500', text: 'text-white',   badge: 'bg-emerald-400', badgeText: 'text-emerald-100' },
    amber:   { bg: 'bg-amber-500',   text: 'text-white',   badge: 'bg-amber-400',   badgeText: 'text-amber-100' },
    slate:   { bg: 'bg-slate-700',   text: 'text-white',   badge: 'bg-slate-600',   badgeText: 'text-slate-300' },
  };
  const c = colors[color] ?? colors.slate;

  const isDown = change?.startsWith('↓');
  const isUp   = change?.startsWith('↑');
  const isGoodDown = lowerBetter && isDown;
  const isBadUp    = lowerBetter && isUp;
  const changeBg   = (isGoodDown || (!lowerBetter && isUp)) ? 'bg-emerald-400/30' : 'bg-red-400/30';
  const changeText = (isGoodDown || (!lowerBetter && isUp)) ? 'text-emerald-100'  : 'text-red-100';
  const changeLabel = change ? change.replace('↓ ', '').replace('↑ ', '') : '';

  return (
    <div className={`${c.bg} rounded-2xl p-5 flex flex-col gap-2 shadow-sm relative`}>
      {change && (
        <span className={`absolute top-3 right-3 inline-flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-lg ${changeBg} ${changeText}`}>
          {isUp ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
          {changeLabel}
        </span>
      )}
      <span className={`text-[10px] font-semibold uppercase tracking-wider opacity-80 ${c.text}`}>{label}</span>
      <span className={`text-2xl font-bold tabular-nums ${c.text}`}>{value}</span>
      <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full self-start ${c.badge} ${c.badgeText}`}>{sub}</span>
    </div>
  );
}

function InsightNote({ text }: { text: string }) {
  return (
    <div className="mt-3 flex gap-2 items-start">
      <div className="w-1 rounded-full bg-blue-200 self-stretch mt-0.5 shrink-0" style={{ minHeight: 16 }} />
      <p className="text-xs text-gray-500 leading-relaxed">{text}</p>
    </div>
  );
}


function MetaCampaignCard({ color, title, campaign, period, type, budget, metrics, comment, badge }: {
  color: string;
  title: string;
  campaign: string;
  period?: string;
  type?: string;
  budget?: string;
  metrics: { label: string; value: string }[];
  comment: string;
  badge?: string;
}) {
  const c = colorMap[color] ?? colorMap.slate;
  return (
    <div className={`bg-white rounded-2xl border ${c.border} shadow-sm p-5 flex flex-col gap-4`}>
      <div>
        <p className={`text-[10px] font-semibold uppercase tracking-wider ${c.text} mb-1`}>{title}</p>
        <p className="text-xs font-mono text-gray-500 truncate">{campaign}</p>
        {(period || type || budget) && <p className="text-[10px] text-gray-400 mt-1">{[period, type, budget].filter(Boolean).join(' · ')}</p>}
        {badge && <span className={`inline-flex mt-2 text-[9px] font-bold px-1.5 py-0.5 rounded-md ${c.bg} ${c.text}`}>{badge}</span>}
      </div>
      <div className="grid grid-cols-3 gap-2">
        {metrics.map(m => (
          <div key={m.label} className={`${c.bg} rounded-xl px-2 py-2 flex flex-col gap-0.5`}>
            <span className="text-[9px] text-gray-400 uppercase tracking-wider font-medium leading-tight">{m.label}</span>
            <span className={`text-sm font-bold tabular-nums ${c.text}`}>{m.value}</span>
          </div>
        ))}
      </div>
      <p className="text-xs text-gray-500 leading-relaxed border-t border-gray-100 pt-3">{comment}</p>
    </div>
  );
}
