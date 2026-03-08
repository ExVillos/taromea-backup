import { motion } from 'framer-motion';
import { Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';

interface CommunitySpreadBannerProps {
  onOpenCommunitySpreads: () => void;
}

export function CommunitySpreadBanner({ onOpenCommunitySpreads }: CommunitySpreadBannerProps) {
  const { t } = useLanguage();

  return (
    <div className="px-4 mb-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35 }}
        className="bg-gradient-to-r from-cosmic/30 to-mystic/30 rounded-2xl p-5 border border-gold/20"
      >
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
          <div className="flex-1">
            <h3 className="font-display text-foreground mb-1 flex items-center gap-2">
              <Users className="w-5 h-5 text-gold" />
              {t('communitySpreads.title')}
            </h3>
            <p className="text-sm text-muted-foreground">
              {t('communitySpreads.subtitle')}
            </p>
          </div>
          <Button 
            variant="mystical" 
            size="default"
            className="w-full sm:w-auto sm:size-lg"
            onClick={onOpenCommunitySpreads}
          >
            {t('communitySpreads.seeMore')}
          </Button>
        </div>
      </motion.div>
    </div>
  );
}
