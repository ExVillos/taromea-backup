import { motion } from 'framer-motion';
import { Loader2, Lightbulb, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/contexts/LanguageContext';

interface PhaseGuidanceProps {
  content?: string | null;
  tip?: string;
  isLoading?: boolean;
  variant?: 'default' | 'subtle' | 'highlight';
  className?: string;
}

export function PhaseGuidance({ 
  content, 
  tip, 
  isLoading = false, 
  variant = 'default',
  className 
}: PhaseGuidanceProps) {
  const { t } = useLanguage();
  
  if (!content && !isLoading) return null;

  return (
    <motion.div 
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className={cn(
        "rounded-lg p-4 mb-4",
        variant === 'default' && "bg-gold/5 border border-gold/10",
        variant === 'subtle' && "bg-card/30 border border-border/50",
        variant === 'highlight' && "bg-gradient-to-r from-gold/10 to-primary/10 border border-gold/20",
        className
      )}
    >
      {isLoading ? (
        <div className="flex items-center gap-2 text-muted-foreground">
          <Loader2 className="w-4 h-4 animate-spin" />
          <span className="text-sm">{t('spread.preparingGuidance')}</span>
        </div>
      ) : (
        <>
          <div className="flex items-start gap-2">
            <Sparkles className="w-4 h-4 text-gold mt-0.5 shrink-0" />
            <p className="text-sm text-foreground leading-relaxed">{content}</p>
          </div>
          {tip && (
            <div className="flex items-start gap-2 mt-3 pt-3 border-t border-gold/10">
              <Lightbulb className="w-3 h-3 text-gold/70 mt-0.5 shrink-0" />
              <p className="text-xs text-muted-foreground italic">{tip}</p>
            </div>
          )}
        </>
      )}
    </motion.div>
  );
}
