import React, { ReactNode, useState } from 'react';
import { Crown, Lock } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useSubscription, PremiumFeature } from '@/hooks/useSubscription';
import { UpgradeModal } from './UpgradeModal';
import { cn } from '@/lib/utils';

interface PremiumGateProps {
  feature: PremiumFeature;
  children: ReactNode;
  fallback?: ReactNode;
  showLockOverlay?: boolean;
  className?: string;
}

const featureLabelKeys: Record<PremiumFeature, string> = {
  unlimited_spreads: 'premiumGate.unlimitedSpreads',
  advanced_spreads: 'premiumGate.advancedSpreads',
  all_guides: 'premiumGate.allGuides',
  full_follow_ups: 'premiumGate.fullFollowUps',
  ai_card_message: 'premiumGate.aiCardMessage',
  ai_requests: 'premiumGate.aiRequests',
  calendar_view: 'premiumGate.calendarView',
  unlimited_journal: 'premiumGate.unlimitedJournal',
  all_lessons: 'premiumGate.allLessons',
  create_community_spreads: 'premiumGate.createCommunitySpreads',
  comment_spreads: 'premiumGate.commentSpreads',
  full_horoscope: 'premiumGate.fullHoroscope',
  all_themes: 'premiumGate.allThemes',
  theme_creator: 'premiumGate.themeCreator',
  mentor_chat: 'premiumGate.mentorChat',
};

export const PremiumGate = React.forwardRef<HTMLDivElement, PremiumGateProps>(
  function PremiumGate({ 
    feature, 
    children, 
    fallback, 
    showLockOverlay = false,
    className 
  }, ref) {
    const { t } = useLanguage();
    const { canUseFeature } = useSubscription();
    const [showModal, setShowModal] = useState(false);

    const hasAccess = canUseFeature(feature);

    if (hasAccess) {
      return <>{children}</>;
    }

    if (fallback) {
      return <>{fallback}</>;
    }

    const featureLabel = t(featureLabelKeys[feature] || feature);

    if (showLockOverlay) {
      return (
        <div ref={ref} className={cn("relative min-h-[200px]", className)}>
          <div className="opacity-50 pointer-events-none blur-sm">
            {children}
          </div>
          <div 
            className="absolute inset-0 flex flex-col items-center justify-center bg-background/80 backdrop-blur-sm cursor-pointer"
            onClick={() => setShowModal(true)}
          >
            <div className="flex flex-col items-center gap-3 p-6 rounded-xl bg-card/90 border border-primary/20 shadow-lg max-w-[90%]">
              <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                <Crown className="w-6 h-6 text-primary" />
              </div>
              <p className="text-sm font-medium text-center">
                {t('premiumGate.premiumFeature')}
              </p>
              <p className="text-xs text-muted-foreground text-center">
                {featureLabel}
              </p>
              <button className="mt-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors">
                {t('premiumGate.unlock')}
              </button>
            </div>
          </div>
          <UpgradeModal 
            open={showModal} 
            onOpenChange={setShowModal}
            feature={feature}
          />
        </div>
      );
    }

    return (
      <div 
        ref={ref}
        className={cn(
          "flex items-center gap-2 p-3 rounded-lg bg-muted/50 border border-border cursor-pointer hover:bg-muted/70 transition-colors",
          className
        )}
        onClick={() => setShowModal(true)}
      >
        <Lock className="w-4 h-4 text-muted-foreground" />
        <span className="text-sm text-muted-foreground">
          {featureLabel} - Premium
        </span>
        <Crown className="w-4 h-4 text-primary ml-auto" />
        <UpgradeModal 
          open={showModal} 
          onOpenChange={setShowModal}
          feature={feature}
        />
      </div>
    );
  }
);
