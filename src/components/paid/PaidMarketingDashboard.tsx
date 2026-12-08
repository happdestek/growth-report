import { TrendingUp, TrendingDown, Minus, AlertCircle, Info } from 'lucide-react';

const GOOGLE_MONTHLY = [
  { metric: 'Cost',           subat: '₺54.719',  mart: '₺53.043',  nisan: '₺54.127,14', nisanRaw: 54127.14, mayis: '₺46.178,33', mayisRaw: 46178.33, haziran: '₺44.507,07', haziranRaw: 44507.07, temmuz: '₺54.852,49', temmuzRaw: 54852.49, agustos: '₺63.647,81', agustosRaw: 63647.81, eylul: '₺28.260,81', eylulRaw: 28260.81, ekim: '₺28.993,23', ekimRaw: 28993.23, kasim: '₺40.814,62', kasimRaw: 40814.62, lowerBetter: true },
  { metric: 'Click',          subat: '25.371',   mart: '39.817',   nisan: '56.115',     nisanRaw: 56115,    mayis: '29.863',     mayisRaw: 29863,    haziran: '23.126',    haziranRaw: 23126,   temmuz: '22.930',     temmuzRaw: 22930,    agustos: '27.437',    agustosRaw: 27437,   eylul: '23.008',     eylulRaw: 23008, ekim: '24.096', ekimRaw: 24096, kasim: '36.833', kasimRaw: 36833 },
  { metric: 'Impression',     subat: '496.920',  mart: '824.381',  nisan: '1.158.780',  nisanRaw: 1158780,  mayis: '737.090',    mayisRaw: 737090,   haziran: '462.963',   haziranRaw: 462963,  temmuz: '382.915',   temmuzRaw: 382915,   agustos: '632.051',  agustosRaw: 632051,  eylul: '447.699',    eylulRaw: 447699, ekim: '333.313', ekimRaw: 333313, kasim: '269.333', kasimRaw: 269333 },
  { metric: 'CTR',            subat: '%5,11',    mart: '%4,83',    nisan: '%4,84',      nisanRaw: 4.84,     mayis: '%4,05',      mayisRaw: 4.05,     haziran: '%5,00',     haziranRaw: 5.00,    temmuz: '%5,99',     temmuzRaw: 5.99,     agustos: '%4,34',    agustosRaw: 4.34,    eylul: '%5,14',      eylulRaw: 5.14, ekim: '%7,23', ekimRaw: 7.23, kasim: '%13,68', kasimRaw: 13.68 },
  { metric: 'Avg CPC',        subat: '₺2,16',    mart: '₺1,33',    nisan: '₺0,96',      nisanRaw: 0.96,     mayis: '₺1,55',      mayisRaw: 1.55,     haziran: '₺1,92',     haziranRaw: 1.92,    temmuz: '₺2,39',     temmuzRaw: 2.39,     agustos: '₺2,32',    agustosRaw: 2.32,    eylul: '₺1,23',      eylulRaw: 1.23, ekim: '₺1,20', ekimRaw: 1.20, kasim: '₺1,11', kasimRaw: 1.11, lowerBetter: true },
];

const META_MONTHLY = [
  { metric: 'Cost',                  subat: '₺42.568', mart: '₺46.313', nisan: '₺45.013', nisanRaw: 45013, mayis: '₺45.123', mayisRaw: 45123, haziran: '₺38.451', haziranRaw: 38451, temmuz: '₺37.067', temmuzRaw: 37067, agustos: '₺42.028', agustosRaw: 42028, eylul: '₺41.087', eylulRaw: 41087, ekim: '₺43.184', ekimRaw: 43184, kasim: '₺44.075', kasimRaw: 44075, lowerBetter: true },
  { metric: 'Total App Installs',     subat: '558', mart: '507', nisan: '699', mayis: '864', haziran: '755', temmuz: '753', agustos: '990', agustosRaw: 990, eylul: '1.884', eylulRaw: 1884, ekim: '2.297', ekimRaw: 2297, kasim: '2.067', kasimRaw: 2067 },
  { metric: 'iOS Avg CPI',            subat: '—', mart: '—', nisan: '—', mayis: '—', haziran: '—', temmuz: '—', agustos: '₺13,15', agustosRaw: 13.15, eylul: '₺13,28', eylulRaw: 13.28, ekim: '₺14,74', ekimRaw: 14.74, kasim: '₺16,73', kasimRaw: 16.73, lowerBetter: true },
  { metric: 'Android Avg CPI',        subat: '₺37,60', subatRaw: 37.60, mart: '₺45,74', martRaw: 45.74, nisan: '₺32,17', nisanRaw: 32.17, mayis: '₺27,11', mayisRaw: 27.11, haziran: '₺27,09', haziranRaw: 27.09, temmuz: '₺24,34', temmuzRaw: 24.34, agustos: '₺28,07', agustosRaw: 28.07, eylul: '₺30,39', eylulRaw: 30.39, ekim: '₺17,81', ekimRaw: 17.81, kasim: '₺20,46', kasimRaw: 20.46, lowerBetter: true },
  { metric: 'Total Clicks',            subat: '5.653', mart: '6.695', nisan: '8.415', nisanRaw: 8415, mayis: '10.625', mayisRaw: 10625, haziran: '10.410', haziranRaw: 10410, temmuz: '6.966', temmuzRaw: 6966, agustos: '8.002', agustosRaw: 8002, eylul: '7.317', eylulRaw: 7317, ekim: '10.986', ekimRaw: 10986, kasim: '13.819', kasimRaw: 13819 },
  { metric: 'Total Impressions',      subat: '840.515', mart: '885.729', nisan: '1.193.335', nisanRaw: 1193335, mayis: '1.056.189', mayisRaw: 1056189, haziran: '813.089', haziranRaw: 813089, temmuz: '933.074', temmuzRaw: 933074, agustos: '1.062.570', agustosRaw: 1062570, eylul: '885.787', eylulRaw: 885787, ekim: '747.273', ekimRaw: 747273, kasim: '912.625', kasimRaw: 912625 },
  { metric: 'Instagram Traffic CTR', subat: '%0,67', mart: '%0,76', nisan: '%0,71', nisanRaw: 0.71, mayis: '%1,01', mayisRaw: 1.01, haziran: '%1,28', haziranRaw: 1.28, temmuz: '%0,75', temmuzRaw: 0.75, agustos: '%0,75', agustosRaw: 0.75, eylul: '%4,64', eylulRaw: 4.64, ekim: '%5,54', ekimRaw: 5.54, kasim: '%6,75', kasimRaw: 6.75 },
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
    color: 'blue',
    title: 'IOS — AYIN REKLAMI',
    campaign: 'ios_Nhangidiyet_19.06',
    badge: 'Top Volume',
    metrics: [
      { label: 'Harcama', value: '₺12.608' }, { label: 'Install', value: '795' }, { label: 'CPI', value: '₺15,86' }, { label: 'CTR', value: '%0,42' }, { label: 'Status', value: 'ACTIVE' },
    ],
    comment: 'Kasım’ın en çok install getiren reklamı (795). CPI Ekim’le neredeyse aynı (₺15,75 → ₺15,86), ancak CTR %0,49’dan %0,42’ye düştü ve frekans 2,2’ye çıktı; yeni bir varyasyon hazırlanmalı.',
  },
  {
    color: 'emerald',
    title: 'ANDROID — VERİMLİLİK İYİLEŞTİ',
    campaign: 'android_hangidiyet2_19.06',
    badge: 'Improving CPI',
    metrics: [
      { label: 'Harcama', value: '₺7.924' }, { label: 'Install', value: '405' }, { label: 'CPI', value: '₺19,56' }, { label: 'CTR', value: '%0,80' }, { label: 'Status', value: 'ACTIVE' },
    ],
    comment: 'Android Hangi Diyet kreatifinin CPI’ı ₺22,94’ten ₺19,56’ya geriledi (%15 iyileşme), install hacmi 228’den 405’e çıktı.',
  },
  {
    color: 'amber',
    title: 'INSTAGRAM TRAFFIC — EN YÜKSEK CTR',
    campaign: 'instagram_traffic_idrar_23.10',
    badge: 'Highest Traffic CTR',
    metrics: [
      { label: 'Harcama', value: '₺5.960' }, { label: 'Clicks', value: '7.153' }, { label: 'CTR', value: '%6,78' }, { label: 'Profil ziyareti', value: '5.053' }, { label: 'Status', value: 'ACTIVE' },
    ],
    comment: 'İdrar yolu odaklı traffic reklamı ₺1,18 maliyetle 5.053 profil ziyareti getirdi; harcama Ekim’e göre 3,6 katına çıkmasına rağmen CTR yüksek kaldı.',
  },
  {
    color: 'rose',
    title: 'ANDROID — YORULMA TAKİBİ',
    campaign: 'android_nobetcieczane_v2_08.10',
    badge: 'Creative Fatigue Watch',
    metrics: [
      { label: 'Harcama', value: '₺9.504' }, { label: 'Install', value: '476' }, { label: 'CPI', value: '₺19,97' }, { label: 'Önceki CPI', value: '₺15,30' }, { label: 'Status', value: 'ACTIVE' },
    ],
    comment: 'Ekim’in en iyi Android kreatifi Kasım’da CPI’ı %30 artırdı (₺15,30 → ₺19,97), CTR %1,59’dan %1,34’e indi. V3 versiyonu test edilmeli. iOS versiyonu da benzer seyirde (₺13,43 → ₺15,29).',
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
          <KPICard label="Toplam Ads Harcama"     value="₺84.889,67"   sub="Kasım 2026"   color="violet"  change="↑ %17,6"  />
          <KPICard label="Google Ads Harcama"    value="₺40.814,62"   sub="Kasım 2026"   color="blue"    change="↑ %40,8" />
          <KPICard label="Meta Ads Harcama"      value="₺44.075,05"   sub="Kasım 2026"   color="rose"    change="↑ %2,1"  />
          <KPICard label="Google Ads Click"      value="36.833"       sub="Kasım 2026"   color="emerald" change="↑ %52,9" />
          <KPICard label="Google Ads Impression" value="269.333"      sub="Kasım 2026"   color="amber"   change="↓ %19,2" />
          <KPICard label="Google Ads Avg CPC"    value="₺1,11"        sub="Kasım 2026"   color="slate"   change="↓ %7,9" lowerBetter />
        </div>
        <div className="bg-slate-50 border border-slate-200 rounded-2xl px-5 py-3">
          <p className="text-sm text-slate-700 leading-relaxed">
            Kasım’da toplam reklam harcaması %17,6 artarak ₺84.890’a çıktı; artışın büyük kısmı Google Ads tarafından geldi (Anında Doktor arama kampanyasının ilk tam ayı ve Ankara Nöbetçi Eczane bütçe artışı). Google Ads tık hacmi %53 büyürken CTR %7,2’den %13,7’ye yükseldi.
          </p>
          <p className="text-sm text-slate-600 leading-relaxed mt-2">
            Meta’da harcama sabit kalırken app install %10 geriledi ve CPI’lar iOS’ta %13,5, Android’de %14,9 arttı; Nöbetçi Eczane ve Hangi Diyet kreatiflerinde yorulma sinyali var.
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
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className="mt-3 flex flex-col gap-1.5">
            {[
              'Nöbetçi Eczane İstanbul aynı bütçeyle (₺9.121) Ekim’e göre %7 daha fazla tık aldı (17.550 → 18.812), CTR %15,2’den %22,6’ya çıktı. Gösterim payı bütçe kaybı %60 — bütçe artışı ek hacim getirebilir.',
              'Ankara Nöbetçi Eczane harcaması ₺1.801’den ₺4.560’a çıktı, tık 3.931’den 14.749’a yükseldi; ₺0,31 CPC ve %32,5 CTR ile hesabın en verimli kampanyası.',
              'Anında Doktor arama kampanyası ilk tam ayında ₺11.958 harcadı, 1.101 tık ve 175 dönüşüm getirdi (₺68,33/dönüşüm). Gösterim payı %32; kaybın %68’i bütçeden.',
              'Check-Up ₺12.165 ile en çok harcayan kampanya oldu ancak dönüşüm 0. Gösterim payı %10’un altında, kaybın %80,6’sı sıralamadan. Hedef görünürlük olduğu için sıralama (Ad Rank / kalite puanı) iyileştirmesi öncelikli.',
              'iOS App Install kampanyası politika kısıtı nedeniyle Kasım’da durduruldu: ₺2.100 harcama, 33 install (₺63,64 CPI).',
              'Marka kampanyası (marka_search_happ) ilk ayında ₺911 harcadı, 242 tık; gösterim payı %31, kaybın %67’si sıralamadan.',
            ].map((t, i) => (
              <p key={i} className="text-xs text-gray-500 leading-relaxed flex gap-2 items-start"><span className="w-1 h-1 rounded-full bg-blue-300 mt-1.5 shrink-0" />{t}</p>
            ))}
          </div>

          {/* Ölçüm Notları */}
          <div className="mt-3 bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 flex gap-2 items-start">
            <Info size={13} className="text-gray-400 mt-0.5 shrink-0" />
            <div className="flex flex-col gap-1.5">
              <p className="text-[11px] text-gray-600 leading-relaxed">Google Ads dönüşümleri Ekim’de 378, Kasım’da 4.375. Artış 16 Ekim’de eklenen Yol Tarifi (Local actions) dönüşümünden kaynaklanıyor; bu iki ay arasında dönüşüm karşılaştırması yapılmamalı.</p>
              <p className="text-[11px] text-gray-500 leading-relaxed">Check-Up kampanyası için anlamlı dönüşümler (check-up sayfa trafiği, İncele tıkı, sepete ekleme) henüz Google Ads’e tanımlı değil.</p>
            </div>
          </div>

          {/* Google Ads Görünürlük */}
          <div className="mt-4 bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="px-5 py-3 border-b border-gray-100">
              <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Google Ads Görünürlük</p>
              <p className="text-[10px] text-gray-400 mt-0.5">Kasım 2026 · Gösterim payı ve kayıp kırılımı</p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100">
                    <th className="text-left px-4 py-2.5 text-[10px] font-bold text-gray-500 uppercase tracking-wider">Kampanya</th>
                    <th className="text-right px-3 py-2.5 text-[10px] font-bold text-gray-500 uppercase tracking-wider">Harcama</th>
                    <th className="text-right px-3 py-2.5 text-[10px] font-bold text-gray-500 uppercase tracking-wider">Tık</th>
                    <th className="text-right px-3 py-2.5 text-[10px] font-bold text-gray-500 uppercase tracking-wider">Search IS</th>
                    <th className="text-right px-3 py-2.5 text-[10px] font-bold text-gray-500 uppercase tracking-wider">Kayıp IS (Sıralama)</th>
                    <th className="text-right px-4 py-2.5 text-[10px] font-bold text-gray-500 uppercase tracking-wider">Kayıp IS (Bütçe)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {[
                    { k: 'Check-Up', spend: '₺12.165', clicks: '1.794', is: '<%10', rank: '%80,6', budget: '%10,0' },
                    { k: 'Anında Doktor', spend: '₺11.958', clicks: '1.101', is: '%32,0', rank: '%0', budget: '%68,0' },
                    { k: 'Nöbetçi Eczane İstanbul', spend: '₺9.121', clicks: '18.812', is: '%11,1', rank: '%28,5', budget: '%60,4' },
                    { k: 'Nöbetçi Eczane Ankara', spend: '₺4.560', clicks: '14.749', is: '<%10', rank: '%66,5', budget: '%24,5' },
                    { k: 'Marka (Happ)', spend: '₺911', clicks: '242', is: '%31,4', rank: '%66,8', budget: '%1,8' },
                  ].map(r => (
                    <tr key={r.k} className="hover:bg-gray-50/60 transition-colors">
                      <td className="px-4 py-2.5 font-medium text-gray-700">{r.k}</td>
                      <td className="px-3 py-2.5 text-right tabular-nums text-gray-600">{r.spend}</td>
                      <td className="px-3 py-2.5 text-right tabular-nums text-gray-600">{r.clicks}</td>
                      <td className="px-3 py-2.5 text-right tabular-nums text-gray-600">{r.is}</td>
                      <td className="px-3 py-2.5 text-right"><span className="font-semibold tabular-nums text-red-600">{r.rank}</span></td>
                      <td className="px-4 py-2.5 text-right"><span className="font-semibold tabular-nums text-amber-600">{r.budget}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="px-5 py-2.5 text-[10px] text-gray-400 leading-relaxed border-t border-gray-50">Kırmızı = sıralama kaybı (kalite/teklif sorunu), turuncu = bütçe kaybı (bütçe artışıyla açılır).</p>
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
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <InsightNote text="Kasım’da Meta harcaması %2 artarken toplam app install 2.297’den 2.067’ye geriledi (%10 düşüş). Karma CPI ₺16,13’ten ₺18,41’e yükseldi. Instagram Traffic tarafı ise güçlendi: profil ziyareti 2.838’den 5.078’e çıktı, ziyaret başı maliyet ₺2,16’dan ₺1,19’a düştü." />

          {/* Önemli Sinyaller */}
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="bg-rose-50 border border-rose-100 rounded-xl px-4 py-3.5">
              <p className="text-xs font-bold text-rose-700 mb-1">Install hacmi %10 düştü</p>
              <p className="text-xs text-rose-600 leading-relaxed">Meta kaynaklı app install 2.297’den 2.067’ye geriledi; aynı bütçeyle daha az install alındı.</p>
            </div>
            <div className="bg-rose-50 border border-rose-100 rounded-xl px-4 py-3.5">
              <p className="text-xs font-bold text-rose-700 mb-1">Android CPI %15 arttı</p>
              <p className="text-xs text-rose-600 leading-relaxed">Android ortalama CPI ₺17,81’den ₺20,46’ya yükseldi; en büyük artış Nöbetçi Eczane V2 kreatifinde (₺15,30 → ₺19,97).</p>
            </div>
            <div className="bg-emerald-50 border border-emerald-100 rounded-xl px-4 py-3.5">
              <p className="text-xs font-bold text-emerald-700 mb-1">Instagram Traffic verimliliği arttı</p>
              <p className="text-xs text-emerald-600 leading-relaxed">Profil ziyareti %79 arttı, ziyaret başı maliyet ₺1,19’a indi; CTR %5,54’ten %6,75’e yükseldi.</p>
            </div>
          </div>

          {/* Kasım Instagram Traffic Notu */}
          <div className="mt-3 flex gap-2 items-start">
            <div className="w-1 rounded-full bg-blue-200 self-stretch mt-0.5 shrink-0" style={{ minHeight: 16 }} />
            <div>
              <p className="text-xs text-gray-500 leading-relaxed">Instagram Traffic kampanyaları Kasım’da profil ziyaretini 2.838’den 5.078’e çıkararak ziyaret başı maliyeti ₺2,16’dan ₺1,19’a indirdi; aynı dönemde CTR %5,54’ten %6,75’e yükseldi.</p>
            </div>
          </div>

          {/* Kısa Yönetici Özeti */}
          <div className="mt-3 bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 flex gap-2.5 items-center">
            <TrendingUp size={14} className="text-slate-500 shrink-0" />
            <p className="text-xs font-medium text-slate-700">Kasım’da Meta Ads harcaması ₺44.075 ile neredeyse sabit kalırken toplam install 2.067’ye geriledi; acquisition maliyeti iOS ve Android’de yükseldi. Pozitif ayrışma Instagram Traffic tarafında gerçekleşti: verimlilik belirgin iyileşti.</p>
          </div>

          <div className="mt-3 flex gap-2.5 items-start bg-amber-50 border border-amber-200 rounded-xl px-4 py-3">
            <AlertCircle size={14} className="text-amber-500 mt-0.5 shrink-0" />
            <p className="text-xs text-amber-700 leading-relaxed">
              Uzun süredir çalışan iOS Hangidiyet kreatifinde CTR %0,49’dan %0,42’ye düştü ve frekans 2,2’ye çıktı; Ekim’in en iyi Android kreatifi Nöbetçi Eczane V2’de CPI %30 arttı (₺15,30 → ₺19,97). Her iki kreatif için de yeni varyasyonlar test edilmeli.
            </p>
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
          <KPICard label="Toplam Yükleme · Kasım 2026" value="2.067" sub="Eki 2.297 → Kas 2.067" color="emerald" change="↓ %10" />
          <KPICard label="iOS Ort. CPI" value="₺16,73" sub="Eki ₺14,74 → Kas ₺16,73" color="rose" change="↑ %13,5" lowerBetter />
          <KPICard label="Android Ort. CPI" value="₺20,46" sub="Eki ₺17,81 → Kas ₺20,46" color="blue" change="↑ %14,9" lowerBetter />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
          <KPICard label="Toplam Harcama" value="₺44.075" sub="Ekim 2026 → Kasım 2026" color="slate" change="↑ %2,1" />
          <KPICard label="Toplam Tık" value="13.819" sub="Ekim 2026 → Kasım 2026" color="emerald" change="↑ %25,8" />
          <KPICard label="Instagram Traffic CTR" value="%6,75" sub="Ekim 2026 → Kasım 2026" color="amber" change="↑ %21,8" />
        </div>
        <SectionHeader title="Meta Ads" subtitle="Öne Çıkan Kampanyalar · Kasım 2026" />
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
