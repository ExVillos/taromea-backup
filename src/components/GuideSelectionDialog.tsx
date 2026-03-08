import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { GuideSelector } from '@/components/GuideSelector';
import { useLanguage } from '@/contexts/LanguageContext';
import { useGuide } from '@/contexts/GuideContext';
import { useProfile } from '@/hooks/useProfile';
import { useSubscription } from '@/hooks/useSubscription';
import { UpgradeModal } from '@/components/premium';
import { guides } from '@/data/guides';

interface GuideSelectionDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function GuideSelectionDialog({ open, onOpenChange }: GuideSelectionDialogProps) {
  const { t } = useLanguage();
  const { selectedGuideId, setSelectedGuideId } = useGuide();
  const { setFavoriteGuide } = useProfile();
  const { canUseGuide } = useSubscription();
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);

  const handleSelect = (guideId: string) => {
    setSelectedGuideId(guideId);
    setFavoriteGuide(guideId);
    onOpenChange(false);
  };

  return (
    <>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="max-w-lg max-h-[85vh] overflow-hidden bg-card/95 backdrop-blur-xl border border-gold/20">
          <DialogHeader>
            <DialogTitle className="font-display text-xl text-gold-gradient">
              {t('guideSelection.title')}
            </DialogTitle>
            <p className="text-sm text-muted-foreground">
              {t('guideSelection.dialogSubtitle')}
            </p>
          </DialogHeader>
          <div className="overflow-y-auto max-h-[60vh] pr-2 -mr-2">
            <GuideSelector 
              guides={guides}
              selectedId={selectedGuideId}
              onSelect={handleSelect}
              canUseGuide={canUseGuide}
              onPremiumAttempt={() => setShowUpgradeModal(true)}
            />
          </div>
        </DialogContent>
      </Dialog>
      
      <UpgradeModal
        open={showUpgradeModal}
        onOpenChange={setShowUpgradeModal}
        feature="all_guides"
      />
    </>
  );
}
