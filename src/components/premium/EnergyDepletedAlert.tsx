import { Zap, Crown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { cn } from '@/lib/utils';

interface EnergyDepletedAlertProps {
  onBuyEnergy: () => void;
  onGoPremium: () => void;
  className?: string;
}

export function EnergyDepletedAlert({ onBuyEnergy, onGoPremium, className }: EnergyDepletedAlertProps) {
  const { t } = useLanguage();

  return (
    <div className={cn(
      "rounded-xl border border-destructive/30 bg-destructive/10 p-4 space-y-3",
      className
    )}>
      <div className="flex items-center gap-2 text-destructive">
        <Zap className="w-5 h-5" />
        <span className="font-semibold">{t('premium.outOfEnergy')}</span>
      </div>
      <p className="text-sm text-muted-foreground">
        {t('premium.outOfEnergyDesc')}
      </p>
      <div className="flex gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={onBuyEnergy}
          className="flex-1"
        >
          <Zap className="w-4 h-4" />
          {t('premium.buyEnergy')}
        </Button>
        <Button
          size="sm"
          onClick={onGoPremium}
          className="flex-1 bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 text-primary-foreground border-0"
        >
          <Crown className="w-4 h-4" />
          {t('premium.goPremium')}
        </Button>
      </div>
    </div>
  );
}
