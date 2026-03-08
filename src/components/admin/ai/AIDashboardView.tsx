import { useState, useEffect } from 'react';
import { PageHeader } from '@/components/PageHeader';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { supabase } from '@/integrations/supabase/client';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { Users, MessageSquare, Sparkles, ShieldAlert, Ban, AlertTriangle, Clock } from 'lucide-react';

interface AIDashboardViewProps {
  onBack: () => void;
}

interface KPIData {
  dau: number;
  wau: number;
  chatSessionsToday: number;
  generationsToday: number;
  hestiaInterventions7d: number;
  themisBlocks7d: number;
  errorRate7d: number;
  p95Latency: number;
  topGuides: Array<{ target_id: string; count: number }>;
}

interface ChartPoint {
  date: string;
  value: number;
}

export function AIDashboardView({ onBack }: AIDashboardViewProps) {
  const [range, setRange] = useState<'7d' | '30d'>('7d');
  const [kpi, setKpi] = useState<KPIData | null>(null);
  const [sessionsChart, setSessionsChart] = useState<ChartPoint[]>([]);
  const [hestiaChart, setHestiaChart] = useState<ChartPoint[]>([]);
  const [themisChart, setThemisChart] = useState<ChartPoint[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, [range]);

  const loadData = async () => {
    setLoading(true);
    const now = new Date();
    const today = now.toISOString().split('T')[0];
    const days = range === '7d' ? 7 : 30;
    const rangeStart = new Date(now.getTime() - days * 86400000).toISOString();
    const todayStart = `${today}T00:00:00.000Z`;

    try {
      // KPI queries in parallel
      const [
        dauRes, wauRes, chatTodayRes, genTodayRes,
        hestiaRes, themisRes, runsRes, topGuidesRes
      ] = await Promise.all([
        // DAU
        supabase.from('ai_sessions').select('user_id').gte('created_at', todayStart),
        // WAU
        supabase.from('ai_sessions').select('user_id').gte('created_at', new Date(now.getTime() - 7 * 86400000).toISOString()),
        // Chat sessions today
        supabase.from('ai_sessions').select('id', { count: 'exact', head: true }).eq('type', 'chat').gte('created_at', todayStart),
        // Generations today
        supabase.from('ai_sessions').select('id', { count: 'exact', head: true }).neq('type', 'chat').neq('type', 'admin').gte('created_at', todayStart),
        // Hestia 7d
        supabase.from('ai_runs').select('id', { count: 'exact', head: true }).eq('status', 'safety_override').gte('created_at', new Date(now.getTime() - 7 * 86400000).toISOString()),
        // Themis 7d
        supabase.from('ai_runs').select('id', { count: 'exact', head: true }).eq('status', 'blocked_policy').gte('created_at', new Date(now.getTime() - 7 * 86400000).toISOString()),
        // All runs 7d for error rate + p95
        supabase.from('ai_runs').select('status, latency_ms').gte('created_at', new Date(now.getTime() - 7 * 86400000).toISOString()),
        // Top guides
        supabase.from('ai_messages').select('target_id').eq('sender', 'assistant').gte('created_at', rangeStart).not('target_id', 'is', null),
      ]);

      // DAU/WAU unique
      const dauUsers = new Set((dauRes.data || []).map(r => r.user_id));
      const wauUsers = new Set((wauRes.data || []).map(r => r.user_id));

      // Error rate + P95
      const allRuns = runsRes.data || [];
      const errorCount = allRuns.filter(r => r.status === 'error').length;
      const errorRate = allRuns.length > 0 ? Math.round((errorCount / allRuns.length) * 100 * 10) / 10 : 0;
      const latencies = allRuns.map(r => r.latency_ms).filter((l): l is number => l !== null).sort((a, b) => a - b);
      const p95 = latencies.length > 0 ? latencies[Math.floor(latencies.length * 0.95)] : 0;

      // Top guides
      const guideCounts: Record<string, number> = {};
      (topGuidesRes.data || []).forEach(m => {
        if (m.target_id) guideCounts[m.target_id] = (guideCounts[m.target_id] || 0) + 1;
      });
      const topGuides = Object.entries(guideCounts)
        .map(([target_id, count]) => ({ target_id, count }))
        .sort((a, b) => b.count - a.count)
        .slice(0, 9);

      setKpi({
        dau: dauUsers.size,
        wau: wauUsers.size,
        chatSessionsToday: chatTodayRes.count || 0,
        generationsToday: genTodayRes.count || 0,
        hestiaInterventions7d: hestiaRes.count || 0,
        themisBlocks7d: themisRes.count || 0,
        errorRate7d: errorRate,
        p95Latency: p95,
        topGuides,
      });

      // Charts
      await loadCharts(days, rangeStart);
    } catch (err) {
      console.error('Dashboard load error:', err);
    } finally {
      setLoading(false);
    }
  };

  const loadCharts = async (days: number, rangeStart: string) => {
    const [sessionsRes, runsRes] = await Promise.all([
      supabase.from('ai_sessions').select('created_at').gte('created_at', rangeStart),
      supabase.from('ai_runs').select('created_at, status').gte('created_at', rangeStart),
    ]);

    const sessionsByDay: Record<string, number> = {};
    const hestiaByDay: Record<string, number> = {};
    const themisByDay: Record<string, number> = {};

    // Init days
    for (let i = 0; i < days; i++) {
      const d = new Date(Date.now() - (days - 1 - i) * 86400000).toISOString().split('T')[0];
      sessionsByDay[d] = 0;
      hestiaByDay[d] = 0;
      themisByDay[d] = 0;
    }

    (sessionsRes.data || []).forEach(s => {
      const d = s.created_at.split('T')[0];
      if (sessionsByDay[d] !== undefined) sessionsByDay[d]++;
    });

    (runsRes.data || []).forEach(r => {
      const d = r.created_at.split('T')[0];
      if (r.status === 'safety_override' && hestiaByDay[d] !== undefined) hestiaByDay[d]++;
      if (r.status === 'blocked_policy' && themisByDay[d] !== undefined) themisByDay[d]++;
    });

    setSessionsChart(Object.entries(sessionsByDay).map(([date, value]) => ({ date: date.slice(5), value })));
    setHestiaChart(Object.entries(hestiaByDay).map(([date, value]) => ({ date: date.slice(5), value })));
    setThemisChart(Object.entries(themisByDay).map(([date, value]) => ({ date: date.slice(5), value })));
  };

  const GUIDE_NAMES: Record<string, string> = {
    concise: 'Elena', wise_warm: 'Kazimierz', mystical_sage: 'Aureliusz',
    empathic_reader: 'Magdalena', psychologist: 'Aleksander', practical: 'Tomasz',
    analyst: 'Wiktor', mystic_woman: 'Izabela', modern_oracle: 'Natalia',
  };

  return (
    <div className="flex-1">
      <PageHeader
        title="AI Overview"
        subtitle="Przegląd AI Gateway"
        onBack={onBack}
        rightContent={
          <div className="flex gap-1">
            <Button variant={range === '7d' ? 'default' : 'ghost'} size="sm" onClick={() => setRange('7d')} className="text-xs h-7 px-2">7d</Button>
            <Button variant={range === '30d' ? 'default' : 'ghost'} size="sm" onClick={() => setRange('30d')} className="text-xs h-7 px-2">30d</Button>
          </div>
        }
      />

      <div className="px-4 space-y-4 pb-24">
        {loading ? (
          <div className="text-center text-muted-foreground py-12">Ładowanie...</div>
        ) : kpi ? (
          <>
            {/* KPI Grid */}
            <div className="grid grid-cols-2 gap-3">
              <KPICard icon={<Users className="w-4 h-4" />} label="DAU" value={kpi.dau} color="text-green-400" />
              <KPICard icon={<Users className="w-4 h-4" />} label="WAU" value={kpi.wau} color="text-blue-400" />
              <KPICard icon={<MessageSquare className="w-4 h-4" />} label="Czaty dziś" value={kpi.chatSessionsToday} color="text-gold" />
              <KPICard icon={<Sparkles className="w-4 h-4" />} label="Generacje dziś" value={kpi.generationsToday} color="text-purple-400" />
              <KPICard icon={<ShieldAlert className="w-4 h-4" />} label="Hestia 7d" value={kpi.hestiaInterventions7d} color="text-orange-400" />
              <KPICard icon={<Ban className="w-4 h-4" />} label="Themis 7d" value={kpi.themisBlocks7d} color="text-red-400" />
              <KPICard icon={<AlertTriangle className="w-4 h-4" />} label="Error rate 7d" value={`${kpi.errorRate7d}%`} color="text-destructive" />
              <KPICard icon={<Clock className="w-4 h-4" />} label="P95 latency" value={`${kpi.p95Latency}ms`} color="text-cyan-400" />
            </div>

            {/* Top Guides */}
            {kpi.topGuides.length > 0 && (
              <Card className="p-4 bg-card/50 border-gold/10">
                <h3 className="text-sm font-display text-foreground mb-3">Top przewodnicy ({range})</h3>
                <div className="space-y-2">
                  {kpi.topGuides.map((g, i) => (
                    <div key={g.target_id} className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">
                        {i + 1}. {GUIDE_NAMES[g.target_id] || g.target_id}
                      </span>
                      <Badge variant="outline" className="text-gold border-gold/30">{g.count}</Badge>
                    </div>
                  ))}
                </div>
              </Card>
            )}

            {/* Charts */}
            <ChartCard title="Sesje dzienne" data={sessionsChart} color="hsl(var(--gold))" />
            <ChartCard title="Interwencje Hestii" data={hestiaChart} color="hsl(30, 90%, 55%)" />
            <ChartCard title="Blokady Themis" data={themisChart} color="hsl(0, 80%, 55%)" />
          </>
        ) : (
          <div className="text-center text-muted-foreground py-12">Brak danych</div>
        )}
      </div>
    </div>
  );
}

function KPICard({ icon, label, value, color }: { icon: React.ReactNode; label: string; value: string | number; color: string }) {
  return (
    <Card className="p-3 bg-card/50 border-gold/10">
      <div className="flex items-center gap-2 mb-1">
        <span className={color}>{icon}</span>
        <span className="text-xs text-muted-foreground">{label}</span>
      </div>
      <div className="text-xl font-display text-foreground">{value}</div>
    </Card>
  );
}

function ChartCard({ title, data, color }: { title: string; data: ChartPoint[]; color: string }) {
  return (
    <Card className="p-4 bg-card/50 border-gold/10">
      <h3 className="text-sm font-display text-foreground mb-3">{title}</h3>
      <div className="h-32">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <XAxis dataKey="date" tick={{ fontSize: 10, fill: 'hsl(var(--muted-foreground))' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 10, fill: 'hsl(var(--muted-foreground))' }} axisLine={false} tickLine={false} width={30} />
            <Tooltip
              contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: 8, fontSize: 12 }}
              labelStyle={{ color: 'hsl(var(--foreground))' }}
            />
            <Area type="monotone" dataKey="value" stroke={color} fill={color} fillOpacity={0.15} strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
