import { motion } from 'framer-motion';
import { Lock, Save, Shuffle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';

interface FollowUpExhaustedProps {
  onSaveToJournal: () => void;
  onNewSpread: () => void;
  isSaved?: boolean;
  canSave?: boolean;
}

export function FollowUpExhausted({ 
  onSaveToJournal, 
  onNewSpread, 
  isSaved,
  canSave = true 
}: FollowUpExhaustedProps) {
  const { t } = useLanguage();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-5"
    >
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-full bg-amber-500/20 flex items-center justify-center">
          <Lock className="w-5 h-5 text-amber-400" />
        </div>
        <div>
          <h4 className="font-medium text-amber-200">
            {t('followUp.limitReached')}
          </h4>
          <p className="text-xs text-amber-200/60">
            {t('followUp.sessionEnded')}
          </p>
        </div>
      </div>

      <p className="text-sm text-amber-200/80 mb-4">
        {t('followUp.saveOrNew')}
      </p>

      <div className="flex gap-3">
        {canSave && (
          <Button 
            variant="outline" 
            className="flex-1 border-amber-500/30 hover:bg-amber-500/10"
            onClick={onSaveToJournal}
            disabled={isSaved}
          >
            <Save className="w-4 h-4" />
            {isSaved ? t('followUp.saved') : t('followUp.saveToJournal')}
          </Button>
        )}
        <Button 
          variant="mystical" 
          className="flex-1"
          onClick={onNewSpread}
        >
          <Shuffle className="w-4 h-4" />
          {t('followUp.newSpread')}
        </Button>
      </div>
    </motion.div>
  );
}
