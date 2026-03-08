import { motion } from 'framer-motion';
import { MessageCircle, Lock } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/contexts/LanguageContext';

interface FollowUpProgressProps {
  current: number;
  max: number;
  className?: string;
}

export function FollowUpProgress({ current, max, className }: FollowUpProgressProps) {
  const { t } = useLanguage();
  const remaining = max - current;
  const isExhausted = remaining === 0;

  return (
    <motion.div 
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn(
        "flex items-center gap-3 p-3 rounded-xl border",
        isExhausted 
          ? "bg-amber-500/10 border-amber-500/20" 
          : "bg-card/30 border-gold/10",
        className
      )}
    >
      <div className={cn(
        "w-8 h-8 rounded-full flex items-center justify-center shrink-0",
        isExhausted ? "bg-amber-500/20" : "bg-gold/20"
      )}>
        {isExhausted ? (
          <Lock className="w-4 h-4 text-amber-400" />
        ) : (
          <MessageCircle className="w-4 h-4 text-gold" />
        )}
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-xs text-muted-foreground">
            {t('followUp.remaining')}
          </span>
          <span className={cn(
            "text-xs font-medium",
            isExhausted ? "text-amber-400" : "text-gold"
          )}>
            {remaining}/{max}
          </span>
        </div>

        <div className="flex gap-1">
          {Array.from({ length: max }).map((_, i) => (
            <motion.div
              key={i}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: i * 0.05 }}
              className={cn(
                "h-1.5 flex-1 rounded-full transition-colors duration-300",
                i < remaining 
                  ? "bg-gold" 
                  : "bg-gold/20"
              )}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
}
