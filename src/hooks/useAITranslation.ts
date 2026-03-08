import { useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { useLanguage } from '@/contexts/LanguageContext';

export interface TranslationResult {
  translations: {
    [lang: string]: {
      name?: string;
      description?: string;
    };
  };
}

export interface TranslateSpreadOptions {
  name?: string;
  description?: string;
  sourceLanguage?: string;
  targetLanguages?: string[];
  onlyMissing?: boolean;
  existingTranslations?: Record<string, { name?: string; description?: string }>;
}

export interface TranslatePositionsOptions {
  positions: Array<{ index: number; title: string; description: string }>;
  sourceLanguage?: string;
  targetLanguages?: string[];
}

export interface PositionsTranslationResult {
  positions: {
    [lang: string]: Array<{ index?: number; title: string; description: string }>;
  };
}

export interface TranslateFieldOptions {
  label: string;
  placeholder?: string;
  sourceLanguage?: string;
  targetLanguages?: string[];
}

export function useAITranslation() {
  const [isTranslating, setIsTranslating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { t } = useLanguage();

  const translateSpread = async (options: TranslateSpreadOptions): Promise<TranslationResult | null> => {
    setIsTranslating(true);
    setError(null);

    try {
      const { data, error: fnError } = await supabase.functions.invoke('translate-spread', {
        body: options
      });

      if (fnError) {
        throw new Error(fnError.message);
      }

      if (data?.error) {
        throw new Error(data.error);
      }

      toast.success(t('admin.translationSuccess') || 'Tłumaczenia zostały dodane');
      return data as TranslationResult;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Translation failed';
      setError(message);
      toast.error(t('admin.translationError') || 'Błąd tłumaczenia', {
        description: message
      });
      return null;
    } finally {
      setIsTranslating(false);
    }
  };

  const translateField = async (options: TranslateFieldOptions): Promise<Record<string, string> | null> => {
    setIsTranslating(true);
    setError(null);

    try {
      // For single field translation, we use the same endpoint but only pass the name
      const { data, error: fnError } = await supabase.functions.invoke('translate-spread', {
        body: {
          name: options.label,
          description: options.placeholder,
          sourceLanguage: options.sourceLanguage || 'pl',
          targetLanguages: options.targetLanguages
        }
      });

      if (fnError) {
        throw new Error(fnError.message);
      }

      if (data?.error) {
        throw new Error(data.error);
      }

      // Transform the result to a simple lang -> label mapping
      const translations: Record<string, string> = {};
      if (data?.translations) {
        for (const [lang, content] of Object.entries(data.translations)) {
          const typedContent = content as { name?: string };
          if (typedContent.name) {
            translations[lang] = typedContent.name;
          }
        }
      }

      toast.success(t('admin.translationSuccess') || 'Tłumaczenia zostały dodane');
      return translations;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Translation failed';
      setError(message);
      toast.error(t('admin.translationError') || 'Błąd tłumaczenia', {
        description: message
      });
      return null;
    } finally {
      setIsTranslating(false);
    }
  };

  const translatePositions = async (options: TranslatePositionsOptions): Promise<PositionsTranslationResult | null> => {
    setIsTranslating(true);
    setError(null);

    try {
      const { data, error: fnError } = await supabase.functions.invoke('translate-spread', {
        body: {
          positions: options.positions,
          sourceLanguage: options.sourceLanguage || 'pl',
          targetLanguages: options.targetLanguages
        }
      });

      if (fnError) {
        throw new Error(fnError.message);
      }

      if (data?.error) {
        throw new Error(data.error);
      }

      toast.success(t('admin.translationSuccess') || 'Tłumaczenia zostały dodane');
      return data as PositionsTranslationResult;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Translation failed';
      setError(message);
      toast.error(t('admin.translationError') || 'Błąd tłumaczenia', {
        description: message
      });
      return null;
    } finally {
      setIsTranslating(false);
    }
  };

  return {
    translateSpread,
    translateField,
    translatePositions,
    isTranslating,
    error
  };
}
