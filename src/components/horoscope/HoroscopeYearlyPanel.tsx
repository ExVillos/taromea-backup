import { motion } from 'framer-motion';
import { Calendar, TrendingUp, AlertTriangle, HelpCircle, BookOpen } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

interface HoroscopeYearlyPanelProps {
  horoscope: string | null;
  yearTheme: string | null;
  yearChallenges: string | null;
  yearOpportunities: string | null;
  yearKeyMonths: string | null;
  tarotQuestions: string[] | null;
  readingGuidance: string | null;
}

export function HoroscopeYearlyPanel({
  horoscope, yearTheme, yearChallenges, yearOpportunities, yearKeyMonths, tarotQuestions, readingGuidance
}: HoroscopeYearlyPanelProps) {
  const { t } = useLanguage();

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-4"
    >
      {yearTheme && (
        <div className="bg-gradient-to-br from-card/80 to-card/40 backdrop-blur-xl rounded-2xl p-5 border border-gold/15">
          <h3 className="text-xs font-semibold text-gold uppercase tracking-wider mb-2">
            {t('horoscope.yearTheme')}
          </h3>
          <p className="text-sm text-foreground/90 leading-relaxed">{yearTheme}</p>
        </div>
      )}

      {horoscope && (
        <div className="bg-card/60 backdrop-blur-xl rounded-2xl p-4 border border-border/30">
          <p className="text-sm text-foreground/90 leading-relaxed">{horoscope}</p>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {yearOpportunities && (
          <div className="bg-emerald-500/5 border border-emerald-500/15 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-4 h-4 text-emerald-400" />
              <span className="text-xs font-semibold text-emerald-400 uppercase tracking-wider">
                {t('horoscope.yearOpportunities')}
              </span>
            </div>
            <p className="text-sm text-foreground/80">{yearOpportunities}</p>
          </div>
        )}
        {yearChallenges && (
          <div className="bg-amber-500/5 border border-amber-500/15 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <AlertTriangle className="w-4 h-4 text-amber-400" />
              <span className="text-xs font-semibold text-amber-400 uppercase tracking-wider">
                {t('horoscope.yearChallenges')}
              </span>
            </div>
            <p className="text-sm text-foreground/80">{yearChallenges}</p>
          </div>
        )}
      </div>

      {yearKeyMonths && (
        <div className="bg-primary/5 border border-primary/10 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <Calendar className="w-4 h-4 text-primary" />
            <span className="text-xs font-semibold text-primary uppercase tracking-wider">
              {t('horoscope.yearKeyMonths')}
            </span>
          </div>
          <p className="text-sm text-foreground/80">{yearKeyMonths}</p>
        </div>
      )}

      {tarotQuestions && tarotQuestions.length > 0 && (
        <div className="bg-primary/5 border border-primary/10 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-3">
            <HelpCircle className="w-4 h-4 text-primary" />
            <span className="text-xs font-semibold text-primary uppercase tracking-wider">
              {t('horoscope.tarotQuestions')}
            </span>
          </div>
          <ul className="space-y-2">
            {tarotQuestions.map((q, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-foreground/80">
                <span className="text-primary/60 mt-0.5">•</span>
                {q}
              </li>
            ))}
          </ul>
        </div>
      )}

      {readingGuidance && (
        <div className="bg-card/60 backdrop-blur-xl rounded-xl p-4 border border-border/30">
          <div className="flex items-center gap-2 mb-2">
            <BookOpen className="w-4 h-4 text-gold/60" />
            <span className="text-xs font-semibold text-gold uppercase tracking-wider">
              {t('horoscope.readingGuidance')}
            </span>
          </div>
          <p className="text-sm text-foreground/80">{readingGuidance}</p>
        </div>
      )}
    </motion.div>
  );
}
