import { useState } from 'react';
import { Crown, Calendar, Settings, Loader2, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { useSubscription } from '@/hooks/useSubscription';
import { UpgradeModal } from './UpgradeModal';
import { format } from 'date-fns';
import { pl, enUS } from 'date-fns/locale';
import { toast } from 'sonner';

export function SubscriptionCard() {
  const { language, t } = useLanguage();
  const { subscription, isPremium, loading, openCustomerPortal } = useSubscription();
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const [openingPortal, setOpeningPortal] = useState(false);
  const dateLocale = language === 'pl' ? pl : enUS;

  // Check if this is admin-granted premium
  const isAdminGrantedPremium = isPremium && 
    subscription?.plan_type === 'premium' && 
    !subscription?.stripe_subscription_id;

  const handleManageSubscription = async () => {
    setOpeningPortal(true);
    try {
      const result = await openCustomerPortal();
      if (result?.adminGranted) {
        toast.info(t('subscription.adminGrantedToast'));
      }
    } catch (error) {
      console.error('Error opening portal:', error);
    } finally {
      setOpeningPortal(false);
    }
  };

  if (loading) {
    return (
      <div className="p-4 rounded-xl bg-card/50 border border-gold/10 animate-pulse">
        <div className="h-20" />
      </div>
    );
  }

  const expiresAt = subscription?.expires_at 
    ? format(new Date(subscription.expires_at), 'PP', { locale: dateLocale })
    : null;

  return (
    <>
      <div className={`p-4 rounded-xl border ${isPremium ? 'bg-gradient-to-br from-primary/10 to-primary/5 border-primary/30' : 'bg-card/50 border-gold/10'}`}>
        <div className="flex items-start gap-4">
          <div className={`w-12 h-12 rounded-full flex items-center justify-center ${isPremium ? 'bg-primary/20' : 'bg-gold/10'}`}>
            <Crown className={`w-6 h-6 ${isPremium ? 'text-primary' : 'text-gold'}`} />
          </div>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs text-muted-foreground uppercase tracking-wider">
                {t('subscription.yourPlan')}
              </span>
            </div>
            
            <h3 className="font-semibold text-lg flex items-center gap-2">
              {isPremium ? t('subscription.premium') : t('subscription.free')}
              {isPremium && <Sparkles className="w-4 h-4 text-primary" />}
            </h3>
            
            <p className="text-sm text-muted-foreground">
              {isPremium 
                ? (isAdminGrantedPremium ? t('subscription.adminPremiumDesc') : t('subscription.premiumDesc')) 
                : t('subscription.freeDesc')}
            </p>

            {isPremium && expiresAt && (
              <p className="text-xs text-muted-foreground mt-2 flex items-center gap-1">
                <Calendar className="w-3 h-3" />
                {t('subscription.validUntil')}: {expiresAt}
              </p>
            )}
          </div>
        </div>

        <div className="mt-4">
          {isPremium ? (
            <Button
              variant="outline"
              className="w-full"
              onClick={handleManageSubscription}
              disabled={openingPortal}
            >
              {openingPortal ? (
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              ) : (
                <Settings className="w-4 h-4 mr-2" />
              )}
              {t('subscription.manage')}
            </Button>
          ) : (
            <Button
              variant="mystical"
              className="w-full"
              onClick={() => setShowUpgradeModal(true)}
            >
              <Crown className="w-4 h-4 mr-2" />
              {t('subscription.upgrade')}
            </Button>
          )}
        </div>
      </div>

      <UpgradeModal 
        open={showUpgradeModal} 
        onOpenChange={setShowUpgradeModal} 
      />
    </>
  );
}
