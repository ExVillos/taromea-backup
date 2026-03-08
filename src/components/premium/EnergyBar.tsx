import { useState } from 'react';
import { Zap, Plus, Crown, Clock } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { useLanguage } from '@/contexts/LanguageContext';
import { useEnergy } from '@/hooks/useEnergy';
import { EnergyPurchaseModal } from './EnergyPurchaseModal';
import { UpgradeModal } from './UpgradeModal';
import { cn } from '@/lib/utils';

interface EnergyBarProps {
  showUpgradeButton?: boolean;
  compact?: boolean;
  className?: string;
}

const DEFAULT_DAILY_MAX = 5;

export function EnergyBar({ 
  showUpgradeButton = true, 
  compact = false,
  className 
}: EnergyBarProps) {
  const { t } = useLanguage();
  const { 
    bonusPoints, 
    totalPoints, 
    isPremium,
    timeUntilReset,
    loading,
  } = useEnergy();
  const [showPurchaseModal, setShowPurchaseModal] = useState(false);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);

  if (loading || isPremium) return null;

  const percentage = Math.min(100, (totalPoints / DEFAULT_DAILY_MAX) * 100);
  const isLow = totalPoints <= 1;
  const isExhausted = totalPoints === 0;

  if (compact) {
    return (
      <>
        <div 
          className={cn(
            "flex items-center gap-2 px-3 py-1.5 rounded-full text-xs cursor-pointer transition-colors",
            isExhausted ? "bg-destructive/20 text-destructive hover:bg-destructive/30" : 
            isLow ? "bg-warning/20 text-warning hover:bg-warning/30" : 
            "bg-primary/10 text-primary hover:bg-primary/20",
            className
          )}
          onClick={() => setShowPurchaseModal(true)}
        >
          <Zap className="w-3 h-3" />
          <span className="font-medium">{totalPoints}</span>
          {bonusPoints > 0 && (
            <span className="text-muted-foreground">+{bonusPoints}</span>
          )}
          <Plus className="w-3 h-3" />
        </div>
        <EnergyPurchaseModal open={showPurchaseModal} onOpenChange={setShowPurchaseModal} />
      </>
    );
  }

  return (
    <>
      <div className={cn("space-y-3 p-4 rounded-xl bg-card border", className)}>
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className={cn(
              "p-1.5 rounded-lg",
              isExhausted ? "bg-destructive/20" : 
              isLow ? "bg-warning/20" : "bg-primary/20"
            )}>
              <Zap className={cn(
                "w-4 h-4",
                isExhausted ? "text-destructive" : 
                isLow ? "text-warning" : "text-primary"
              )} />
            </div>
            <span className="font-medium">{t('premium.energy')}</span>
          </div>
          <div className={cn(
            "text-lg font-bold",
            isExhausted ? "text-destructive" : isLow ? "text-warning" : "text-foreground"
          )}>
            {isExhausted ? t('premium.exhausted') : `${totalPoints} ${t('premium.remaining')}`}
          </div>
        </div>

        {/* Progress bar */}
        <Progress 
          value={percentage} 
          className={cn(
            "h-2",
            isExhausted ? "[&>div]:bg-destructive" : 
            isLow ? "[&>div]:bg-warning" : "[&>div]:bg-primary"
          )}
        />

        {/* Info row */}
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <Clock className="w-3 h-3" />
            <span>{t('premium.renewIn')}: {timeUntilReset.hours}h {timeUntilReset.minutes}m</span>
          </div>
          {bonusPoints > 0 && (
            <span>+{bonusPoints} {t('premium.bonus')}</span>
          )}
        </div>

        {/* Action buttons */}
        {showUpgradeButton && (
          <div className="flex gap-2 pt-1">
            <button
              onClick={() => setShowPurchaseModal(true)}
              className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg bg-primary/10 hover:bg-primary/20 text-primary text-sm font-medium transition-colors"
            >
              <Plus className="w-4 h-4" />
              {t('premium.recharge')}
            </button>
            <button
              onClick={() => setShowUpgradeModal(true)}
              className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg bg-primary/10 hover:bg-primary/20 text-primary text-sm font-medium transition-colors"
            >
              <Crown className="w-4 h-4" />
              {t('premium.upgrade')}
            </button>
          </div>
        )}
      </div>

      <EnergyPurchaseModal open={showPurchaseModal} onOpenChange={setShowPurchaseModal} />
      <UpgradeModal open={showUpgradeModal} onOpenChange={setShowUpgradeModal} />
    </>
  );
}
