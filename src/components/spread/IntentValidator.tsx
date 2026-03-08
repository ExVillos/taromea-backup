import { motion, AnimatePresence } from 'framer-motion';
import { AlertCircle, CheckCircle, Lightbulb, Loader2, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/contexts/LanguageContext';
import { getSpreadUI } from '@/data/spreadTranslations';

interface IntentValidationState {
  isValid: boolean;
  message: string;
  suggestion?: string;
}

interface IntentValidatorProps {
  validation: IntentValidationState | null;
  isValidating: boolean;
  onApplySuggestion?: (suggestion: string) => void;
  onDismiss?: () => void;
  className?: string;
}

export function IntentValidator({ 
  validation, 
  isValidating, 
  onApplySuggestion, 
  onDismiss,
  className 
}: IntentValidatorProps) {
  const { language, t } = useLanguage();

  if (isValidating) {
    return (
      <motion.div 
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className={cn("flex items-center gap-2 text-muted-foreground p-3 bg-card/30 rounded-lg", className)}
      >
        <Loader2 className="w-4 h-4 animate-spin" />
        <span className="text-sm">{getSpreadUI('validatingIntention', language)}</span>
      </motion.div>
    );
  }

  if (!validation) return null;

  return (
    <AnimatePresence>
      <motion.div 
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        className={cn(
          "rounded-lg p-3 mt-2",
          validation.isValid 
            ? "bg-emerald-500/10 border border-emerald-500/30" 
            : "bg-amber-500/10 border border-amber-500/30",
          className
        )}
      >
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-start gap-2 flex-1">
            {validation.isValid ? (
              <CheckCircle className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
            )}
            <div className="flex-1">
              <p className={cn(
                "text-sm",
                validation.isValid ? "text-emerald-200" : "text-amber-200"
              )}>
                {validation.message}
              </p>
              
              {validation.suggestion && !validation.isValid && onApplySuggestion && (
                <div className="mt-2 p-2 bg-background/30 rounded border border-amber-500/20">
                  <p className="text-xs text-amber-100/80 mb-2 italic">
                    "{validation.suggestion}"
                  </p>
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => onApplySuggestion(validation.suggestion!)}
                    className="h-7 text-xs text-amber-300 hover:text-amber-200 hover:bg-amber-500/20"
                  >
                    <Lightbulb className="w-3 h-3 mr-1" />
                    {t('intent.useSuggestion')}
                  </Button>
                </div>
              )}
            </div>
          </div>
          
          {onDismiss && (
            <Button
              variant="ghost"
              size="icon"
              className="h-6 w-6 shrink-0 text-muted-foreground hover:text-foreground"
              onClick={onDismiss}
            >
              <X className="w-3 h-3" />
            </Button>
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
