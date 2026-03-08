import { useState, useEffect } from 'react';
import { PageHeader } from '@/components/PageHeader';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { supabase } from '@/integrations/supabase/client';
import { AIRunDetailModal } from './AIRunDetailModal';
import { RefreshCw } from 'lucide-react';

interface AIRunsExplorerViewProps {
  onBack: () => void;
}

interface RunRow {
  id: string;
  session_id: string;
  status: string;
  latency_ms: number | null;
  tokens_in: number | null;
  tokens_out: number | null;
  model: string | null;
  created_at: string;
  error_code: string | null;
  pipeline_version: string;
  request_message_id: string;
  response_message_id: string | null;
}

export function AIRunsExplorerView({ onBack }: AIRunsExplorerViewProps) {
  const [runs, setRuns] = useState<RunRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [dateRange, setDateRange] = useState<'today' | '7d' | '30d'>('7d');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selectedRunId, setSelectedRunId] = useState<string | null>(null);

  useEffect(() => {
    loadRuns();
  }, [dateRange, statusFilter]);

  const loadRuns = async () => {
    setLoading(true);
    const now = new Date();
    let rangeStart: string;
    if (dateRange === 'today') rangeStart = `${now.toISOString().split('T')[0]}T00:00:00.000Z`;
    else if (dateRange === '7d') rangeStart = new Date(now.getTime() - 7 * 86400000).toISOString();
    else rangeStart = new Date(now.getTime() - 30 * 86400000).toISOString();

    let query = supabase
      .from('ai_runs')
      .select('*')
      .gte('created_at', rangeStart)
      .order('created_at', { ascending: false })
      .limit(100);

    if (statusFilter !== 'all') {
      query = query.eq('status', statusFilter);
    }

    const { data, error } = await query;
    if (error) console.error('Runs load error:', error);
    setRuns((data as RunRow[]) || []);
    setLoading(false);
  };

  const statusColor = (s: string) => {
    switch (s) {
      case 'ok': return 'bg-green-500/20 text-green-400';
      case 'blocked_policy': return 'bg-red-500/20 text-red-400';
      case 'safety_override': return 'bg-orange-500/20 text-orange-400';
      case 'error': return 'bg-destructive/20 text-destructive';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <div className="flex-1">
      <PageHeader title="Runs Explorer" subtitle="Pipeline AI" onBack={onBack} />

      <div className="px-4 space-y-4 pb-24">
        {/* Filters */}
        <div className="flex gap-2 flex-wrap">
          <Select value={dateRange} onValueChange={(v) => setDateRange(v as 'today' | '7d' | '30d')}>
            <SelectTrigger className="w-24 h-8 text-xs"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="today">Dziś</SelectItem>
              <SelectItem value="7d">7 dni</SelectItem>
              <SelectItem value="30d">30 dni</SelectItem>
            </SelectContent>
          </Select>

          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-32 h-8 text-xs"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Wszystkie</SelectItem>
              <SelectItem value="ok">OK</SelectItem>
              <SelectItem value="blocked_policy">Blocked</SelectItem>
              <SelectItem value="safety_override">Safety</SelectItem>
              <SelectItem value="error">Error</SelectItem>
            </SelectContent>
          </Select>

          <Button variant="ghost" size="sm" onClick={loadRuns} className="h-8">
            <RefreshCw className="w-3 h-3" />
          </Button>
        </div>

        {/* Runs list */}
        {loading ? (
          <div className="text-center text-muted-foreground py-12">Ładowanie...</div>
        ) : runs.length === 0 ? (
          <div className="text-center text-muted-foreground py-12">Brak runów</div>
        ) : (
          <div className="space-y-2">
            {runs.map(run => (
              <Card
                key={run.id}
                className="p-3 bg-card/50 border-gold/10 cursor-pointer hover:border-gold/30 transition-colors"
                onClick={() => setSelectedRunId(run.id)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <Badge className={`text-[10px] px-1.5 py-0 ${statusColor(run.status)}`}>
                        {run.status}
                      </Badge>
                      {run.model && (
                        <span className="text-[10px] text-muted-foreground">{run.model}</span>
                      )}
                    </div>
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      <span>{new Date(run.created_at).toLocaleString('pl')}</span>
                      {run.latency_ms && <span>{run.latency_ms}ms</span>}
                      {run.tokens_in && <span>{run.tokens_in}→{run.tokens_out}</span>}
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>

      {selectedRunId && (
        <AIRunDetailModal
          runId={selectedRunId}
          onClose={() => setSelectedRunId(null)}
        />
      )}
    </div>
  );
}
