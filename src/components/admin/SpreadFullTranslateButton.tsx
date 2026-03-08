import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Languages, Sparkles, Loader2, Check, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';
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
import { Progress } from '@/components/ui/progress';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { useLanguage, Language } from '@/contexts/LanguageContext';
import { DescriptionTranslations } from './DescriptionEditor';
import { SpreadPosition, CustomField, CustomFieldLabels, PositionTranslations } from '@/hooks/useCustomSpreads';

const SUPPORTED_LANGUAGES: Language[] = ['pl', 'en', 'de', 'nl', 'ru', 'uk', 'pt', 'it', 'es', 'fr', 'sv', 'no'];

interface SpreadFullTranslateButtonProps {
  spreadName: string;
  descriptions: DescriptionTranslations;
  positions: SpreadPosition[];
  customFields: CustomField[];
  onTranslationComplete: (result: TranslationResult) => void;
  disabled?: boolean;
}

export interface TranslationResult {
  nameEn?: string;
  descriptions: DescriptionTranslations;
  positions: SpreadPosition[];
  customFields: CustomField[];
}

type TranslationStep = 'name' | 'descriptions' | 'positions' | 'fields';

interface StepStatus {
  status: 'pending' | 'running' | 'done' | 'error';
  error?: string;
}

export function SpreadFullTranslateButton({
  spreadName,
  descriptions,
  positions,
  customFields,
  onTranslationComplete,
  disabled = false
}: SpreadFullTranslateButtonProps) {
  const { t } = useLanguage();
  const [isTranslating, setIsTranslating] = useState(false);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [showProgressDialog, setShowProgressDialog] = useState(false);
  const [progress, setProgress] = useState(0);
  const [stepStatuses, setStepStatuses] = useState<Record<TranslationStep, StepStatus>>({
    name: { status: 'pending' },
    descriptions: { status: 'pending' },
    positions: { status: 'pending' },
    fields: { status: 'pending' }
  });

  const hasExistingTranslations = () => {
    // Check if any non-Polish language has content
    for (const lang of SUPPORTED_LANGUAGES) {
      if (lang === 'pl') continue;
      if (descriptions[lang]?.trim()) return true;
    }
    // Check positions
    for (const pos of positions) {
      if (pos.titles) {
        for (const lang of SUPPORTED_LANGUAGES) {
          if (lang === 'pl' && pos.titles[lang]) continue;
          if (pos.titles[lang as Language]) return true;
        }
      }
    }
    // Check custom fields
    for (const field of customFields) {
      if (field.labels) {
        for (const lang of SUPPORTED_LANGUAGES) {
          if (lang === 'pl') continue;
          if (field.labels[lang as keyof CustomFieldLabels]) return true;
        }
      }
    }
    return false;
  };

  const handleTranslateClick = () => {
    if (hasExistingTranslations()) {
      setShowConfirmDialog(true);
    } else {
      startTranslation();
    }
  };

  const updateStepStatus = (step: TranslationStep, status: StepStatus['status'], error?: string) => {
    setStepStatuses(prev => ({
      ...prev,
      [step]: { status, error }
    }));
  };

  const startTranslation = async () => {
    setShowConfirmDialog(false);
    setIsTranslating(true);
    setShowProgressDialog(true);
    setProgress(0);
    setStepStatuses({
      name: { status: 'pending' },
      descriptions: { status: 'pending' },
      positions: { status: 'pending' },
      fields: { status: 'pending' }
    });

    const result: TranslationResult = {
      descriptions: { ...descriptions },
      positions: [...positions],
      customFields: [...customFields]
    };

    const totalSteps = 4;
    let completedSteps = 0;

    try {
      // Step 1: Translate name and descriptions
      updateStepStatus('name', 'running');
      updateStepStatus('descriptions', 'running');
      
      if (spreadName.trim() || descriptions.pl?.trim()) {
        const { data: nameDescData, error: nameDescError } = await supabase.functions.invoke('translate-spread', {
          body: {
            name: spreadName.trim() || undefined,
            description: descriptions.pl?.trim() || undefined,
            sourceLanguage: 'pl'
          }
        });

        if (nameDescError) throw new Error(nameDescError.message);
        if (nameDescData?.error) throw new Error(nameDescData.error);

        if (nameDescData?.translations) {
          for (const [lang, content] of Object.entries(nameDescData.translations)) {
            const typedContent = content as { name?: string; description?: string };
            if (lang === 'en' && typedContent.name) {
              result.nameEn = typedContent.name;
            }
            if (typedContent.description) {
              result.descriptions[lang as Language] = typedContent.description;
            }
          }
        }
        
        updateStepStatus('name', 'done');
        updateStepStatus('descriptions', 'done');
      } else {
        updateStepStatus('name', 'done');
        updateStepStatus('descriptions', 'done');
      }
      
      completedSteps += 2;
      setProgress((completedSteps / totalSteps) * 100);

      // Step 2: Translate positions
      updateStepStatus('positions', 'running');
      
      if (positions.length > 0) {
        const { data: posData, error: posError } = await supabase.functions.invoke('translate-spread', {
          body: {
            positions: positions.map(p => ({
              index: p.index,
              title: p.title,
              description: p.description
            })),
            sourceLanguage: 'pl'
          }
        });

        if (posError) throw new Error(posError.message);
        if (posData?.error) throw new Error(posData.error);

        if (posData?.positions) {
          result.positions = positions.map((pos, i) => {
            const newTitles: PositionTranslations = { pl: pos.title };
            const newDescriptions: PositionTranslations = { pl: pos.description };

            for (const [lang, posArray] of Object.entries(posData.positions)) {
              if (lang === 'pl') continue;
              const translated = (posArray as Array<{ title: string; description: string }>)[i];
              if (translated) {
                newTitles[lang as Language] = translated.title;
                newDescriptions[lang as Language] = translated.description;
              }
            }

            return {
              ...pos,
              titles: { ...pos.titles, ...newTitles },
              descriptions: { ...pos.descriptions, ...newDescriptions }
            };
          });
        }
        
        updateStepStatus('positions', 'done');
      } else {
        updateStepStatus('positions', 'done');
      }
      
      completedSteps++;
      setProgress((completedSteps / totalSteps) * 100);

      // Step 3: Translate custom fields
      updateStepStatus('fields', 'running');
      
      if (customFields.length > 0) {
        const { data: fieldsData, error: fieldsError } = await supabase.functions.invoke('translate-spread', {
          body: {
            customFields: customFields.map(f => ({
              id: f.id,
              label: f.labels?.pl || f.label || '',
              placeholder: f.placeholders?.pl || f.placeholder || ''
            })),
            sourceLanguage: 'pl'
          }
        });

        if (fieldsError) throw new Error(fieldsError.message);
        if (fieldsData?.error) throw new Error(fieldsData.error);

        if (fieldsData?.customFields) {
          result.customFields = customFields.map((field, i) => {
            const emptyLabels: CustomFieldLabels = {
              pl: '', en: '', de: '', nl: '', ru: '', uk: '', pt: '', it: '', es: '', fr: '', sv: '', no: ''
            };
            
            const newLabels: CustomFieldLabels = { 
              ...emptyLabels,
              ...field.labels,
              pl: field.labels?.pl || field.label || ''
            };
            const newPlaceholders: CustomFieldLabels = { 
              ...emptyLabels,
              ...field.placeholders,
              pl: field.placeholders?.pl || field.placeholder || ''
            };

            for (const [lang, fieldArray] of Object.entries(fieldsData.customFields)) {
              if (lang === 'pl') continue;
              const translated = (fieldArray as Array<{ label: string; placeholder: string }>)[i];
              if (translated) {
                newLabels[lang as keyof CustomFieldLabels] = translated.label;
                if (translated.placeholder) {
                  newPlaceholders[lang as keyof CustomFieldLabels] = translated.placeholder;
                }
              }
            }

            return {
              ...field,
              labels: newLabels,
              label_en: newLabels.en || field.label_en,
              placeholders: newPlaceholders
            };
          });
        }
        
        updateStepStatus('fields', 'done');
      } else {
        updateStepStatus('fields', 'done');
      }
      
      completedSteps++;
      setProgress(100);

      // Success!
      setTimeout(() => {
        setShowProgressDialog(false);
        onTranslationComplete(result);
        toast.success(t('admin.translationSuccess') || 'Tłumaczenia zostały dodane');
      }, 500);

    } catch (error) {
      const errorMsg = error instanceof Error ? error.message : 'Translation failed';
      toast.error(t('admin.translationError') || 'Błąd tłumaczenia', {
        description: errorMsg
      });
      
      // Mark current running steps as error
      setStepStatuses(prev => {
        const updated = { ...prev };
        for (const [key, value] of Object.entries(updated)) {
          if (value.status === 'running') {
            updated[key as TranslationStep] = { status: 'error', error: errorMsg };
          }
        }
        return updated;
      });
    } finally {
      setIsTranslating(false);
    }
  };

  const getStepIcon = (status: StepStatus['status']) => {
    switch (status) {
      case 'done':
        return <Check className="w-4 h-4 text-primary" />;
      case 'running':
        return <Loader2 className="w-4 h-4 text-gold animate-spin" />;
      case 'error':
        return <AlertTriangle className="w-4 h-4 text-destructive" />;
      default:
        return <div className="w-4 h-4 rounded-full border border-muted-foreground/30" />;
    }
  };

  const getStepTextColor = (status: StepStatus['status']) => {
    switch (status) {
      case 'done': return 'text-primary';
      case 'running': return 'text-gold';
      case 'error': return 'text-destructive';
      default: return 'text-muted-foreground';
    }
  };

  const stepLabels: Record<TranslationStep, string> = {
    name: 'Nazwa rozkładu',
    descriptions: 'Opisy wielojęzyczne',
    positions: 'Pozycje kart',
    fields: 'Dodatkowe pola'
  };

  return (
    <>
      <Button
        onClick={handleTranslateClick}
        variant="outline"
        size="sm"
        disabled={disabled || isTranslating || !spreadName.trim()}
        className="border-gold/30 text-gold hover:bg-gold/10"
      >
        <AnimatePresence mode="wait">
          {isTranslating ? (
            <motion.div
              key="loading"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="flex items-center"
            >
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              {t('admin.translating') || 'Tłumaczę...'}
            </motion.div>
          ) : (
            <motion.div
              key="idle"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="flex items-center"
            >
              <Languages className="w-4 h-4 mr-2" />
              <Sparkles className="w-3 h-3 mr-1" />
              {t('admin.translateAll') || 'Przetłumacz wszystko'}
            </motion.div>
          )}
        </AnimatePresence>
      </Button>

      {/* Confirmation Dialog */}
      <AlertDialog open={showConfirmDialog} onOpenChange={setShowConfirmDialog}>
        <AlertDialogContent className="bg-card border-gold/20">
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-amber-500" />
              {t('admin.confirmOverwrite') || 'Nadpisać istniejące tłumaczenia?'}
            </AlertDialogTitle>
            <AlertDialogDescription>
              Niektóre elementy mają już tłumaczenia. Czy chcesz je nadpisać nowymi tłumaczeniami AI?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="border-gold/20">
              {t('common.cancel') || 'Anuluj'}
            </AlertDialogCancel>
            <AlertDialogAction onClick={startTranslation} className="bg-gold hover:bg-gold/80 text-background">
              {t('admin.overwrite') || 'Nadpisz'}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Progress Dialog */}
      <AlertDialog open={showProgressDialog} onOpenChange={() => {}}>
        <AlertDialogContent className="bg-card border-gold/20">
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center gap-2">
              <Languages className="w-5 h-5 text-gold" />
              Tłumaczenie rozkładu
            </AlertDialogTitle>
            <AlertDialogDescription asChild>
              <div className="space-y-4 pt-4">
                <Progress value={progress} className="h-2" />
                
                <div className="space-y-2">
                  {(Object.keys(stepStatuses) as TranslationStep[]).map(step => (
                    <div 
                      key={step} 
                      className="flex items-center gap-3 text-sm"
                    >
                      {getStepIcon(stepStatuses[step].status)}
                      <span className={getStepTextColor(stepStatuses[step].status)}>
                        {stepLabels[step]}
                      </span>
                      {stepStatuses[step].error && (
                        <span className="text-xs text-destructive/80 ml-auto">
                          {stepStatuses[step].error}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </AlertDialogDescription>
          </AlertDialogHeader>
          
          {!isTranslating && Object.values(stepStatuses).some(s => s.status === 'error') && (
            <AlertDialogFooter>
              <AlertDialogCancel 
                onClick={() => setShowProgressDialog(false)} 
                className="border-gold/20"
              >
                Zamknij
              </AlertDialogCancel>
            </AlertDialogFooter>
          )}
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
