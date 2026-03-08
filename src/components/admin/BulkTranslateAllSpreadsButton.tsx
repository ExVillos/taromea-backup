import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Languages, Sparkles, Loader2, Check, X, AlertCircle } from 'lucide-react';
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
import { ScrollArea } from '@/components/ui/scroll-area';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { useLanguage, Language } from '@/contexts/LanguageContext';
import { CustomSpread, PositionTranslations } from '@/hooks/useCustomSpreads';

const SUPPORTED_LANGUAGES: Language[] = ['pl', 'en', 'de', 'nl', 'ru', 'uk', 'pt', 'it', 'es', 'fr', 'sv', 'no'];
const NON_PL_LANGUAGES = SUPPORTED_LANGUAGES.filter(lang => lang !== 'pl');

interface BulkTranslateAllSpreadsButtonProps {
  spreads: CustomSpread[];
  onTranslationComplete: () => void;
  disabled?: boolean;
}

interface MissingTranslations {
  missingNames: Language[];
  missingDescriptions: Language[];
  hasMissingPositions: boolean;
  hasMissingCustomFields: boolean;
  isComplete: boolean;
}

interface SpreadTranslationStatus {
  id: string;
  name: string;
  status: 'pending' | 'running' | 'done' | 'error' | 'skipped' | 'partial';
  error?: string;
  filledCount?: number;
}

// Check which translations are missing for a spread
function getMissingTranslations(spread: CustomSpread): MissingTranslations {
  const missingNames: Language[] = [];
  const missingDescriptions: Language[] = [];
  
  // Check names
  for (const lang of NON_PL_LANGUAGES) {
    const nameKey = `name_${lang}` as keyof CustomSpread;
    if (!spread[nameKey] || (spread[nameKey] as string).trim() === '') {
      missingNames.push(lang);
    }
  }
  
  // Check descriptions (only if source description exists)
  if (spread.description?.trim()) {
    for (const lang of NON_PL_LANGUAGES) {
      const descKey = `description_${lang}` as keyof CustomSpread;
      if (!spread[descKey] || (spread[descKey] as string).trim() === '') {
        missingDescriptions.push(lang);
      }
    }
  }
  
  // Check positions
  let hasMissingPositions = false;
  if (spread.positions && spread.positions.length > 0) {
    for (const pos of spread.positions) {
      for (const lang of NON_PL_LANGUAGES) {
        if (!pos.titles?.[lang] || !pos.descriptions?.[lang]) {
          hasMissingPositions = true;
          break;
        }
      }
      if (hasMissingPositions) break;
    }
  }
  
  // Check custom fields
  let hasMissingCustomFields = false;
  if (spread.custom_fields && spread.custom_fields.length > 0) {
    for (const field of spread.custom_fields) {
      for (const lang of NON_PL_LANGUAGES) {
        if (!field.labels?.[lang]) {
          hasMissingCustomFields = true;
          break;
        }
      }
      if (hasMissingCustomFields) break;
    }
  }
  
  const isComplete = 
    missingNames.length === 0 && 
    missingDescriptions.length === 0 && 
    !hasMissingPositions && 
    !hasMissingCustomFields;
  
  return {
    missingNames,
    missingDescriptions,
    hasMissingPositions,
    hasMissingCustomFields,
    isComplete
  };
}

export function BulkTranslateAllSpreadsButton({
  spreads,
  onTranslationComplete,
  disabled = false
}: BulkTranslateAllSpreadsButtonProps) {
  const { t } = useLanguage();
  const [isTranslating, setIsTranslating] = useState(false);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [showProgressDialog, setShowProgressDialog] = useState(false);
  const [progress, setProgress] = useState(0);
  const [spreadStatuses, setSpreadStatuses] = useState<SpreadTranslationStatus[]>([]);
  const [currentSpreadName, setCurrentSpreadName] = useState('');

  const activeSpreads = spreads.filter(s => s.is_active && s.name?.trim());

  const handleTranslateClick = () => {
    if (activeSpreads.length === 0) {
      toast.error('Brak aktywnych rozkładów do przetłumaczenia');
      return;
    }
    setShowConfirmDialog(true);
  };

  const startBulkTranslation = async () => {
    setShowConfirmDialog(false);
    setIsTranslating(true);
    setShowProgressDialog(true);
    setProgress(0);
    
    // Initialize statuses
    const initialStatuses: SpreadTranslationStatus[] = activeSpreads.map(s => ({
      id: s.id,
      name: s.name,
      status: 'pending'
    }));
    setSpreadStatuses(initialStatuses);

    let completed = 0;
    let errors = 0;
    let skipped = 0;
    let partial = 0;

    for (let i = 0; i < activeSpreads.length; i++) {
      const spread = activeSpreads[i];
      setCurrentSpreadName(spread.name);
      
      // Update status to running
      setSpreadStatuses(prev => prev.map(s => 
        s.id === spread.id ? { ...s, status: 'running' } : s
      ));

      try {
        // Check what translations are missing
        const missing = getMissingTranslations(spread);

        if (missing.isComplete) {
          setSpreadStatuses(prev => prev.map(s => 
            s.id === spread.id ? { ...s, status: 'skipped' } : s
          ));
          skipped++;
          completed++;
          setProgress(((completed) / activeSpreads.length) * 100);
          continue;
        }

        const updateData: Record<string, unknown> = {};
        let filledCount = 0;

        // Translate name and description only if needed
        if (missing.missingNames.length > 0 || missing.missingDescriptions.length > 0) {
          const { data: nameDescData, error: nameDescError } = await supabase.functions.invoke('translate-spread', {
            body: {
              name: spread.name.trim(),
              description: spread.description?.trim() || undefined,
              sourceLanguage: 'pl'
            }
          });

          if (!nameDescError && nameDescData?.translations) {
            for (const [lang, content] of Object.entries(nameDescData.translations)) {
              const typedContent = content as { name?: string; description?: string };
              if (lang !== 'pl') {
                // Only fill missing names
                if (missing.missingNames.includes(lang as Language) && typedContent.name) {
                  updateData[`name_${lang}`] = typedContent.name;
                  filledCount++;
                }
                // Only fill missing descriptions
                if (missing.missingDescriptions.includes(lang as Language) && typedContent.description) {
                  updateData[`description_${lang}`] = typedContent.description;
                  filledCount++;
                }
              }
            }
          }
        }

        // Translate positions only if needed
        if (missing.hasMissingPositions && spread.positions && spread.positions.length > 0) {
          const { data: posData, error: posError } = await supabase.functions.invoke('translate-spread', {
            body: {
              positions: spread.positions.map(p => ({
                index: p.index,
                title: p.title,
                description: p.description
              })),
              sourceLanguage: 'pl'
            }
          });

          if (!posError && posData?.positions) {
            const newPositions = spread.positions.map((pos, idx) => {
              const newTitles: PositionTranslations = { ...pos.titles, pl: pos.title };
              const newDescriptions: PositionTranslations = { ...pos.descriptions, pl: pos.description };

              for (const [lang, posArray] of Object.entries(posData.positions)) {
                if (lang === 'pl') continue;
                const translated = (posArray as Array<{ title: string; description: string }>)[idx];
                if (translated) {
                  // Only fill if missing
                  if (!pos.titles?.[lang as Language]) {
                    newTitles[lang as Language] = translated.title;
                    filledCount++;
                  }
                  if (!pos.descriptions?.[lang as Language]) {
                    newDescriptions[lang as Language] = translated.description;
                    filledCount++;
                  }
                }
              }

              return {
                ...pos,
                titles: newTitles,
                descriptions: newDescriptions
              };
            });
            updateData.positions = newPositions;
          }
        }

        // Translate custom fields only if needed
        if (missing.hasMissingCustomFields && spread.custom_fields && spread.custom_fields.length > 0) {
          const { data: fieldsData, error: fieldsError } = await supabase.functions.invoke('translate-spread', {
            body: {
              customFields: spread.custom_fields.map(f => ({
                id: f.id,
                label: f.labels?.pl || f.label || '',
                placeholder: f.placeholders?.pl || f.placeholder || ''
              })),
              sourceLanguage: 'pl'
            }
          });

          if (!fieldsError && fieldsData?.customFields) {
            const newCustomFields = spread.custom_fields.map((field, idx) => {
              const newLabels: Record<string, string> = { 
                ...field.labels,
                pl: field.labels?.pl || field.label || '' 
              };
              const newPlaceholders: Record<string, string> = { 
                ...field.placeholders,
                pl: field.placeholders?.pl || field.placeholder || '' 
              };

              for (const [lang, fieldArray] of Object.entries(fieldsData.customFields)) {
                if (lang === 'pl') continue;
                const translated = (fieldArray as Array<{ label: string; placeholder: string }>)[idx];
                if (translated) {
                  // Only fill if missing
                  if (!field.labels?.[lang]) {
                    newLabels[lang] = translated.label;
                    filledCount++;
                  }
                  if (translated.placeholder && !field.placeholders?.[lang]) {
                    newPlaceholders[lang] = translated.placeholder;
                    filledCount++;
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
            updateData.custom_fields = newCustomFields;
          }
        }

        // Save to database
        if (Object.keys(updateData).length > 0) {
          const { error: updateError } = await supabase
            .from('custom_spreads')
            .update(updateData)
            .eq('id', spread.id);

          if (updateError) throw updateError;
        }

        setSpreadStatuses(prev => prev.map(s => 
          s.id === spread.id ? { 
            ...s, 
            status: filledCount > 0 ? 'partial' : 'done',
            filledCount 
          } : s
        ));
        if (filledCount > 0) partial++;
      } catch (error) {
        const errorMsg = error instanceof Error ? error.message : 'Unknown error';
        setSpreadStatuses(prev => prev.map(s => 
          s.id === spread.id ? { ...s, status: 'error', error: errorMsg } : s
        ));
        errors++;
      }

      completed++;
      setProgress((completed / activeSpreads.length) * 100);
      
      // Small delay between spreads to avoid rate limiting
      if (i < activeSpreads.length - 1) {
        await new Promise(resolve => setTimeout(resolve, 500));
      }
    }

    setIsTranslating(false);
    setCurrentSpreadName('');

    // Show summary toast
    if (errors === 0 && skipped === activeSpreads.length) {
      toast.success('Wszystkie rozkłady mają kompletne tłumaczenia');
    } else if (errors === 0) {
      const filled = activeSpreads.length - skipped;
      toast.success(`Uzupełniono tłumaczenia w ${filled} rozkładach, ${skipped} było kompletnych`);
    } else {
      toast.warning(`Ukończono z ${errors} błędami`);
    }

    // Refresh spreads list
    setTimeout(() => {
      onTranslationComplete();
    }, 1000);
  };

  const getStatusIcon = (status: SpreadTranslationStatus['status']) => {
    switch (status) {
      case 'done':
        return <Check className="w-4 h-4 text-primary" />;
      case 'partial':
        return <Check className="w-4 h-4 text-gold" />;
      case 'running':
        return <Loader2 className="w-4 h-4 text-gold animate-spin" />;
      case 'error':
        return <X className="w-4 h-4 text-destructive" />;
      case 'skipped':
        return <Check className="w-4 h-4 text-muted-foreground" />;
      default:
        return <div className="w-4 h-4 rounded-full border border-muted-foreground/30" />;
    }
  };

  const getStatusColor = (status: SpreadTranslationStatus['status']) => {
    switch (status) {
      case 'done': return 'text-green-500';
      case 'partial': return 'text-gold';
      case 'running': return 'text-gold';
      case 'error': return 'text-destructive';
      case 'skipped': return 'text-muted-foreground';
      default: return 'text-muted-foreground/50';
    }
  };

  const getStatusLabel = (status: SpreadTranslationStatus) => {
    switch (status.status) {
      case 'skipped':
        return '(kompletny)';
      case 'partial':
        return `(uzupełniono ${status.filledCount || 0})`;
      case 'error':
        return status.error;
      default:
        return null;
    }
  };

  return (
    <>
      <Button
        onClick={handleTranslateClick}
        variant="outline"
        className="border-gold/30 text-gold hover:bg-gold/10"
        disabled={disabled || isTranslating || activeSpreads.length === 0}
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
              Tłumacz wszystkie rozkłady
            </motion.div>
          )}
        </AnimatePresence>
      </Button>

      {/* Confirmation Dialog */}
      <AlertDialog open={showConfirmDialog} onOpenChange={setShowConfirmDialog}>
        <AlertDialogContent className="bg-card border-gold/20">
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center gap-2">
              <Languages className="w-5 h-5 text-gold" />
              Tłumaczenie wszystkich rozkładów
            </AlertDialogTitle>
            <AlertDialogDescription className="space-y-2">
              <p>
                Ta operacja sprawdzi {activeSpreads.length} aktywnych rozkładów i uzupełni brakujące tłumaczenia na wszystkie 12 języków.
              </p>
              <p className="flex items-center gap-2 text-gold">
                <AlertCircle className="w-4 h-4" />
                Istniejące tłumaczenia nie zostaną nadpisane.
              </p>
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="border-gold/20">
              {t('common.cancel') || 'Anuluj'}
            </AlertDialogCancel>
            <AlertDialogAction onClick={startBulkTranslation} className="bg-gold hover:bg-gold/80 text-background">
              Rozpocznij uzupełnianie
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Progress Dialog */}
      <AlertDialog open={showProgressDialog} onOpenChange={() => {}}>
        <AlertDialogContent className="bg-card border-gold/20 max-w-lg">
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center gap-2">
              <Languages className="w-5 h-5 text-gold" />
              Uzupełnianie tłumaczeń
            </AlertDialogTitle>
            <AlertDialogDescription asChild>
              <div className="space-y-4 pt-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">
                      {isTranslating ? currentSpreadName : 'Zakończono'}
                    </span>
                    <span className="text-gold font-medium">
                      {Math.round(progress)}%
                    </span>
                  </div>
                  <Progress value={progress} className="h-2" />
                </div>
                
                <ScrollArea className="h-[200px] pr-4">
                  <div className="space-y-2">
                    {spreadStatuses.map(status => (
                      <div 
                        key={status.id} 
                        className="flex items-center gap-3 text-sm py-1"
                      >
                        {getStatusIcon(status.status)}
                        <span className={getStatusColor(status.status)}>
                          {status.name}
                        </span>
                        {getStatusLabel(status) && (
                          <span className="text-xs text-muted-foreground ml-auto truncate max-w-[150px]">
                            {getStatusLabel(status)}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              </div>
            </AlertDialogDescription>
          </AlertDialogHeader>
          
          {!isTranslating && (
            <AlertDialogFooter>
              <AlertDialogCancel 
                onClick={() => setShowProgressDialog(false)} 
                className="border-gold/20"
              >
                {t('common.close') || 'Zamknij'}
              </AlertDialogCancel>
            </AlertDialogFooter>
          )}
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
