import { TrendingUp, TrendingDown, Star, AlertTriangle, Apple, Bot, Minus } from 'lucide-react';

interface KeywordRankRow {
  keyword: string;
  volume?: number;
  prev: number;
  current: number;
  change: number;
}

interface ASOKpiCard {
  label: string;
  value: string | number;
}

function KpiCard({ label, value, highlight = false }: ASOKpiCard & { highlight?: boolean }) {
  return (
    <div className={`rounded-xl px-4 py-3.5 flex flex-col gap-1 ${highlight ? 'bg-blue-50 border border-blue-100' : 'bg-gray-50 border border-gray-100'}`}>
      <span className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider leading-none">{label}</span>
      <span className={`text-2xl font-bold leading-tight ${highlight ? 'text-blue-700' : 'text-gray-800'}`}>{value}</span>
    </div>
  );
}

function InsightNote({ text, color = 'blue' }: { text: string; color?: 'blue' | 'amber' | 'emerald' }) {
  const styles = {
    blue: 'bg-blue-50 border-blue-200 text-blue-800',
    amber: 'bg-amber-50 border-amber-200 text-amber-800',
    emerald: 'bg-emerald-50 border-emerald-200 text-emerald-800',
  };
  return (
    <p className={`text-xs rounded-lg px-3 py-2.5 border font-medium leading-relaxed ${styles[color]}`}>
      {text}
    </p>
  );
}

function TopKeywordsTable({ title, rows, insight }: { title: string; rows: KeywordRankRow[]; insight: string; showVolume?: boolean }) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center gap-2">
        <Star size={13} className="text-emerald-500" />
        <h4 className="text-sm font-semibold text-gray-700">{title}</h4>
      </div>
      <div className="rounded-xl border border-gray-100 overflow-hidden">
        <table className="w-full text-xs">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-100">
              <th className="text-left px-3 py-2.5 font-semibold text-gray-400 uppercase tracking-wider">Keyword</th>
              <th className="text-right px-3 py-2.5 font-semibold text-gray-400 uppercase tracking-wider">Önceki</th>
              <th className="text-right px-3 py-2.5 font-semibold text-gray-400 uppercase tracking-wider">Değişim</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {rows.map(r => (
              <tr key={r.keyword} className="hover:bg-gray-50/60 transition-colors">
                <td className="px-3 py-2.5">
                  <div className="flex items-center gap-2">
                    <span className={`inline-flex items-center justify-center min-w-[2rem] h-6 rounded-md font-bold text-xs tabular-nums ${r.current <= 3 ? 'bg-emerald-100 text-emerald-700' : r.current <= 10 ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-600'}`}>
                      #{r.current}
                    </span>
                    <span className="font-medium text-gray-700">{r.keyword}</span>
                  </div>
                </td>
                <td className="px-3 py-2.5 text-right text-gray-400 tabular-nums">{r.prev}</td>
                <td className="px-3 py-2.5 text-right">
                  <span className={`inline-flex items-center gap-0.5 font-bold tabular-nums ${r.change > 0 ? 'text-emerald-600' : r.change < 0 ? 'text-red-500' : 'text-gray-400'}`}>
                    {r.change > 0 ? <TrendingUp size={10} /> : r.change < 0 ? <TrendingDown size={10} /> : null}
                    {r.change > 0 ? '+' : ''}{r.change}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <InsightNote text={insight} color="emerald" />
    </div>
  );
}

function RisingKeywordsTable({ title, rows, insight, isWatchlist = false, isStable = false, showVolume = false }: { title: string; rows: KeywordRankRow[]; insight: string; isWatchlist?: boolean; isStable?: boolean; showVolume?: boolean }) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center gap-2">
        {isWatchlist ? (
          <AlertTriangle size={13} className="text-amber-500" />
        ) : isStable ? (
          <Minus size={13} className="text-blue-400" />
        ) : (
          <TrendingUp size={13} className="text-emerald-500" />
        )}
        <h4 className="text-sm font-semibold text-gray-700">{title}</h4>
      </div>
      <div className="rounded-xl border border-gray-100 overflow-hidden">
        <table className="w-full text-xs">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-100">
              <th className="text-left px-3 py-2.5 font-semibold text-gray-400 uppercase tracking-wider">Keyword</th>
              {showVolume && <th className="text-right px-3 py-2.5 font-semibold text-gray-400 uppercase tracking-wider">Volume</th>}
              <th className="text-right px-3 py-2.5 font-semibold text-gray-400 uppercase tracking-wider">Önceki</th>
              <th className="text-right px-3 py-2.5 font-semibold text-gray-400 uppercase tracking-wider">Güncel</th>
              <th className="text-right px-3 py-2.5 font-semibold text-gray-400 uppercase tracking-wider">Değişim</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {rows.map(r => (
              <tr key={r.keyword} className="hover:bg-gray-50/60 transition-colors">
                <td className="px-3 py-2.5 font-medium text-gray-700">{r.keyword}</td>
                {showVolume && <td className="px-3 py-2.5 text-right text-gray-400 tabular-nums">{r.volume ?? '—'}</td>}
                <td className="px-3 py-2.5 text-right text-gray-400 tabular-nums">{r.prev === -1 ? <span className="text-gray-300">—</span> : r.prev}</td>
                <td className="px-3 py-2.5 text-right font-semibold tabular-nums">
                  {r.current === -1
                    ? <span className="text-[9px] font-bold text-red-400 bg-red-50 px-1.5 py-0.5 rounded-full">unranked</span>
                    : <span className="text-gray-700">{r.current}</span>
                  }
                </td>
                <td className="px-3 py-2.5 text-right">
                  {r.current === -1 ? (
                    <span className="inline-flex items-center gap-0.5 font-bold text-red-400"><TrendingDown size={10} />—</span>
                  ) : r.prev === -1 ? (
                    <span className="inline-flex items-center gap-0.5 font-bold text-emerald-600 text-[10px] bg-emerald-50 px-1.5 py-0.5 rounded-full">YENİ</span>
                  ) : (
                    <span className={`inline-flex items-center gap-0.5 font-bold tabular-nums ${r.change > 0 ? 'text-emerald-600' : r.change < 0 ? 'text-red-500' : 'text-gray-400'}`}>
                      {r.change > 0 ? <TrendingUp size={10} /> : r.change < 0 ? <TrendingDown size={10} /> : null}
                      {r.change > 0 ? '+' : ''}{r.change}
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <InsightNote text={insight} color={isWatchlist ? 'amber' : isStable ? 'emerald' : 'blue'} />
    </div>
  );
}

// App Store keyword snapshot: 01/12/2026 → 07/12/2026
const APP_STORE_KPIS: ASOKpiCard[] = [
  { label: 'Top 1 Rankings', value: 0 },
  { label: 'Top 10 Rankings', value: 5 },
  { label: 'Top 30 Rankings', value: 5 },
  { label: 'Top 100 Rankings', value: 8 },
  { label: 'Ortalama Puan', value: '4.64' },
];

const APP_STORE_TOP: KeywordRankRow[] = [
  { keyword: 'check up',          volume: 5,  prev: 1,  current: 2,  change: -1 },
  { keyword: 'checkup',           volume: 5,  prev: 2,  current: 2,  change: 0  },
  { keyword: 'evde doktor',       volume: 9,  prev: 2,  current: 2,  change: 0  },
  { keyword: 'online muayene',    volume: 9,  prev: 4,  current: 5,  change: -1 },
  { keyword: 'medical park',      volume: 52, prev: 6,  current: 6,  change: 0  },
  { keyword: 'check-up',          volume: 5,  prev: 8,  current: 11, change: -3 },
];

const APP_STORE_RISING: KeywordRankRow[] = [
  { keyword: 'park',              volume: 30, prev: 210, current: 157, change: 53 },
  { keyword: 'kan alma',          volume: 8,  prev: 105, current: 89,  change: 16 },
];

const APP_STORE_NEW: KeywordRankRow[] = [
  { keyword: 'psikolog',          volume: 26, prev: -1, current: 113, change: 0 },
];

const APP_STORE_WATCHLIST: KeywordRankRow[] = [
  { keyword: 'medical',           volume: 5,  prev: 29,  current: 241, change: -212 },
  { keyword: 'diyetisyen',        volume: 15, prev: 46,  current: 204, change: -158 },
  { keyword: 'hemşire',           volume: 12, prev: 74,  current: 223, change: -149 },
  { keyword: 'terapi',            volume: 19, prev: 33,  current: 138, change: -105 },
  { keyword: 'sağlık uygulaması', volume: 5,  prev: 53,  current: 109, change: -56  },
  { keyword: 'neyim var',         volume: 11, prev: 30,  current: 81,  change: -51  },
  { keyword: 'nöbetçi eczane',    volume: 5,  prev: 105, current: 151, change: -46  },
  { keyword: 'hizmet',            volume: 5,  prev: 163, current: 188, change: -25  },
  { keyword: 'online diyetisyen', volume: 5,  prev: 16,  current: 34,  change: -18  },
  { keyword: 'online terapi',     volume: 15, prev: 11,  current: 28,  change: -17  },
  { keyword: 'online psikolog',   volume: 5,  prev: 17,  current: 33,  change: -16  },
  { keyword: 'doktor',            volume: 23, prev: 108, current: 118, change: -10  },
];

// Google Play keyword snapshot: 01/12/2026 → 07/12/2026
const PLAY_STORE_KPIS: ASOKpiCard[] = [
  { label: 'Top 1 Rankings',      value: 1    },
  { label: 'Top 10 Rankings',     value: 3    },
  { label: 'Top 30 Rankings',     value: 3    },
  { label: 'Top 100 Rankings',    value: 5    },
  { label: 'Ortalama Puan',       value: '4.80' },
  { label: 'Yeni Değerlendirme',  value: 11   },
];

const PLAY_STORE_TOP: KeywordRankRow[] = [
  { keyword: 'evde doktor', volume: 9,  prev: 1, current: 1, change: 0 },
  { keyword: 'happ',        volume: 39, prev: 3, current: 3, change: 0 },
  { keyword: 'evde sağlık', volume: 5,  prev: 8, current: 8, change: 0 },
];

const PLAY_STORE_RISING: KeywordRankRow[] = [
  { keyword: 'online doktor',   volume: 5,  prev: 160, current: 140, change: 20 },
  { keyword: 'randevu',         volume: 24, prev: 185, current: 181, change: 4  },
  { keyword: 'dijital sağlık',  volume: 9,  prev: 92,  current: 89,  change: 3  },
  { keyword: 'nöbetçi eczane',  volume: 5,  prev: 95,  current: 92,  change: 3  },
];

const PLAY_STORE_NEW: KeywordRankRow[] = [
  { keyword: 'görüntülü doktor görüşmesi', volume: 8, prev: -1, current: 111, change: 0  },
  { keyword: 'doktor randevusu',           volume: 5, prev: -1, current: 188, change: 0  },
];

const PLAY_STORE_STABLE: KeywordRankRow[] = [
  { keyword: 'evde doktor', volume: 9,  prev: 1,   current: 1,   change: 0 },
  { keyword: 'happ',        volume: 39, prev: 3,   current: 3,   change: 0 },
  { keyword: 'evde sağlık', volume: 5,  prev: 8,   current: 8,   change: 0 },
];

const PLAY_STORE_WATCHLIST: KeywordRankRow[] = [
  { keyword: 'doktor randevusu al', volume: 8,  prev: 75,  current: 154, change: -79 },
  { keyword: 'online muayene',      volume: 9,  prev: 104, current: 109, change: -5  },
  { keyword: 'online diyetisyen',   volume: 5,  prev: 192, current: 197, change: -5  },
  { keyword: 'hastane',             volume: 22, prev: 122, current: 124, change: -2  },
];

function StoreSection({
  store,
  kpis,
  note,
  topRows,
  topInsight,
  risingRows,
  risingInsight,
  stableRows,
  stableInsight,
  newRows,
  newInsight,
  watchlistRows,
  watchlistInsight,
  risingTitle,
  dateLabel,
}: {
  store: 'appstore' | 'playstore';
  kpis: ASOKpiCard[];
  note: string;
  topRows: KeywordRankRow[];
  topInsight: string;
  risingRows: KeywordRankRow[];
  risingInsight: string;
  stableRows?: KeywordRankRow[];
  stableInsight?: string;
  newRows?: KeywordRankRow[];
  newInsight?: string;
  watchlistRows: KeywordRankRow[];
  watchlistInsight: string;
  risingTitle: string;
  dateLabel?: string;
}) {
  const isApp = store === 'appstore';
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 flex flex-col gap-5">
      <div className="flex items-center gap-3 pb-1 border-b border-gray-100">
        <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${isApp ? 'bg-slate-800' : 'bg-emerald-600'}`}>
          {isApp ? <Apple size={16} className="text-white" /> : <Bot size={16} className="text-white" />}
        </div>
        <div>
          <h3 className="text-sm font-bold text-gray-900">{isApp ? 'App Store' : 'Play Store'} Keyword Performance</h3>
          <p className="text-[11px] text-gray-400">
            {isApp ? (
              <span className="inline-flex items-center gap-1.5">
                ASO görünürlük analizi
                <span className="bg-amber-100 text-amber-700 font-semibold px-1.5 py-0.5 rounded text-[10px]">{dateLabel ?? '10 Ağustos 2026'}</span>
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5">
                ASO görünürlük analizi
                <span className="bg-amber-100 text-amber-700 font-semibold px-1.5 py-0.5 rounded text-[10px]">{dateLabel ?? '10 Ağustos 2026'}</span>
              </span>
            )}
          </p>
        </div>
      </div>

      <div className={`grid gap-3 ${isApp ? 'grid-cols-3 sm:grid-cols-4 lg:grid-cols-7' : 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-6'}`}>
        {kpis.map(k => (
          <KpiCard key={k.label} label={k.label} value={k.value} highlight={k.label.includes('Rating') || k.label.includes('Puan')} />
        ))}
      </div>

      <InsightNote text={note} color="blue" />

      <div className={`grid gap-5 ${isApp ? 'grid-cols-1 lg:grid-cols-[220px_1fr]' : 'grid-cols-1 lg:grid-cols-[240px_1fr]'}`}>
        <TopKeywordsTable
          title="En Güçlü Keyword'ler"
          rows={topRows}
          insight={topInsight}
        />
        <div className="flex flex-col gap-5">
          <RisingKeywordsTable
            title={risingTitle}
            rows={risingRows}
            insight={risingInsight}
            showVolume
          />
          {stableRows && stableRows.length > 0 && (
            <RisingKeywordsTable
              title="Stabil / Güçlü Keyword'ler"
              rows={stableRows}
              insight={stableInsight ?? ''}
              isStable
              showVolume
            />
          )}
          {newRows && newRows.length > 0 && (
            <RisingKeywordsTable
              title="Yeni Görünürlük Kazanımları"
              rows={newRows}
              insight={newInsight ?? ''}
              showVolume
            />
          )}
          <RisingKeywordsTable
            title="Yakından Takip Edilmesi Gereken Keyword'ler"
            rows={watchlistRows}
            insight={watchlistInsight}
            isWatchlist
            showVolume
          />
        </div>
      </div>
    </div>
  );
}

function ASOInsightBox() {
  return null;
}

export default function ASOSection() {
  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center gap-2 pt-1">
        <div className="h-px flex-1 bg-gray-200" />
        <span className="text-xs font-bold text-gray-400 uppercase tracking-widest px-3">App Store Optimizasyonu</span>
        <div className="h-px flex-1 bg-gray-200" />
      </div>

      <StoreSection
        store="appstore"
        kpis={APP_STORE_KPIS}
        note="7 Aralık itibarıyla iOS ASO tarafında core keyword görünürlüğü korunurken generic ve servis bazlı sorgularda belirgin volatilite görüldü. 'check up', 'checkup' ve 'evde doktor' #2 seviyesinde kalırken 'medical park' #6 pozisyonunu korudu. Haftanın en güçlü pozitif hareketleri 'park' +53 ve 'kan alma' +16 oldu. 'psikolog' keyword’ü de yeniden sıralamaya girerek #113’e ulaştı. En sert kayıplar 'medical' -212, 'diyetisyen' -158, 'hemşire' -149 ve 'terapi' -105 keyword’lerinde gerçekleşti. App Store’da ana Happ Health hizmet keyword’leri güçlü pozisyonlarını büyük ölçüde koruyor; ancak 1–7 Aralık haftasında generic sağlık ve uzmanlık keyword’lerinde önemli görünürlük kayıpları oluştu. Özellikle diyetisyen, hemşire, terapi ve medical keyword’lerindeki sert düşüşlerin bir sonraki haftalık snapshot’ta devam edip etmediği yakından takip edilmeli. Core Check-Up görünürlüğü halen güçlü olsa da 'check-up' keyword’ünün #11’e gerilemesi Top 10 görünürlüğü açısından watchlist’e alınmalı."
        topRows={APP_STORE_TOP}
        topInsight="App Store tarafında ana hizmet keyword’leri güçlü konumunu büyük ölçüde koruyor. 'check up', 'checkup' ve 'evde doktor' #2 seviyesinde; 'online muayene' #5 ve 'medical park' #6 seviyesinde. 'check-up' keyword’ü #8’den #11’e gerileyerek Top 10 dışında kaldı."
        risingRows={APP_STORE_RISING}
        risingInsight="Haftanın en güçlü pozitif hareketi 'park' keyword’ünde gerçekleşti; #210’dan #157’ye yükseldi. 'kan alma' 16 sıra kazanırken 'psikolog' yeniden sıralamaya girerek #113 oldu."
        newRows={APP_STORE_NEW}
        newInsight="'psikolog' Unranked’ten #113’e yükselerek yeniden sıralamaya girdi."
        watchlistRows={APP_STORE_WATCHLIST}
        watchlistInsight="En sert kayıplar 'medical' -212, 'diyetisyen' -158, 'hemşire' -149 ve 'terapi' -105 keyword’lerinde gerçekleşti. Bu kayıpların kalıcı olup olmadığı bir sonraki takipte öncelikli izleme alanı."
        risingTitle="Yükselen Keyword'ler (01/12 → 07/12/2026)"
        dateLabel="07/12/2026"
      />

      <StoreSection
        store="playstore"
        kpis={PLAY_STORE_KPIS}
        note="7 Aralık itibarıyla Google Play ASO tarafında core visibility güçlü ve stabil kalmaya devam ediyor. 'evde doktor' #1, 'happ' #3 ve 'evde sağlık' #8 pozisyonlarını korudu. Haftanın en güçlü pozitif hareketi 'online doktor' keyword’ünde gerçekleşti; 20 sıra yükselerek #140’a ulaştı. 'görüntülü doktor görüşmesi' #111 ve 'doktor randevusu' #188 ile yeniden sıralamaya girdi. En önemli negatif hareket 'doktor randevusu al' keyword’ünde görüldü; #75’ten #154’e gerileyerek 79 sıra kaybetti. Google Play tarafında ana marka ve Evde Sağlık keyword’leri güçlü konumunu koruyor. Core keyword görünürlüğünde bu hafta önemli bir bozulma bulunmuyor. Doktor/randevu kümesinde ise performans ayrışıyor: 'online doktor' yükselirken iki yeni keyword sıralamaya girdi; buna karşılık 'doktor randevusu al' ciddi görünürlük kaybetti. 'doktor randevusu al' keyword’ündeki -79 sıra hareketi tek haftalık snapshot olduğu için bir sonraki ölçümde tekrar kontrol edilmeli."
        topRows={PLAY_STORE_TOP}
        topInsight="Google Play tarafında core keyword görünürlüğü güçlü ve stabil. 'evde doktor' #1, 'happ' #3 ve 'evde sağlık' #8 pozisyonlarını korudu."
        risingRows={PLAY_STORE_RISING}
        risingInsight="Haftanın en güçlü yükselişi 'online doktor' keyword’ünde gerçekleşti; #160’tan #140’a çıkarak 20 sıra kazandı. 'görüntülü doktor görüşmesi' ve 'doktor randevusu' keyword’leri yeniden sıralamaya girdi."
        stableRows={PLAY_STORE_STABLE}
        stableInsight="Stabil kalan core keyword'ler: 'evde doktor' #1, 'happ' #3 ve 'evde sağlık' #8 seviyesini korudu."
        newRows={PLAY_STORE_NEW}
        newInsight="'görüntülü doktor görüşmesi' Unranked’ten #111’e ve 'doktor randevusu' Unranked’ten #188’e yükselerek yeniden sıralamaya girdi."
        watchlistRows={PLAY_STORE_WATCHLIST}
        watchlistInsight="En kritik görünürlük kaybı 'doktor randevusu al' keyword’ünde görüldü; #75’ten #154’e gerileyerek 79 sıra kaybetti. 'online muayene' ve 'online diyetisyen' -5’er sıra sınırlı gerilerken 'hastane' -2 ile neredeyse stabil kaldı."
        risingTitle="Yükselen Keyword'ler (01/12 → 07/12/2026)"
        dateLabel="07/12/2026"
      />

      <ASOInsightBox />
    </div>
  );
}
