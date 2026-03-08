import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { PageHeader } from '@/components/PageHeader';
import { GuideSelector } from '@/components/GuideSelector';
import { useLanguage } from '@/contexts/LanguageContext';
import { useGuide } from '@/contexts/GuideContext';
import { useProfile } from '@/hooks/useProfile';
import { useSubscription } from '@/hooks/useSubscription';
import { UpgradeModal } from '@/components/premium';
import { guides } from '@/data/guides';
import { toast } from 'sonner';

interface GuideSelectionViewProps {
  onBack: () => void;
}

export function GuideSelectionView({ onBack }: GuideSelectionViewProps) {
  const { t } = useLanguage();
  const { selectedGuideId, setSelectedGuideId } = useGuide();
  const { setFavoriteGuide } = useProfile();
  const { canUseGuide } = useSubscription();
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);

  const selectedGuide = guides.find(g => g.id === selectedGuideId);

  const handleGuideSelect = async (guideId: string) => {
    setSelectedGuideId(guideId);
    const result = await setFavoriteGuide(guideId);
    
    if (result.error) {
      toast.error(t('guideSelection.saveError'));
    } else {
      toast.success(t('guideSelection.saveSuccess'));
    }
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        className="min-h-screen bg-background"
      >
        <PageHeader title={t('guideSelection.title')} onBack={onBack} />

        <div className="p-4 space-y-6 pb-nav">
          <p className="text-muted-foreground text-center">
            {t('guideSelection.subtitle')}
          </p>

          {selectedGuide && (
            <div className="text-center text-sm text-muted-foreground">
              {t('guideSelection.current')}: <span className="text-primary font-medium">{selectedGuide.name}</span>
            </div>
          )}

          <GuideSelector 
            guides={guides}
            selectedId={selectedGuideId}
            onSelect={handleGuideSelect}
            canUseGuide={canUseGuide}
            onPremiumAttempt={() => setShowUpgradeModal(true)}
          />
        </div>
      </motion.div>
      
      <UpgradeModal
        open={showUpgradeModal}
        onOpenChange={setShowUpgradeModal}
        feature="all_guides"
      />
    </>
  );
}
