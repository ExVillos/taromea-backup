import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Languages, Sparkles, Loader2 } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useLanguage, Language } from '@/contexts/LanguageContext';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

const SUPPORTED_LANGUAGES: { code: Language; label: string; flag: string }[] = [
  { code: 'pl', label: 'Polski', flag: '🇵🇱' },
  { code: 'en', label: 'English', flag: '🇬🇧' },
  { code: 'de', label: 'Deutsch', flag: '🇩🇪' },
  { code: 'nl', label: 'Nederlands', flag: '🇳🇱' },
  { code: 'ru', label: 'Русский', flag: '🇷🇺' },
  { code: 'uk', label: 'Українська', flag: '🇺🇦' },
  { code: 'pt', label: 'Português', flag: '🇵🇹' },
  { code: 'it', label: 'Italiano', flag: '🇮🇹' },
  { code: 'es', label: 'Español', flag: '🇪🇸' },
  { code: 'fr', label: 'Français', flag: '🇫🇷' },
  { code: 'sv', label: 'Svenska', flag: '🇸🇪' },
  { code: 'no', label: 'Norsk', flag: '🇳🇴' },
];

export interface NameTranslations {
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

interface SpreadNameTranslationsEditorProps {
  names: NameTranslations;
  onChange: (names: NameTranslations) => void;
}

export function SpreadNameTranslationsEditor({ names, onChange }: SpreadNameTranslationsEditorProps) {
  const { t } = useLanguage();
  const [isExpanded, setIsExpanded] = useState(false);
  const [isTranslating, setIsTranslating] = useState(false);

  const handleNameChange = (lang: Language, value: string) => {
    onChange({
      ...names,
      [lang]: value
    });
  };

  const hasPolishName = names.pl?.trim();

  const handleTranslateNames = async () => {
    if (!hasPolishName) {
      toast.error('Wprowadź najpierw polską nazwę');
      return;
    }

    setIsTranslating(true);
    try {
      const { data, error } = await supabase.functions.invoke('translate-spread', {
        body: {
          name: names.pl.trim(),
          sourceLanguage: 'pl'
        }
      });

      if (error) throw new Error(error.message);
      if (data?.error) throw new Error(data.error);

      if (data?.translations) {
        const newNames = { ...names };
        for (const [lang, content] of Object.entries(data.translations)) {
          const typedContent = content as { name?: string };
          if (typedContent.name && lang !== 'pl') {
            newNames[lang as Language] = typedContent.name;
          }
        }
        onChange(newNames);
        toast.success(t('admin.translationSuccess') || 'Tłumaczenia zostały dodane');
      }
    } catch (error) {
      const errorMsg = error instanceof Error ? error.message : 'Translation failed';
      toast.error(t('admin.translationError') || 'Błąd tłumaczenia', {
        description: errorMsg
      });
    } finally {
      setIsTranslating(false);
    }
  };

  const translatedCount = SUPPORTED_LANGUAGES.filter(lang => 
    lang.code !== 'pl' && names[lang.code]?.trim()
  ).length;

  return (
    <div className="space-y-3">
      {/* Polish name - always visible */}
      <div className="space-y-2">
        <label className="text-xs font-display text-muted-foreground uppercase tracking-wider">
          {t('admin.spreads.spreadName')} (PL)
        </label>
        <Input
          value={names.pl}
          onChange={(e) => handleNameChange('pl', e.target.value)}
          placeholder="Nazwa rozkładu po polsku..."
          className="bg-card/50 border-gold/20 focus:border-gold/50"
        />
      </div>

      {/* Expand/collapse header */}
      <div 
        className="flex items-center justify-between p-3 rounded-lg bg-card/30 border border-gold/10 cursor-pointer hover:bg-card/50 transition-colors"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-center gap-2">
          <Languages className="w-4 h-4 text-gold" />
          <span className="text-sm font-medium">
            {t('admin.spreads.nameTranslations') || 'Tłumaczenia nazwy'}
          </span>
          <span className="text-xs text-muted-foreground">
            ({translatedCount}/11)
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Button
            onClick={(e) => {
              e.stopPropagation();
              handleTranslateNames();
            }}
            variant="ghost"
            size="sm"
            disabled={!hasPolishName || isTranslating}
            className="text-xs text-gold hover:text-gold/80 hover:bg-gold/10"
          >
            {isTranslating ? (
              <Loader2 className="w-3 h-3 mr-1 animate-spin" />
            ) : (
              <Sparkles className="w-3 h-3 mr-1" />
            )}
            {t('admin.translateAll') || 'Tłumacz AI'}
          </Button>
          <motion.div
            animate={{ rotate: isExpanded ? 180 : 0 }}
            transition={{ duration: 0.2 }}
          >
            <ChevronDown className="w-4 h-4 text-muted-foreground" />
          </motion.div>
        </div>
      </div>

      {/* Expandable translations */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {SUPPORTED_LANGUAGES.filter(lang => lang.code !== 'pl').map((lang) => (
                <div key={lang.code} className="space-y-1">
                  <label className="text-xs text-muted-foreground flex items-center gap-1">
                    <span>{lang.flag}</span>
                    <span>{lang.label}</span>
                  </label>
                  <Input
                    value={names[lang.code] || ''}
                    onChange={(e) => handleNameChange(lang.code, e.target.value)}
                    placeholder={`Nazwa po ${lang.label.toLowerCase()}...`}
                    className={cn(
                      "bg-card/30 border-gold/10 focus:border-gold/30 text-sm h-9",
                      names[lang.code]?.trim() && "border-primary/30"
                    )}
                  />
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
