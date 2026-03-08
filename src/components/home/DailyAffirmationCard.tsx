import { motion } from 'framer-motion';
import { Sparkles, Loader2 } from 'lucide-react';
import { useDailyAffirmation } from '@/hooks/useDailyAffirmation';
import { useLanguage } from '@/contexts/LanguageContext';

interface DailyAffirmationCardProps {
  delay?: number;
}

export function DailyAffirmationCard({ delay = 0 }: DailyAffirmationCardProps) {
  const { affirmation, theme, isLoading } = useDailyAffirmation();
  const { t } = useLanguage();

  if (isLoading) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay }}
        className="bg-gradient-to-br from-mystic/20 to-cosmic/20 backdrop-blur-xl rounded-2xl p-4 border border-gold/10"
      >
        <div className="flex items-center gap-3">
          <Loader2 className="w-5 h-5 animate-spin text-gold" />
          <span className="text-sm text-muted-foreground">{t('affirmation.loading')}</span>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className="bg-gradient-to-br from-mystic/20 to-cosmic/20 backdrop-blur-xl rounded-2xl p-4 border border-gold/10 relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute top-2 right-2 opacity-10">
        <Sparkles className="w-16 h-16 text-gold" />
      </div>
      
      <div className="relative">
        {/* Header */}
        <div className="flex items-center gap-2 mb-3">
          <span className="text-xl">✨</span>
          <h3 className="font-display text-foreground text-sm">
            {t('affirmation.title')}
          </h3>
        </div>

        {/* Affirmation */}
        <p className="text-base text-foreground font-medium leading-relaxed italic">
          "{affirmation}"
        </p>

        {/* Theme */}
        {theme && (
          <div className="mt-3 flex items-center gap-2">
            <span className="text-xs text-muted-foreground">{t('affirmation.theme')}:</span>
            <span className="text-xs text-gold capitalize">{theme}</span>
          </div>
        )}
      </div>
    </motion.div>
  );
}
