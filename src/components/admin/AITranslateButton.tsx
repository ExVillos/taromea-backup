import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Languages, Sparkles, Loader2, ChevronDown, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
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
import { useAITranslation, TranslateSpreadOptions } from '@/hooks/useAITranslation';
import { useLanguage, languageFlags, languageNames, Language } from '@/contexts/LanguageContext';

const SUPPORTED_LANGUAGES: Language[] = ['pl', 'en', 'de', 'nl', 'ru', 'uk', 'pt', 'it', 'es', 'fr', 'sv', 'no'];

export interface DescriptionTranslations {
  pl: string;
  en: string;
  de: string;
  nl: string;
  ru: string;
  uk: string;
  pt: string;
  it: string;
  es: string;
  fr: string;
  sv: string;
  no: string;
}

interface AITranslateButtonProps {
  spreadName?: string;
  descriptions: DescriptionTranslations;
  onTranslated: (descriptions: DescriptionTranslations, translatedName?: string) => void;
  sourceLanguage?: Language;
  variant?: 'default' | 'compact';
  className?: string;
}

export function AITranslateButton({
  spreadName,
  descriptions,
  onTranslated,
  sourceLanguage = 'pl',
  variant = 'default',
  className = ''
}: AITranslateButtonProps) {
  const { translateSpread, isTranslating } = useAITranslation();
  const { t } = useLanguage();
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [pendingAction, setPendingAction] = useState<'all' | 'missing' | null>(null);

  // Check which languages have content
  const getFilledLanguages = (): Language[] => {
    return SUPPORTED_LANGUAGES.filter(lang => descriptions[lang]?.trim());
  };

  const getMissingLanguages = (): Language[] => {
    return SUPPORTED_LANGUAGES.filter(lang => !descriptions[lang]?.trim());
  };

  const hasExistingTranslations = (): boolean => {
    const filled = getFilledLanguages();
    // More than just the source language has content
    return filled.length > 1 || (filled.length === 1 && !filled.includes(sourceLanguage));
  };

  const buildExistingTranslations = (): Record<string, { name?: string; description?: string }> => {
    const existing: Record<string, { name?: string; description?: string }> = {};
    for (const lang of SUPPORTED_LANGUAGES) {
      if (descriptions[lang]?.trim()) {
        existing[lang] = { description: descriptions[lang] };
      }
    }
    return existing;
  };

  const handleTranslate = async (mode: 'all' | 'missing') => {
    // Check if we would overwrite existing translations
    if (mode === 'all' && hasExistingTranslations()) {
      setPendingAction('all');
      setShowConfirmDialog(true);
      return;
    }

    await executeTranslation(mode);
  };

  const executeTranslation = async (mode: 'all' | 'missing') => {
    const sourceDescription = descriptions[sourceLanguage];
    
    if (!sourceDescription?.trim() && !spreadName?.trim()) {
      return;
    }

    const options: TranslateSpreadOptions = {
      name: spreadName?.trim() || undefined,
      description: sourceDescription?.trim() || undefined,
      sourceLanguage,
      onlyMissing: mode === 'missing',
      existingTranslations: mode === 'missing' ? buildExistingTranslations() : undefined
    };

    const result = await translateSpread(options);

    if (result?.translations) {
      const newDescriptions: DescriptionTranslations = { ...descriptions };
      let translatedName: string | undefined;

      for (const lang of SUPPORTED_LANGUAGES) {
        const translation = result.translations[lang];
        if (translation?.description) {
          newDescriptions[lang] = translation.description;
        }
        if (lang !== sourceLanguage && translation?.name) {
          translatedName = translation.name;
        }
      }

      onTranslated(newDescriptions, translatedName);
    }

    setShowConfirmDialog(false);
    setPendingAction(null);
  };

  const handleConfirm = async () => {
    if (pendingAction) {
      await executeTranslation(pendingAction);
    }
  };

  const missingCount = getMissingLanguages().length;
  const sourceHasContent = descriptions[sourceLanguage]?.trim() || spreadName?.trim();

  if (!sourceHasContent) {
    return null;
  }

  if (variant === 'compact') {
    return (
      <>
        <Button
          onClick={() => handleTranslate('all')}
          variant="ghost"
          size="sm"
          disabled={isTranslating}
          className={`h-7 text-xs text-gold hover:bg-gold/10 ${className}`}
        >
          {isTranslating ? (
            <>
              <Loader2 className="w-3 h-3 mr-1 animate-spin" />
              {t('admin.translating') || 'Tłumaczę...'}
            </>
          ) : (
            <>
              <Sparkles className="w-3 h-3 mr-1" />
              AI
            </>
          )}
        </Button>

        <AlertDialog open={showConfirmDialog} onOpenChange={setShowConfirmDialog}>
          <AlertDialogContent className="bg-card border-gold/20">
            <AlertDialogHeader>
              <AlertDialogTitle className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-amber-500" />
                {t('admin.confirmOverwrite') || 'Nadpisać istniejące tłumaczenia?'}
              </AlertDialogTitle>
              <AlertDialogDescription>
                Niektóre języki mają już tłumaczenia. Czy chcesz je nadpisać nowymi tłumaczeniami AI?
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel className="border-gold/20">
                {t('common.cancel') || 'Anuluj'}
              </AlertDialogCancel>
              <AlertDialogAction onClick={handleConfirm} className="bg-gold hover:bg-gold/80 text-background">
                {t('admin.overwrite') || 'Nadpisz'}
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </>
    );
  }

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="outline"
            size="sm"
            disabled={isTranslating}
            className={`border-gold/30 text-gold hover:bg-gold/10 ${className}`}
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
                  {t('admin.translateAI') || 'Przetłumacz AI'}
                  <ChevronDown className="w-4 h-4 ml-2" />
                </motion.div>
              )}
            </AnimatePresence>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="bg-card border-gold/20">
          <DropdownMenuItem
            onClick={() => handleTranslate('all')}
            className="cursor-pointer"
          >
            <Languages className="w-4 h-4 mr-2" />
            {t('admin.translateAll') || 'Przetłumacz wszystko'}
            <span className="ml-auto text-xs text-muted-foreground">12 języków</span>
          </DropdownMenuItem>
          
          {missingCount > 0 && (
            <DropdownMenuItem
              onClick={() => handleTranslate('missing')}
              className="cursor-pointer"
            >
              <Sparkles className="w-4 h-4 mr-2" />
              {t('admin.translateMissing') || 'Uzupełnij brakujące'}
              <span className="ml-auto text-xs text-muted-foreground">{missingCount}</span>
            </DropdownMenuItem>
          )}
          
          <DropdownMenuSeparator className="bg-gold/10" />
          
          <div className="px-2 py-1.5 text-xs text-muted-foreground">
            {t('admin.sourceLanguage') || 'Język źródłowy'}: {languageFlags[sourceLanguage]} {languageNames[sourceLanguage]}
          </div>
        </DropdownMenuContent>
      </DropdownMenu>

      <AlertDialog open={showConfirmDialog} onOpenChange={setShowConfirmDialog}>
        <AlertDialogContent className="bg-card border-gold/20">
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-amber-500" />
              {t('admin.confirmOverwrite') || 'Nadpisać istniejące tłumaczenia?'}
            </AlertDialogTitle>
            <AlertDialogDescription>
              Niektóre języki mają już tłumaczenia. Czy chcesz je nadpisać nowymi tłumaczeniami AI?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="border-gold/20">
              {t('common.cancel') || 'Anuluj'}
            </AlertDialogCancel>
            <AlertDialogAction onClick={handleConfirm} className="bg-gold hover:bg-gold/80 text-background">
              {t('admin.overwrite') || 'Nadpisz'}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
