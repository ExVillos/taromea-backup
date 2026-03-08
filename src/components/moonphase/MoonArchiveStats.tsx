import { motion } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';
import { getMoonPhaseById } from '@/utils/moonPhaseUtils';
import { moodEmojis, MoodType } from '@/hooks/useMoonCycleLogs';
import { TrendingUp, Moon, Smile, Activity } from 'lucide-react';

interface Stats {
  totalLogs: number;
  moodCounts: Record<string, number>;
  bestPhase: string | null;
  bestPhaseAvgEnergy: number;
  topMood: MoodType | undefined;
  logsWithMood: number;
}

interface MoonArchiveStatsProps {
  stats: Stats | null;
  language: string;
}

export function MoonArchiveStats({ stats, language }: MoonArchiveStatsProps) {
  const { t } = useLanguage();

  if (!stats || stats.totalLogs === 0) {
    return (
      <div className="px-4 text-center py-12">
        <p className="text-4xl mb-3">📊</p>
        <p className="text-sm text-muted-foreground">{t('moonPhase.archive.noStats')}</p>
      </div>
    );
  }

  const bestPhase = stats.bestPhase ? getMoonPhaseById(stats.bestPhase as any) : null;

  const cards = [
    {
      icon: <Activity className="w-4 h-4 text-primary" />,
      title: t('moonPhase.archive.totalEntries'),
      value: stats.totalLogs.toString(),
      subtitle: `${stats.logsWithMood} ${t('moonPhase.archive.withMood')}`,
    },
    stats.topMood ? {
      icon: <Smile className="w-4 h-4 text-primary" />,
      title: t('moonPhase.archive.dominantMood'),
      value: moodEmojis[stats.topMood],
      subtitle: t(`moonPhase.archive.mood.${stats.topMood}`),
    } : null,
    bestPhase ? {
      icon: <Moon className="w-4 h-4 text-primary" />,
      title: t('moonPhase.archive.bestPhase'),
      value: bestPhase.emoji,
      subtitle: bestPhase.name[language] || bestPhase.name.en,
    } : null,
    bestPhase ? {
      icon: <TrendingUp className="w-4 h-4 text-primary" />,
      title: t('moonPhase.archive.avgEnergy'),
      value: stats.bestPhaseAvgEnergy.toFixed(1),
      subtitle: t('moonPhase.archive.outOf5'),
    } : null,
  ].filter(Boolean) as Array<{ icon: React.ReactNode; title: string; value: string; subtitle: string }>;

  // Mood distribution
  const moodOrder: MoodType[] = ['great', 'good', 'neutral', 'low', 'difficult'];
  const maxMoodCount = Math.max(...Object.values(stats.moodCounts), 1);

  return (
    <div className="px-4 space-y-4 pb-8">
      {/* Summary cards */}
      <div className="grid grid-cols-2 gap-3">
        {cards.map((card, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="bg-card/60 backdrop-blur-sm rounded-xl p-3.5 border border-border/40"
          >
            <div className="flex items-center gap-1.5 mb-2">
              {card.icon}
              <span className="text-[0.625rem] text-muted-foreground uppercase tracking-wider">{card.title}</span>
            </div>
            <p className="text-2xl font-display text-foreground">{card.value}</p>
            <p className="text-xs text-muted-foreground mt-0.5">{card.subtitle}</p>
          </motion.div>
        ))}
      </div>

      {/* Mood chart */}
      {stats.logsWithMood > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-card/60 backdrop-blur-sm rounded-2xl p-4 border border-border/40"
        >
          <p className="text-sm font-medium text-foreground mb-4">{t('moonPhase.archive.moodDistribution')}</p>
          <div className="space-y-2.5">
            {moodOrder.map(mood => {
              const count = stats.moodCounts[mood] || 0;
              const pct = (count / maxMoodCount) * 100;
              return (
                <div key={mood} className="flex items-center gap-3">
                  <span className="text-lg w-7 text-center">{moodEmojis[mood]}</span>
                  <div className="flex-1 bg-muted/20 rounded-full h-2.5 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${pct}%` }}
                      transition={{ delay: 0.3, duration: 0.5 }}
                      className="h-full bg-primary/60 rounded-full"
                    />
                  </div>
                  <span className="text-xs text-muted-foreground w-6 text-right">{count}</span>
                </div>
              );
            })}
          </div>
        </motion.div>
      )}
    </div>
  );
}
