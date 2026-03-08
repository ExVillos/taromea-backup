import { useState, useRef, useEffect } from 'react';
import { PageHeader } from '@/components/PageHeader';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { supabase } from '@/integrations/supabase/client';
import { Send, Loader2 } from 'lucide-react';

interface AdminAIChatViewProps {
  onBack: () => void;
}

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

const TARGETS = [
  { id: 'zeus', label: 'Zeus' },
  { id: 'hestia', label: 'Hestia' },
  { id: 'themis', label: 'Themis' },
  { id: 'mnemosyne', label: 'Mnemosyne' },
];

export function AdminAIChatView({ onBack }: AdminAIChatViewProps) {
  const [activeTab, setActiveTab] = useState('zeus');
  const [histories, setHistories] = useState<Record<string, ChatMessage[]>>({
    zeus: [], hestia: [], themis: [], mnemosyne: [],
  });
  const [sessions, setSessions] = useState<Record<string, string | null>>({
    zeus: null, hestia: null, themis: null, mnemosyne: null,
  });
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [histories[activeTab]]);

  const sendMessage = async () => {
    const msg = input.trim();
    if (!msg || sending) return;

    setInput('');
    setSending(true);

    setHistories(prev => ({
      ...prev,
      [activeTab]: [...prev[activeTab], { role: 'user', content: msg }],
    }));

    try {
      const { data, error } = await supabase.functions.invoke('ai-chat', {
        body: {
          session_id: sessions[activeTab],
          target_id: activeTab,
          message: msg,
          actor: 'admin',
          context: { mode: 'admin' },
          client_meta: { app_version: 'admin-chat', locale: 'pl', timezone: Intl.DateTimeFormat().resolvedOptions().timeZone },
        },
      });

      if (error) throw error;

      if (data?.session_id && !sessions[activeTab]) {
        setSessions(prev => ({ ...prev, [activeTab]: data.session_id }));
      }

      setHistories(prev => ({
        ...prev,
        [activeTab]: [...prev[activeTab], { role: 'assistant', content: data?.answer || 'Brak odpowiedzi' }],
      }));
    } catch (err) {
      console.error('Chat error:', err);
      setHistories(prev => ({
        ...prev,
        [activeTab]: [...prev[activeTab], { role: 'assistant', content: '⚠️ Błąd komunikacji z AI Gateway' }],
      }));
    } finally {
      setSending(false);
    }
  };

  const currentMessages = histories[activeTab] || [];

  return (
    <div className="flex-1 flex flex-col h-full">
      <PageHeader title="Admin Chat" subtitle="Zeus · Hestia · Themis · Mnemosyne" onBack={onBack} />

      <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col px-4">
        <TabsList className="grid grid-cols-4 mb-3">
          {TARGETS.map(t => (
            <TabsTrigger key={t.id} value={t.id} className="text-xs">{t.label}</TabsTrigger>
          ))}
        </TabsList>

        <div ref={scrollRef} className="flex-1 overflow-y-auto space-y-3 pb-4 min-h-0" style={{ maxHeight: 'calc(100vh - 280px)' }}>
          {currentMessages.length === 0 && (
            <div className="text-center text-muted-foreground text-sm py-12">
              Rozpocznij rozmowę z {TARGETS.find(t => t.id === activeTab)?.label}
            </div>
          )}
          {currentMessages.map((msg, i) => (
            <Card
              key={i}
              className={`p-3 text-sm max-w-[85%] ${
                msg.role === 'user'
                  ? 'ml-auto bg-gold/10 border-gold/20'
                  : 'mr-auto bg-card/50 border-border'
              }`}
            >
              <p className="text-xs text-foreground whitespace-pre-wrap">{msg.content}</p>
            </Card>
          ))}
          {sending && (
            <div className="mr-auto text-muted-foreground flex items-center gap-2 text-xs">
              <Loader2 className="w-3 h-3 animate-spin" /> Odpowiadam...
            </div>
          )}
        </div>

        <div className="flex gap-2 py-3 border-t border-border pb-24">
          <Input
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && !e.shiftKey && sendMessage()}
            placeholder="Wpisz wiadomość..."
            className="flex-1 text-sm"
            disabled={sending}
          />
          <Button onClick={sendMessage} disabled={!input.trim() || sending} size="sm">
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </Tabs>
    </div>
  );
}
