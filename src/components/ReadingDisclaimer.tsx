import { motion } from 'framer-motion';
import { AlertTriangle, Info } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/contexts/LanguageContext';

interface ReadingDisclaimerProps {
  variant?: 'subtle' | 'emphasized';
  className?: string;
  sensitiveTopicDetected?: boolean;
}

export function ReadingDisclaimer({
  variant = 'subtle',
  className,
  sensitiveTopicDetected = false
}: ReadingDisclaimerProps) {
  const { t } = useLanguage();
  const isEmphasized = variant === 'emphasized' || sensitiveTopicDetected;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.5 }}
      className={cn(
        'rounded-lg p-3 flex items-start gap-2',
        isEmphasized 
          ? 'bg-amber-500/10 border border-amber-500/20'
          : 'bg-muted/30 border border-border/50',
        className
      )}
    >
      {isEmphasized ? (
        <AlertTriangle className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
      ) : (
        <Info className="w-4 h-4 text-muted-foreground flex-shrink-0 mt-0.5" />
      )}
      <div className={cn(
        'text-xs leading-relaxed',
        isEmphasized ? 'text-amber-500/90' : 'text-muted-foreground'
      )}>
        <p>{t('disclaimer.general')}</p>
        {sensitiveTopicDetected && (
          <p className="mt-1 font-medium">{t('disclaimer.professional')}</p>
        )}
      </div>
    </motion.div>
  );
}
