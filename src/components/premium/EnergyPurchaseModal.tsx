import { useState } from 'react';
import { Zap, Crown, Loader2, Check } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { useLanguage } from '@/contexts/LanguageContext';
import { useEnergy } from '@/hooks/useEnergy';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';
import { UpgradeModal } from './UpgradeModal';

interface EnergyPurchaseModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function EnergyPurchaseModal({ open, onOpenChange }: EnergyPurchaseModalProps) {
  const { t } = useLanguage();
  const { packs, totalPoints } = useEnergy();
  const [loading, setLoading] = useState<string | null>(null);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);

  const handlePurchase = async (packId: string, stripePriceId: string | null) => {
    if (!stripePriceId) {
      toast.error(t('premium.error'));
      return;
    }

    setLoading(packId);
    try {
      const { data, error } = await supabase.functions.invoke('purchase-energy', {
        body: { price_id: stripePriceId, pack_id: packId },
      });

      if (error) throw error;
      if (data?.url) {
        window.open(data.url, '_blank');
      }
    } catch (err) {
      console.error('Purchase error:', err);
      toast.error(t('premium.error'));
    } finally {
      setLoading(null);
    }
  };

  const formatPrice = (priceInGrosze: number) => {
    return (priceInGrosze / 100).toFixed(0);
  };


  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-xl">
            <Zap className="w-5 h-5 text-primary" />
            {t('premium.buyEnergy')}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Current energy display */}
          <div className="flex items-center justify-center gap-2 p-3 rounded-lg bg-muted/50">
            <span className="text-muted-foreground">{t('premium.currentEnergy')}:</span>
            <span className="text-2xl font-bold text-primary">{totalPoints}</span>
            <Zap className="w-5 h-5 text-primary" />
          </div>

          {/* Energy packs grid */}
          <div className="grid grid-cols-2 gap-3">
            {packs.map((pack, index) => {
              const isPopular = index === 1;
              const isBestValue = index === 3;
              const label = isPopular ? t('premium.popular') : isBestValue ? t('premium.bestValue') : null;
              const isLoading = loading === pack.id;

              return (
                <button
                  key={pack.id}
                  onClick={() => handlePurchase(pack.id, pack.stripe_price_id)}
                  disabled={!!loading}
                  className={cn(
                    "relative flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all",
                    "hover:border-primary hover:bg-primary/5",
                    (isPopular || isBestValue) ? "border-primary bg-primary/5" : "border-border",
                    isLoading && "opacity-70"
                  )}
                >
                  {label && (
                    <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 px-2 py-0.5 text-[0.625rem] font-medium rounded-full bg-primary text-primary-foreground whitespace-nowrap">
                      {label}
                    </span>
                  )}
                  
                  <div className="flex items-center gap-1 text-2xl font-bold">
                    {isLoading ? (
                      <Loader2 className="w-5 h-5 animate-spin" />
                    ) : (
                      <>
                        <span>{pack.points}</span>
                        <Zap className="w-5 h-5 text-primary" />
                      </>
                    )}
                  </div>
                  
                  <div className="text-sm text-muted-foreground">
                    {formatPrice(pack.price_pln)} {t('premium.currency')}
                  </div>
                  
                  <div className="w-full py-1.5 rounded-lg bg-primary/10 text-primary text-xs font-medium">
                    {t('premium.buyNow')}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Premium option */}
          <div className="space-y-2">
            <div className="text-center text-sm text-muted-foreground">
              {t('premium.orPremium')}
            </div>
            <button
              onClick={() => {
                onOpenChange(false);
                setShowUpgradeModal(true);
              }}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 text-primary-foreground font-medium transition-colors"
            >
              <Crown className="w-5 h-5" />
              {t('premium.premiumButton')}
              <Check className="w-4 h-4 ml-1" />
            </button>
          </div>
        </div>
      </DialogContent>

      <UpgradeModal 
        open={showUpgradeModal} 
        onOpenChange={setShowUpgradeModal} 
      />
    </Dialog>
  );
}
