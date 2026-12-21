import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabase';
import {
  DailyMetric,
  SourceBreakdown,
  FunnelData,
  GrowthInsight,
  MonthlyKPIData,
  MonthlyTableRow,
  DownloadMonth,
  GrowthFilters,
  MonthlySourceBreakdown,
  NewMembersMonthly,
} from '../types/growth';

const LATEST_MONTH = new Date(2026, 7, 1);

const DEC_LABEL = 'Aralık 2026 · 1–18 MTD';

function pad(n: number) { return String(n).padStart(2, '0'); }

function getMonthBounds(offsetMonths: number = 0): { start: string; end: string; name: string } {
  const y = LATEST_MONTH.getFullYear();
  const m = LATEST_MONTH.getMonth() - offsetMonths;
  const first = new Date(y, m, 1);
  const last  = new Date(y, m + 1, 0);
  const start = `${first.getFullYear()}-${pad(first.getMonth() + 1)}-01`;
  const end   = `${last.getFullYear()}-${pad(last.getMonth() + 1)}-${pad(last.getDate())}`;
  const name  = first.toLocaleString('en-US', { month: 'long' });
  return { start, end, name };
}

function sumRows(rows: DailyMetric[]) {
  return {
    totalAppDownloads: rows.reduce((s, d) => s + d.ios_downloads + d.android_downloads, 0),
    iosDownloads: rows.reduce((s, d) => s + d.ios_downloads, 0),
    androidDownloads: rows.reduce((s, d) => s + d.android_downloads, 0),
    webRegistrations: rows.reduce((s, d) => s + d.web_registrations, 0),
    totalNewUsers: rows.reduce((s, d) => s + d.ios_downloads + d.android_downloads + d.web_registrations, 0),
  };
}

export function useGrowthData(filters: GrowthFilters) {
  const [dailyMetrics, setDailyMetrics] = useState<DailyMetric[]>([]);
  const [sourceData, setSourceData] = useState<SourceBreakdown[]>([]);
  const [monthlySourceBreakdown, setMonthlySourceBreakdown] = useState<MonthlySourceBreakdown[]>([]);
  const [newMembers, setNewMembers] = useState<NewMembersMonthly[]>([]);
  const [funnelData, setFunnelData] = useState<FunnelData | null>(null);
  const [prevFunnelData, setPrevFunnelData] = useState<FunnelData | null>(null);
  const [decFunnelData, setDecFunnelData] = useState<FunnelData | null>(null);
  const [insight, setInsight] = useState<GrowthInsight | null>(null);
  const [monthlyKpis, setMonthlyKpis] = useState<MonthlyKPIData | null>(null);
  const [monthlyTable, setMonthlyTable] = useState<MonthlyTableRow[]>([]);
  const [downloadMonths, setDownloadMonths] = useState<DownloadMonth[]>([]);
  const [loading, setLoading] = useState(true);
  const [savingInsight, setSavingInsight] = useState(false);
  const [signupAvailable, setSignupAvailable] = useState(true);

  const fetchData = useCallback(async () => {
    setLoading(true);

    const curr = getMonthBounds(0);
    const prev = getMonthBounds(1);
    const twoAgo = getMonthBounds(2);
    const threeAgo = getMonthBounds(3);

    const latestEnd = new Date(2026, 7, 31);
    const last30Start = new Date(latestEnd.getTime() - 30 * 86400000).toISOString().split('T')[0];
    const todayStr = latestEnd.toISOString().split('T')[0];

    const sepStart = '2026-09-01';
    const sepEnd = '2026-09-30';
    const octStart = '2026-10-01';
    const octEnd   = '2026-10-31';
    const novStart = '2026-11-01';
    const novEnd   = '2026-11-30';
    const decStart = '2026-12-01';
    const decEnd   = '2026-12-18';

    const [
      { data: currMonthData },
      { data: prevMonthData },
      { data: twoAgoData },
      { data: threeAgoData },
      { data: sepMonthData },
      { data: dailyData },
      { data: sources },
      { data: sourcesPrev },
      { data: sourcesTwoAgo },
      { data: sourcesThreeAgo },
      { data: sourcesSep },
      { data: octMonthData },
      { data: sourcesOct },
      { data: novMonthData },
      { data: sourcesNov },
      { data: decMonthData },
      { data: sourcesDec },
      { data: insightRow },
      { data: newMembersData },
    ] = await Promise.all([
      supabase.from('growth_daily_metrics').select('*').gte('date', curr.start).lte('date', curr.end).order('date'),
      supabase.from('growth_daily_metrics').select('*').gte('date', prev.start).lte('date', prev.end).order('date'),
      supabase.from('growth_daily_metrics').select('*').gte('date', twoAgo.start).lte('date', twoAgo.end).order('date'),
      supabase.from('growth_daily_metrics').select('*').gte('date', threeAgo.start).lte('date', threeAgo.end).order('date'),
      supabase.from('growth_daily_metrics').select('*').gte('date', sepStart).lte('date', sepEnd).order('date'),
      supabase.from('growth_daily_metrics').select('*').gte('date', last30Start).lte('date', todayStr).order('date'),
      supabase.from('growth_source_breakdown').select('platform, channel, count').gte('date', curr.start).lte('date', curr.end),
      supabase.from('growth_source_breakdown').select('platform, channel, count').gte('date', prev.start).lte('date', prev.end),
      supabase.from('growth_source_breakdown').select('platform, channel, count').gte('date', twoAgo.start).lte('date', twoAgo.end),
      supabase.from('growth_source_breakdown').select('platform, channel, count').gte('date', threeAgo.start).lte('date', threeAgo.end),
      supabase.from('growth_source_breakdown').select('platform, channel, count').gte('date', sepStart).lte('date', sepEnd),
      supabase.from('growth_daily_metrics').select('*').gte('date', octStart).lte('date', octEnd).order('date'),
      supabase.from('growth_source_breakdown').select('platform, channel, count').gte('date', octStart).lte('date', octEnd),
      supabase.from('growth_daily_metrics').select('*').gte('date', novStart).lte('date', novEnd).order('date'),
      supabase.from('growth_source_breakdown').select('platform, channel, count').gte('date', novStart).lte('date', novEnd),
      supabase.from('growth_daily_metrics').select('*').gte('date', decStart).lte('date', decEnd).order('date'),
      supabase.from('growth_source_breakdown').select('platform, channel, count').gte('date', decStart).lte('date', decEnd),
      supabase.from('growth_insights').select('*').eq('period_start', curr.start).maybeSingle(),
      supabase.from('growth_new_members_monthly').select('*').order('month_start'),
    ]);

    const currRows = currMonthData ?? [];
    const prevRows = prevMonthData ?? [];
    const twoAgoRows = twoAgoData ?? [];
    const threeAgoRows = threeAgoData ?? [];
    const sepRows = sepMonthData ?? [];
    const octRows = octMonthData ?? [];
    const novRows = novMonthData ?? [];
    const decRows = decMonthData ?? [];

    setMonthlyKpis({
      currentMonth: sumRows(currRows),
      prevMonth: sumRows(prevRows),
      currentMonthName: curr.name,
      prevMonthName: prev.name,
    });

    const toTableRow = (rows: DailyMetric[], monthName: string, monthKey: string): MonthlyTableRow => {
      const s = sumRows(rows);
      return { monthName, monthKey, totalDownloads: s.totalAppDownloads, iosDownloads: s.iosDownloads, androidDownloads: s.androidDownloads, webRegistrations: s.webRegistrations };
    };
    setMonthlyTable([
      toTableRow(threeAgoRows, threeAgo.name, threeAgo.start),
      toTableRow(twoAgoRows, twoAgo.name, twoAgo.start),
      toTableRow(prevRows, prev.name, prev.start),
      toTableRow(currRows, curr.name, curr.start),
      toTableRow(sepRows, 'September', '2026-09-01'),
      toTableRow(octRows, 'October', '2026-10-01'),
      toTableRow(novRows, 'November', '2026-11-01'),
      { ...toTableRow(decRows, 'December', '2026-12-01'), partial: true, partialLabel: DEC_LABEL },
    ]);

    const toDownloadMonth = (rows: DailyMetric[], name: string): DownloadMonth => ({
      month: name,
      android: rows.reduce((s, d) => s + d.android_downloads, 0),
      ios: rows.reduce((s, d) => s + d.ios_downloads, 0),
    });
    setDownloadMonths([
      toDownloadMonth(threeAgoRows, threeAgo.name),
      toDownloadMonth(twoAgoRows, twoAgo.name),
      toDownloadMonth(prevRows, prev.name),
      toDownloadMonth(currRows, curr.name),
      toDownloadMonth(sepRows, 'September'),
      toDownloadMonth(octRows, 'October'),
      toDownloadMonth(novRows, 'November'),
      { ...toDownloadMonth(decRows, 'December'), partial: true, partialLabel: DEC_LABEL },
    ]);

    let filtered = dailyData ?? [];
    if (filters.platform !== 'all') {
      filtered = filtered.map(d => ({
        ...d,
        ios_downloads: filters.platform === 'ios' ? d.ios_downloads : 0,
        android_downloads: filters.platform === 'android' ? d.android_downloads : 0,
        web_registrations: filters.platform === 'web' ? d.web_registrations : 0,
      }));
    }
    setDailyMetrics(filtered);

    const sourceMap = new Map<string, number>();
    (sources ?? []).forEach(s => {
      const okPlatform = filters.platform === 'all' || s.platform === filters.platform;
      const okChannel = filters.channel === 'all' ||
        (filters.channel === 'paid' && s.channel === 'paid') ||
        (filters.channel === 'organic' && ['organic', 'search', 'browse', 'direct'].includes(s.channel));
      if (okPlatform && okChannel) {
        const key = `${s.platform}|${s.channel}`;
        sourceMap.set(key, (sourceMap.get(key) ?? 0) + s.count);
      }
    });
    setSourceData(
      Array.from(sourceMap.entries()).map(([key, count]) => {
        const [platform, channel] = key.split('|');
        return { platform: platform as SourceBreakdown['platform'], channel: channel as SourceBreakdown['channel'], count };
      })
    );

    const monthlySourceMonths = [
      { name: threeAgo.name, data: sourcesThreeAgo ?? [] },
      { name: twoAgo.name, data: sourcesTwoAgo ?? [] },
      { name: prev.name, data: sourcesPrev ?? [] },
      { name: curr.name, data: sources ?? [] },
      { name: 'September', data: sourcesSep ?? [] },
      { name: 'October',   data: sourcesOct ?? [] },
      { name: 'November',  data: sourcesNov ?? [] },
      { name: 'December',  data: sourcesDec ?? [] },
    ];
    const monthNames = monthlySourceMonths.map(m => m.name);

    const partialLabels: Record<string, string> = {
      September: 'Eylül 2026',
      October:   'Ekim 2026 · Final',
      November:  'Kasım 2026 · Final',
      December:  DEC_LABEL,
    };
    const androidPartialLabels: Record<string, string> = {
      September: 'Eylül 2026',
      October:   'Ekim 2026 · Final',
      November:  'Kasım 2026 · Final',
      December:  DEC_LABEL,
    };

    const buildBreakdown = (platform: 'ios' | 'android'): MonthlySourceBreakdown => {
      const channels = platform === 'ios' ? ['paid', 'search', 'browse'] : ['paid', 'search', 'browse', 'not_attributed'];
      const rows = channels.map(channel => ({
        channel,
        months: monthlySourceMonths.map(m => ({
          name: m.name,
          count: m.data.filter(r => r.platform === platform && r.channel === channel).reduce((s, r) => s + r.count, 0),
        })),
      }));
      return { platform, rows, monthNames, partialLabels: platform === 'android' ? androidPartialLabels : partialLabels };
    };

    setMonthlySourceBreakdown([buildBreakdown('ios'), buildBreakdown('android')]);
    const newMembersRows = newMembersData ?? [];
    setNewMembers(
      newMembersRows.map(r =>
        r.month_start === '2026-12-01' ? { ...r, partial: true, partialLabel: DEC_LABEL } : r
      )
    );

    if (novRows.length > 0) {
      const iosDownloads = novRows.reduce((s, d) => s + d.ios_downloads, 0);
      const androidDownloads = novRows.reduce((s, d) => s + d.android_downloads, 0);
      const totalAppDL = iosDownloads + androidDownloads;
      const novMemberRow = newMembersRows.find(r => r.month_start === '2026-11-01');
      const iosSignups = novMemberRow ? novMemberRow.ios : 0;
      const androidSignups = novMemberRow ? novMemberRow.android : 0;
      const totalSignups = iosSignups + androidSignups;
      const appSignups = totalSignups;
      const activations = Math.round(appSignups * 0.64);
      const currSignupAvailable = !!novMemberRow;

      const iosPPV = 10042;
      const androidPPV = 8143;

      setFunnelData({
        downloads: totalAppDL,
        registrations: appSignups,
        activations,
        total: { productPageViews: iosPPV + androidPPV, downloads: totalAppDL, signups: totalSignups },
        ios: { productPageViews: iosPPV, downloads: iosDownloads, signups: iosSignups },
        android: { productPageViews: androidPPV, downloads: androidDownloads, signups: androidSignups },
      });
      setSignupAvailable(currSignupAvailable);
    }

    if (octRows.length > 0) {
      const iosDownloads = octRows.reduce((s, d) => s + d.ios_downloads, 0);
      const androidDownloads = octRows.reduce((s, d) => s + d.android_downloads, 0);
      const totalAppDL = iosDownloads + androidDownloads;
      const octMemberRow = newMembersRows.find(r => r.month_start === '2026-10-01');
      const iosSignups = octMemberRow ? octMemberRow.ios : 0;
      const androidSignups = octMemberRow ? octMemberRow.android : 0;
      const totalSignups = iosSignups + androidSignups;
      const appSignups = totalSignups;
      const activations = Math.round(appSignups * 0.64);

      const iosPPV = 10019;
      const androidPPV = 6705;

      setPrevFunnelData({
        downloads: totalAppDL,
        registrations: appSignups,
        activations,
        total: { productPageViews: iosPPV + androidPPV, downloads: totalAppDL, signups: totalSignups },
        ios: { productPageViews: iosPPV, downloads: iosDownloads, signups: iosSignups },
        android: { productPageViews: androidPPV, downloads: androidDownloads, signups: androidSignups },
      });
    }

    if (decRows.length > 0) {
      const iosDownloads = decRows.reduce((s, d) => s + d.ios_downloads, 0);
      const androidDownloads = decRows.reduce((s, d) => s + d.android_downloads, 0);
      const totalAppDL = iosDownloads + androidDownloads;
      const decMemberRow = newMembersRows.find(r => r.month_start === '2026-12-01');
      const iosSignups = decMemberRow ? decMemberRow.ios : 0;
      const androidSignups = decMemberRow ? decMemberRow.android : 0;
      const totalSignups = iosSignups + androidSignups;
      const activations = Math.round(totalSignups * 0.64);

      const iosPPV = 7623;
      const androidPPV = 7191;

      setDecFunnelData({
        downloads: totalAppDL,
        registrations: totalSignups,
        activations,
        total: { productPageViews: iosPPV + androidPPV, downloads: totalAppDL, signups: totalSignups },
        ios: { productPageViews: iosPPV, downloads: iosDownloads, signups: iosSignups },
        android: { productPageViews: androidPPV, downloads: androidDownloads, signups: androidSignups },
      });
    }

    setInsight(
      insightRow ?? {
        period_start: curr.start,
        period_end: curr.end,
        growth_driver: '',
        platform_insight: '',
        paid_vs_organic_notes: '',
        anomaly: '',
      }
    );
    setLoading(false);
  }, [filters]);

  useEffect(() => { fetchData(); }, [fetchData]);

  const saveInsight = async (data: GrowthInsight) => {
    setSavingInsight(true);
    const { data: result } = await supabase
      .from('growth_insights')
      .upsert({ ...data, updated_at: new Date().toISOString() }, { onConflict: 'period_start,period_end' })
      .select()
      .maybeSingle();
    if (result) setInsight(result);
    setSavingInsight(false);
  };

  return { dailyMetrics, sourceData, monthlySourceBreakdown, newMembers, funnelData, prevFunnelData, decFunnelData, insight, monthlyKpis, monthlyTable, downloadMonths, loading, savingInsight, saveInsight, signupAvailable };
}
