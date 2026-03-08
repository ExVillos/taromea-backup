import { motion } from 'framer-motion';
import { Zap, PauseCircle, BookOpen } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

interface HoroscopeWeeklyPanelProps {
  horoscope: string | null;
  weekTheme: string | null;
  keyAreas: string[] | null;
  bestActionDays: string | null;
  reflectionDays: string | null;
  readingGuidance: string | null;
}

export function HoroscopeWeeklyPanel({
  horoscope, weekTheme, keyAreas, bestActionDays, reflectionDays, readingGuidance
}: HoroscopeWeeklyPanelProps) {
  const { t } = useLanguage();

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-4"
    >
      {weekTheme && (
        <div className="bg-gradient-to-br from-card/80 to-card/40 backdrop-blur-xl rounded-2xl p-5 border border-gold/15">
          <h3 className="text-xs font-semibold text-gold uppercase tracking-wider mb-2">
            {t('horoscope.weekTheme')}
          </h3>
          <p className="text-sm text-foreground/90 leading-relaxed">{weekTheme}</p>
        </div>
      )}

      {horoscope && (
        <div className="bg-card/60 backdrop-blur-xl rounded-2xl p-4 border border-border/30">
          <p className="text-sm text-foreground/90 leading-relaxed">{horoscope}</p>
        </div>
      )}

      {keyAreas && keyAreas.length > 0 && (
        <div className="bg-card/60 backdrop-blur-xl rounded-2xl p-4 border border-border/30">
          <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
            {t('horoscope.keyAreas')}
          </h3>
          <div className="flex flex-wrap gap-2">
            {keyAreas.map((area, i) => (
              <span key={i} className="px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-xs font-medium text-primary">
                {area}
              </span>
            ))}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {bestActionDays && (
          <div className="bg-emerald-500/5 border border-emerald-500/15 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <Zap className="w-4 h-4 text-emerald-400" />
              <span className="text-xs font-semibold text-emerald-400 uppercase tracking-wider">
                {t('horoscope.bestDays')}
              </span>
            </div>
            <p className="text-sm text-foreground/80">{bestActionDays}</p>
          </div>
        )}
        {reflectionDays && (
          <div className="bg-blue-500/5 border border-blue-500/15 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <PauseCircle className="w-4 h-4 text-blue-400" />
              <span className="text-xs font-semibold text-blue-400 uppercase tracking-wider">
                {t('horoscope.reflectionDays')}
              </span>
            </div>
            <p className="text-sm text-foreground/80">{reflectionDays}</p>
          </div>
        )}
      </div>

      {readingGuidance && (
        <div className="bg-primary/5 border border-primary/10 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <BookOpen className="w-4 h-4 text-primary" />
            <span className="text-xs font-semibold text-primary uppercase tracking-wider">
              {t('horoscope.readingGuidance')}
            </span>
          </div>
          <p className="text-sm text-foreground/80">{readingGuidance}</p>
        </div>
      )}
    </motion.div>
  );
}
