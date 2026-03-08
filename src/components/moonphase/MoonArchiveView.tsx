import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';
import { useMoonCycleLogs, MoodType, moodEmojis } from '@/hooks/useMoonCycleLogs';
import { getMoonPhaseById } from '@/utils/moonPhaseUtils';
import { PageHeader } from '@/components/PageHeader';
import { MoonArchiveStats } from '@/components/moonphase/MoonArchiveStats';
import { MoonDailyLogger } from '@/components/moonphase/MoonDailyLogger';
import { Calendar, BarChart3, Sparkles } from 'lucide-react';

interface MoonArchiveViewProps {
  onBack?: () => void;
  inline?: boolean;
}

export function MoonArchiveView({ onBack, inline }: MoonArchiveViewProps) {
  const { language, t } = useLanguage();
  const { logs, loading, todayLog, logToday, getStats } = useMoonCycleLogs();
  const [tab, setTab] = useState<'log' | 'history' | 'stats'>('log');

  const stats = getStats();

  return (
    <div className="flex-1">
      {!inline && onBack && <PageHeader title={t('moonPhase.archive.title')} onBack={onBack} />}

      {/* Tabs */}
      <div className="flex gap-1 mx-4 mb-4 bg-card/50 rounded-xl p-1 border border-border/30">
        {[
          { id: 'log' as const, icon: <Sparkles className="w-3.5 h-3.5" />, label: t('moonPhase.archive.today') },
          { id: 'history' as const, icon: <Calendar className="w-3.5 h-3.5" />, label: t('moonPhase.archive.history') },
          { id: 'stats' as const, icon: <BarChart3 className="w-3.5 h-3.5" />, label: t('moonPhase.archive.stats') },
        ].map(item => (
          <button
            key={item.id}
            onClick={() => setTab(item.id)}
            className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-lg text-xs font-medium transition-all ${
              tab === item.id
                ? 'bg-primary/15 text-primary border border-primary/20'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            {item.icon}
            {item.label}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {tab === 'log' && (
          <motion.div key="log" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 10 }}>
            <MoonDailyLogger todayLog={todayLog} onLog={logToday} />
          </motion.div>
        )}
        {tab === 'history' && (
          <motion.div key="history" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 10 }}>
            <HistoryList logs={logs} loading={loading} language={language} t={t} />
          </motion.div>
        )}
        {tab === 'stats' && (
          <motion.div key="stats" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 10 }}>
            <MoonArchiveStats stats={stats} language={language} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function HistoryList({ logs, loading, language, t }: {
  logs: Array<{ log_date: string; phase_id: string; mood: MoodType | null; energy_level: number | null; notes: string | null }>;
  loading: boolean;
  language: string;
  t: (key: string) => string;
}) {
  if (loading) {
    return (
      <div className="px-4 space-y-3">
        {[1, 2, 3].map(i => (
          <div key={i} className="h-16 bg-card/40 rounded-xl animate-pulse" />
        ))}
      </div>
    );
  }

  if (logs.length === 0) {
    return (
      <div className="px-4 text-center py-12">
        <p className="text-4xl mb-3">🌙</p>
        <p className="text-sm text-muted-foreground">{t('moonPhase.archive.noLogs')}</p>
      </div>
    );
  }

  return (
    <div className="px-4 space-y-2 pb-8">
      {logs.map((log, i) => {
        const phase = getMoonPhaseById(log.phase_id as any);
        const date = new Date(log.log_date);
        const dateStr = date.toLocaleDateString(language === 'pl' ? 'pl-PL' : language, {
          weekday: 'short', day: 'numeric', month: 'short',
        });

        return (
          <motion.div
            key={log.log_date}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.03 }}
            className="flex items-center gap-3 bg-card/60 backdrop-blur-sm rounded-xl p-3 border border-border/40"
          >
            <span className="text-lg">{phase?.emoji || '🌙'}</span>
            <div className="flex-1 min-w-0">
              <p className="text-xs text-muted-foreground capitalize">{dateStr}</p>
              <p className="text-sm text-foreground font-medium truncate">
                {phase?.name[language] || phase?.name.en || log.phase_id}
              </p>
            </div>
            {log.mood && (
              <span className="text-lg" title={log.mood}>{moodEmojis[log.mood]}</span>
            )}
            {log.energy_level && (
              <div className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, j) => (
                  <div
                    key={j}
                    className={`w-1.5 h-4 rounded-full ${
                      j < log.energy_level! ? 'bg-primary' : 'bg-muted/40'
                    }`}
                  />
                ))}
              </div>
            )}
          </motion.div>
        );
      })}
    </div>
  );
}
