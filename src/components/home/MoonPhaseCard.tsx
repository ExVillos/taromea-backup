import { motion } from 'framer-motion';
import { useMoonPhase } from '@/hooks/useMoonPhase';
import { useLanguage } from '@/contexts/LanguageContext';

interface MoonPhaseCardProps {
  delay?: number;
}

export function MoonPhaseCard({ delay = 0 }: MoonPhaseCardProps) {
  const { phase, illumination } = useMoonPhase();
  const { language, t } = useLanguage();
  
  const phaseName = phase.name[language] || phase.name.en;
  const phaseMeaning = phase.meaning[language] || phase.meaning.en;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className="bg-card/60 backdrop-blur-xl rounded-2xl p-4 border border-gold/10"
    >
      <div className="flex items-start gap-3">
        <div className="text-4xl">{phase.emoji}</div>
        
        <div className="flex-1 min-w-0">
          <h3 className="font-display text-foreground text-sm mb-1">
            {t('moonPhase.title')}
          </h3>
          
          <p className="text-gold font-medium text-base mb-2">
            {phaseName}
          </p>
          
          <p className="text-sm text-muted-foreground leading-relaxed">
            {phaseMeaning}
          </p>
          
          <div className="mt-3 flex items-center gap-2">
            <div className="h-1.5 flex-1 bg-muted rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${illumination}%` }}
                transition={{ delay: delay + 0.3, duration: 0.8 }}
                className="h-full bg-gradient-to-r from-gold/50 to-gold rounded-full"
              />
            </div>
            <span className="text-xs text-muted-foreground">
              {illumination}%
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
