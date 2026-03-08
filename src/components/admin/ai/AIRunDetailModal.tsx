import { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { supabase } from '@/integrations/supabase/client';
import { Play, Flag, Clock, CheckCircle, XCircle, AlertTriangle } from 'lucide-react';
import { toast } from 'sonner';

interface AIRunDetailModalProps {
  runId: string;
  onClose: () => void;
}

interface RunDetail {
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

interface Message {
  id: string;
  sender: string;
  content: string;
  target_id: string | null;
  created_at: string;
}

interface Step {
  id: string;
  step: string;
  status: string;
  latency_ms: number | null;
  data: Record<string, unknown>;
}

export function AIRunDetailModal({ runId, onClose }: AIRunDetailModalProps) {
  const [run, setRun] = useState<RunDetail | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [steps, setSteps] = useState<Step[]>([]);
  const [loading, setLoading] = useState(true);
  const [replaying, setReplaying] = useState(false);
  const [replayResult, setReplayResult] = useState<string | null>(null);
  const [reportOpen, setReportOpen] = useState(false);
  const [reportReason, setReportReason] = useState('');
  const [reportMsgId, setReportMsgId] = useState<string | null>(null);

  useEffect(() => {
    loadDetail();
  }, [runId]);

  const loadDetail = async () => {
    setLoading(true);
    const [runRes, stepsRes] = await Promise.all([
      supabase.from('ai_runs').select('*').eq('id', runId).single(),
      supabase.from('ai_run_steps').select('*').eq('run_id', runId).order('created_at', { ascending: true }),
    ]);

    if (runRes.data) {
      const r = runRes.data as RunDetail;
      setRun(r);

      // Load messages
      const msgIds = [r.request_message_id, r.response_message_id].filter(Boolean) as string[];
      if (msgIds.length > 0) {
        const { data: msgs } = await supabase.from('ai_messages').select('*').in('id', msgIds);
        setMessages((msgs as Message[]) || []);
      }
    }

    setSteps((stepsRes.data as Step[]) || []);
    setLoading(false);
  };

  const handleReplay = async () => {
    if (!run) return;
    const reqMsg = messages.find(m => m.id === run.request_message_id);
    if (!reqMsg) return;

    setReplaying(true);
    try {
      const { data, error } = await supabase.functions.invoke('ai-chat', {
        body: {
          session_id: null,
          target_id: reqMsg.target_id || 'modern_oracle',
          message: reqMsg.content,
          actor: 'admin',
          context: { mode: 'admin', dry_run: true },
          client_meta: { app_version: 'admin-replay', locale: 'pl', timezone: 'Europe/Warsaw' },
        },
      });

      if (error) throw error;
      setReplayResult(data?.answer || 'Brak odpowiedzi');
    } catch (err) {
      console.error('Replay error:', err);
      toast.error('Replay nie powiódł się');
    } finally {
      setReplaying(false);
    }
  };

  const handleReport = async () => {
    if (!reportMsgId || !reportReason.trim()) return;
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    await supabase.from('ai_message_feedback').insert({
      message_id: reportMsgId,
      user_id: user.id,
      rating: -1,
      reason: `[ADMIN REPORT] ${reportReason} (run: ${runId})`,
    });

    toast.success('Zgłoszenie zapisane');
    setReportOpen(false);
    setReportReason('');
    setReportMsgId(null);
  };

  const stepIcon = (status: string) => {
    if (status === 'ok' || status === 'skipped') return <CheckCircle className="w-3 h-3 text-green-400" />;
    if (status === 'blocked' || status === 'hard_block') return <XCircle className="w-3 h-3 text-red-400" />;
    if (status === 'error') return <AlertTriangle className="w-3 h-3 text-destructive" />;
    return <Clock className="w-3 h-3 text-muted-foreground" />;
  };

  return (
    <Dialog open={true} onOpenChange={() => onClose()}>
      <DialogContent className="max-w-lg max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-sm font-display">Run Detail</DialogTitle>
        </DialogHeader>

        {loading ? (
          <div className="text-center text-muted-foreground py-8">Ładowanie...</div>
        ) : run ? (
          <div className="space-y-4">
            {/* Run info */}
            <div className="flex items-center gap-2 flex-wrap">
              <Badge variant="outline">{run.status}</Badge>
              {run.model && <Badge variant="secondary" className="text-[10px]">{run.model}</Badge>}
              {run.latency_ms && <span className="text-xs text-muted-foreground">{run.latency_ms}ms</span>}
              <span className="text-xs text-muted-foreground">{new Date(run.created_at).toLocaleString('pl')}</span>
            </div>

            {/* Messages */}
            <div className="space-y-2">
              <h4 className="text-xs font-semibold text-muted-foreground uppercase">Wiadomości</h4>
              {messages.map(msg => (
                <Card key={msg.id} className={`p-3 text-sm ${msg.sender === 'user' ? 'bg-gold/5 border-gold/20' : 'bg-card/50 border-border'}`}>
                  <div className="flex items-center justify-between mb-1">
                    <Badge variant="outline" className="text-[10px]">{msg.sender}</Badge>
                    {msg.sender === 'user' && (
                      <Button variant="ghost" size="sm" className="h-6 text-[10px]" onClick={() => { setReportMsgId(msg.id); setReportOpen(true); }}>
                        <Flag className="w-3 h-3 mr-1" /> Zgłoś
                      </Button>
                    )}
                  </div>
                  <p className="text-xs text-foreground whitespace-pre-wrap">{msg.content.slice(0, 500)}{msg.content.length > 500 ? '...' : ''}</p>
                </Card>
              ))}
            </div>

            {/* Pipeline Steps */}
            <div className="space-y-1">
              <h4 className="text-xs font-semibold text-muted-foreground uppercase">Pipeline</h4>
              {steps.map(step => (
                <div key={step.id} className="flex items-center gap-2 text-xs py-1 border-b border-border/30 last:border-0">
                  {stepIcon(step.status)}
                  <span className="font-mono text-foreground flex-1">{step.step}</span>
                  <span className="text-muted-foreground">{step.status}</span>
                  {step.latency_ms !== null && <span className="text-muted-foreground">{step.latency_ms}ms</span>}
                </div>
              ))}
            </div>

            {/* Replay */}
            <Button variant="outline" size="sm" onClick={handleReplay} disabled={replaying} className="w-full">
              <Play className="w-3 h-3 mr-2" />
              {replaying ? 'Replay...' : 'Replay (dry run)'}
            </Button>

            {replayResult && (
              <Card className="p-3 bg-cosmic/5 border-cosmic/20">
                <h4 className="text-xs font-semibold text-cosmic mb-1">Replay Result</h4>
                <p className="text-xs text-foreground whitespace-pre-wrap">{replayResult}</p>
              </Card>
            )}

            {/* Report Dialog (inline) */}
            {reportOpen && (
              <Card className="p-3 bg-destructive/5 border-destructive/20 space-y-2">
                <h4 className="text-xs font-semibold text-destructive">Zgłoś problem</h4>
                <Textarea
                  value={reportReason}
                  onChange={e => setReportReason(e.target.value)}
                  placeholder="Opisz problem..."
                  className="text-xs min-h-[60px]"
                />
                <div className="flex gap-2">
                  <Button size="sm" variant="destructive" onClick={handleReport} className="text-xs h-7">Wyślij</Button>
                  <Button size="sm" variant="ghost" onClick={() => setReportOpen(false)} className="text-xs h-7">Anuluj</Button>
                </div>
              </Card>
            )}
          </div>
        ) : (
          <div className="text-center text-muted-foreground py-8">Nie znaleziono runa</div>
        )}
      </DialogContent>
    </Dialog>
  );
}
