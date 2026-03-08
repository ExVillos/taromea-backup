import { motion } from 'framer-motion';
import { Zap, RefreshCw, BookOpen, Clock, Sparkles, Loader2 } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { usePersonalForecast, type ForecastMode } from '@/hooks/usePersonalForecast';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';

export function PersonalForecastPanel() {
  const { t } = useLanguage();
  const { forecastData, isLoading, error, mode, setMode } = usePersonalForecast();

  if (isLoading) {
    return (
      <div className="bg-card/60 backdrop-blur-xl rounded-2xl p-6 border border-gold/15">
        <div className="flex flex-col items-center gap-3 py-8">
          <Loader2 className="w-8 h-8 animate-spin text-gold" />
          <span className="text-sm text-muted-foreground">{t('horoscope.loading')}</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-card/60 backdrop-blur-xl rounded-2xl p-6 border border-destructive/20">
        <p className="text-sm text-destructive text-center">{error}</p>
      </div>
    );
  }

  if (!forecastData) return null;

  return (
    <div className="space-y-4">
      {/* Mode Tabs */}
      <Tabs value={mode} onValueChange={(v) => setMode(v as ForecastMode)}>
        <TabsList className="w-full bg-card/60 border border-gold/10">
          <TabsTrigger value="daily" className="flex-1 text-xs">{t('horoscope.daily')}</TabsTrigger>
          <TabsTrigger value="weekly" className="flex-1 text-xs">{t('horoscope.weekly')}</TabsTrigger>
          <TabsTrigger value="monthly" className="flex-1 text-xs">{t('horoscope.monthly')}</TabsTrigger>
        </TabsList>
      </Tabs>

      {/* Main Forecast */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-card/60 backdrop-blur-xl rounded-2xl p-5 border border-gold/15"
      >
        <p className="text-sm text-foreground leading-relaxed">{forecastData.forecast}</p>
      </motion.div>

      {/* Energy & Best Time */}
      <div className="grid grid-cols-2 gap-3">
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-card/60 backdrop-blur-xl rounded-2xl p-4 border border-gold/10"
        >
          <div className="flex items-center gap-2 mb-2">
            <Zap className="w-4 h-4 text-amber-400" />
            <h4 className="text-xs font-semibold">{t('personal.energyLevel')}</h4>
          </div>
          <p className="text-xs text-muted-foreground">{forecastData.energyLevel}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-card/60 backdrop-blur-xl rounded-2xl p-4 border border-gold/10"
        >
          <div className="flex items-center gap-2 mb-2">
            <Clock className="w-4 h-4 text-blue-400" />
            <h4 className="text-xs font-semibold">{t('personal.bestTime')}</h4>
          </div>
          <p className="text-xs text-muted-foreground">{forecastData.bestTimeOfDay}</p>
        </motion.div>
      </div>

      {/* Active Transits */}
      {forecastData.activeTransits?.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-card/60 backdrop-blur-xl rounded-2xl p-4 border border-purple-500/15"
        >
          <div className="flex items-center gap-2 mb-3">
            <Sparkles className="w-4 h-4 text-purple-400" />
            <h4 className="text-xs font-semibold">{t('personal.activeTransits')}</h4>
          </div>
          <div className="space-y-2">
            {forecastData.activeTransits.map((transit, i) => (
              <p key={i} className="text-xs text-muted-foreground">✦ {transit}</p>
            ))}
          </div>
        </motion.div>
      )}

      {/* Development Cycles */}
      {forecastData.developmentCycles?.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-card/60 backdrop-blur-xl rounded-2xl p-4 border border-gold/10"
        >
          <div className="flex items-center gap-2 mb-3">
            <RefreshCw className="w-4 h-4 text-gold" />
            <h4 className="text-xs font-semibold">{t('personal.cycles')}</h4>
          </div>
          <div className="space-y-2">
            {forecastData.developmentCycles.map((cycle, i) => (
              <p key={i} className="text-xs text-muted-foreground">⟳ {cycle}</p>
            ))}
          </div>
        </motion.div>
      )}

      {/* Lessons & Challenges */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-card/60 backdrop-blur-xl rounded-2xl p-4 border border-gold/10"
      >
        <div className="flex items-center gap-2 mb-2">
          <BookOpen className="w-4 h-4 text-emerald-400" />
          <h4 className="text-xs font-semibold">{t('personal.lessons')}</h4>
        </div>
        <p className="text-xs text-muted-foreground leading-relaxed">{forecastData.lessonsAndChallenges}</p>
      </motion.div>

      {/* Daily Guidance */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-gradient-to-r from-gold/5 to-primary/5 rounded-2xl p-4 border border-gold/15"
      >
        <p className="text-sm text-foreground leading-relaxed">{forecastData.dailyGuidance}</p>
      </motion.div>

      {/* Tarot Suggestion */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="bg-card/60 backdrop-blur-xl rounded-2xl p-4 border border-gold/10 text-center"
      >
        <p className="text-xs text-muted-foreground italic">🃏 {forecastData.tarotSuggestion}</p>
      </motion.div>
    </div>
  );
}
