import { useState } from 'react';
import { Crown, Zap } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { useLanguage } from '@/contexts/LanguageContext';
import { useUsageLimits } from '@/hooks/useUsageLimits';
import { useSubscription } from '@/hooks/useSubscription';
import { UpgradeModal } from './UpgradeModal';
import { cn } from '@/lib/utils';

interface UsageLimitBarProps {
  type: 'spreads' | 'ai_requests';
  showUpgradeButton?: boolean;
  compact?: boolean;
  className?: string;
}

export function UsageLimitBar({ 
  type, 
  showUpgradeButton = true, 
  compact = false,
  className 
}: UsageLimitBarProps) {
  const { t } = useLanguage();
  const { isPremium } = useSubscription();
  const { 
    getSpreadsRemaining, 
    getAIRequestsRemaining, 
    getUsagePercentage,
    limits 
  } = useUsageLimits();
  const [showModal, setShowModal] = useState(false);

  if (isPremium) return null;

  const remaining = type === 'spreads' ? getSpreadsRemaining() : getAIRequestsRemaining();
  const limit = type === 'spreads' ? limits.spreads_per_day : limits.ai_requests_per_day;
  const percentage = getUsagePercentage(type);
  const isLow = remaining <= 1;
  const isExhausted = remaining === 0;

  const typeLabel = type === 'spreads' ? t('premium.spreads') : t('premium.aiRequests');

  if (compact) {
    return (
      <>
        <div 
          className={cn(
            "flex items-center gap-2 px-3 py-1.5 rounded-full text-xs",
            isExhausted ? "bg-destructive/20 text-destructive" : 
            isLow ? "bg-warning/20 text-warning" : 
            "bg-muted/50 text-muted-foreground",
            className
          )}
          onClick={() => isExhausted && setShowModal(true)}
        >
          <Zap className="w-3 h-3" />
          <span>{remaining}/{limit}</span>
          {isExhausted && showUpgradeButton && (
            <Crown className="w-3 h-3 text-primary cursor-pointer" />
          )}
        </div>
        <UpgradeModal open={showModal} onOpenChange={setShowModal} />
      </>
    );
  }

  return (
    <>
      <div className={cn("space-y-2 p-3 rounded-lg bg-muted/30", className)}>
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">{typeLabel} {t('premium.today')}</span>
          <span className={cn(
            "font-medium",
            isExhausted ? "text-destructive" : isLow ? "text-warning" : ""
          )}>
            {isExhausted ? t('premium.limitReached') : `${remaining} ${t('premium.remaining')}`}
          </span>
        </div>
        <Progress 
          value={percentage} 
          className={cn(
            "h-2",
            isExhausted ? "[&>div]:bg-destructive" : 
            isLow ? "[&>div]:bg-warning" : ""
          )}
        />
        {showUpgradeButton && (isLow || isExhausted) && (
          <button
            onClick={() => setShowModal(true)}
            className="flex items-center justify-center gap-2 w-full mt-2 py-2 rounded-lg bg-primary/10 hover:bg-primary/20 text-primary text-sm font-medium transition-colors"
          >
            <Crown className="w-4 h-4" />
            {t('premium.unlock')}
          </button>
        )}
      </div>
      <UpgradeModal open={showModal} onOpenChange={setShowModal} />
    </>
  );
}
