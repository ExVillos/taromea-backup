import { AlertTriangle } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';

interface ProfanityWarningDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  detectedWords: string[];
  onConfirm: () => void;
  onCancel: () => void;
}

export function ProfanityWarningDialog({
  open,
  onOpenChange,
  detectedWords,
  onConfirm,
  onCancel,
}: ProfanityWarningDialogProps) {
  const { t } = useLanguage();

  // Censor the detected words for display
  const censoredWords = detectedWords.map(word => {
    if (word.length <= 2) return '**';
    return word[0] + '*'.repeat(word.length - 2) + word[word.length - 1];
  });

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-full bg-destructive/20">
              <AlertTriangle className="h-6 w-6 text-destructive" />
            </div>
            <AlertDialogTitle>{t('profanity.title')}</AlertDialogTitle>
          </div>
          <AlertDialogDescription className="space-y-3">
            <p>{t('profanity.description')}</p>
            <div className="p-3 bg-destructive/10 rounded-lg border border-destructive/20">
              <p className="text-sm font-medium text-destructive mb-1">{t('profanity.detectedLabel')}</p>
              <p className="text-sm text-destructive/80 font-mono">
                {censoredWords.join(', ')}
              </p>
            </div>
            <p className="text-sm text-muted-foreground italic">{t('profanity.warning')}</p>
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel onClick={onCancel}>{t('profanity.edit')}</AlertDialogCancel>
          <AlertDialogAction
            onClick={onConfirm}
            className="bg-destructive hover:bg-destructive/90"
          >
            {t('profanity.sendAnyway')}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
