import { motion } from 'framer-motion';
import { Sparkles, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/contexts/LanguageContext';

interface GuideSuggestionProps {
  suggestedGuideName?: string;
  suggestedMentorName?: string; // backward compatibility
  reason?: string;
  confidence?: 'high' | 'medium' | 'low';
  isLoading?: boolean;
  className?: string;
}

export function GuideSuggestion({ 
  suggestedGuideName, 
  suggestedMentorName, // backward compatibility
  reason, 
  confidence,
  isLoading,
  className 
}: GuideSuggestionProps) {
  const { t } = useLanguage();
  
  // Support both prop names for backward compatibility
  const guideName = suggestedGuideName || suggestedMentorName;

  if (isLoading) {
    return (
      <motion.div 
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className={cn("flex items-center gap-2 text-muted-foreground p-3 bg-card/30 rounded-lg mb-4", className)}
      >
        <Loader2 className="w-4 h-4 animate-spin" />
        <span className="text-sm">{t('guide.findingBest')}</span>
      </motion.div>
    );
  }

  if (!guideName || !reason) return null;

  return (
    <motion.div 
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn(
        "rounded-lg p-4 mb-4 bg-gradient-to-r from-gold/10 to-primary/10 border border-gold/20",
        className
      )}
    >
      <div className="flex items-start gap-3">
        <div className="w-8 h-8 rounded-full bg-gold/20 flex items-center justify-center shrink-0">
          <Sparkles className="w-4 h-4 text-gold" />
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-sm font-medium text-foreground">
              {t('guide.recommended')}
            </span>
            <span className="text-sm font-display text-gold">{guideName}</span>
            {confidence === 'high' && (
              <span className="px-1.5 py-0.5 text-[0.625rem] bg-emerald-500/20 text-emerald-300 rounded">
                {t('guide.perfectMatch')}
              </span>
            )}
          </div>
          <p className="text-xs text-muted-foreground leading-relaxed">{reason}</p>
          <p className="text-[0.625rem] text-gold/60 mt-2 italic">
            {t('guide.suggestionNote')}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
