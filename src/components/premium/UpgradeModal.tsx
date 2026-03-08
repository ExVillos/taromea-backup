import React, { useState } from 'react';
import { Crown, Sparkles, Zap, Calendar, Users, Palette, MessageCircle, Loader2 } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { useLanguage } from '@/contexts/LanguageContext';
import { PremiumFeature, useSubscription } from '@/hooks/useSubscription';
import { toast } from 'sonner';

interface UpgradeModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  feature?: PremiumFeature;
}

const benefitIcons = [Sparkles, Users, Zap, Calendar, Palette, MessageCircle];

export const UpgradeModal = React.forwardRef<HTMLDivElement, UpgradeModalProps>(
  function UpgradeModal({ open, onOpenChange, feature: _feature }, ref) {
    const { t } = useLanguage();
    const { createCheckout } = useSubscription();
    const [loadingPlan, setLoadingPlan] = useState<'monthly' | 'yearly' | null>(null);

    const benefits = [
      { icon: benefitIcons[0], text: t('premium.benefit1') },
      { icon: benefitIcons[1], text: t('premium.benefit2') },
      { icon: benefitIcons[2], text: t('premium.benefit3') },
      { icon: benefitIcons[3], text: t('premium.benefit4') },
      { icon: benefitIcons[4], text: t('premium.benefit5') },
      { icon: benefitIcons[5], text: t('premium.benefit6') },
    ];

    const handleSubscribe = async (plan: 'monthly' | 'yearly') => {
      setLoadingPlan(plan);
      try {
        await createCheckout(plan);
        onOpenChange(false);
      } catch (error) {
        console.error('Checkout error:', error);
        toast.error(t('premium.error'));
      } finally {
        setLoadingPlan(null);
      }
    };

    return (
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent ref={ref} className="max-w-[calc(100vw-2rem)] sm:max-w-md max-h-[90vh] overflow-y-auto p-4 sm:p-6">
          <DialogHeader className="text-center">
            <div className="mx-auto w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center mb-3 sm:mb-4">
              <Crown className="w-7 h-7 sm:w-8 sm:h-8 text-primary" />
            </div>
            <DialogTitle className="text-lg sm:text-xl">{t('premium.unlockTitle')}</DialogTitle>
            <DialogDescription className="text-xs sm:text-sm">
              {t('premium.unlockSubtitle')}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-3 sm:space-y-4 mt-3 sm:mt-4">
            {/* Benefits list */}
            <div className="space-y-2 sm:space-y-3">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-center gap-2 sm:gap-3">
                  <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <benefit.icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-primary" />
                  </div>
                  <span className="text-xs sm:text-sm">{benefit.text}</span>
                </div>
              ))}
            </div>

            {/* Pricing options */}
            <div className="grid grid-cols-2 gap-2 sm:gap-3 pt-3 sm:pt-4">
              <button
                onClick={() => handleSubscribe('monthly')}
                disabled={loadingPlan !== null}
                className="flex flex-col items-center p-3 sm:p-4 rounded-xl border border-border hover:border-primary/50 hover:bg-primary/5 transition-all disabled:opacity-50"
              >
                {loadingPlan === 'monthly' ? (
                  <Loader2 className="h-5 w-5 animate-spin" />
                ) : (
                  <>
                    <span className="text-xs sm:text-sm text-muted-foreground">{t('premium.monthly')}</span>
                    <span className="text-base sm:text-lg font-bold mt-1">{t('premium.monthlyPrice')}</span>
                  </>
                )}
              </button>
              <button
                onClick={() => handleSubscribe('yearly')}
                disabled={loadingPlan !== null}
                className="relative flex flex-col items-center p-3 sm:p-4 rounded-xl border-2 border-primary bg-primary/5 hover:bg-primary/10 transition-all disabled:opacity-50"
              >
                <span className="absolute -top-2.5 px-2 py-0.5 bg-primary text-primary-foreground text-[0.625rem] sm:text-xs rounded-full">
                  {t('premium.yearlySave')}
                </span>
                {loadingPlan === 'yearly' ? (
                  <Loader2 className="h-5 w-5 animate-spin" />
                ) : (
                  <>
                    <span className="text-xs sm:text-sm text-muted-foreground">{t('premium.yearly')}</span>
                    <span className="text-base sm:text-lg font-bold mt-1">{t('premium.yearlyPrice')}</span>
                  </>
                )}
              </button>
            </div>


            <p className="text-[0.625rem] sm:text-xs text-muted-foreground text-center">
              {t('premium.terms')}
            </p>
          </div>
        </DialogContent>
      </Dialog>
    );
  }
);
