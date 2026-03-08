import { useState, useEffect, useCallback, useMemo } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useLanguage, Language } from '@/contexts/LanguageContext';
import { spreadCategories as staticCategories } from '@/data/spreads';
import { categoryTranslations } from '@/data/spreadTranslations';
import { CustomSpread, SpreadPosition, CustomField, TemplateMetadata } from './useCustomSpreads';
// Interface compatible with the static Spread type for seamless usage
export interface PublicSpread {
  id: string;
  categoryId: string;
  name: string;
  cardCount: number;
  positions: SpreadPosition[];
  custom_fields?: CustomField[];
  // Additional database fields
  description?: string;
  isActive?: boolean;
  isSystem?: boolean;
  displayOrder?: number;
}

export interface PublicSpreadCategory {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
}

// Language to name column mapping
const langToNameColumn: Record<string, string> = {
  pl: 'name',
  en: 'name_en',
  de: 'name_de',
  nl: 'name_nl',
  ru: 'name_ru',
  uk: 'name_uk',
  pt: 'name_pt',
  it: 'name_it',
  es: 'name_es',
  fr: 'name_fr',
  sv: 'name_sv',
  no: 'name_no',
};

// Language to description column mapping
const langToDescriptionColumn: Record<string, string> = {
  pl: 'description',
  en: 'description_en',
  de: 'description_de',
  nl: 'description_nl',
  ru: 'description_ru',
  uk: 'description_uk',
  pt: 'description_pt',
  it: 'description_it',
  es: 'description_es',
  fr: 'description_fr',
  sv: 'description_sv',
  no: 'description_no',
};

// Get spread name for current language
function getSpreadName(spread: CustomSpread, language: string): string {
  const column = langToNameColumn[language] as keyof CustomSpread;
  if (column && spread[column]) {
    return spread[column] as string;
  }
  // Fallback chain: requested language -> English -> Polish
  if (spread.name_en) return spread.name_en;
  return spread.name;
}

// Get spread description for current language
function getSpreadDescription(spread: CustomSpread, language: string): string | undefined {
  const column = langToDescriptionColumn[language] as keyof CustomSpread;
  if (column && spread[column]) {
    return spread[column] as string;
  }
  // Fallback chain: requested language -> English -> Polish -> undefined
  if (spread.description_en) return spread.description_en;
  if (spread.description) return spread.description;
  return undefined;
}

// Transform database spread to public spread format
function transformSpread(dbSpread: CustomSpread, language: string): PublicSpread {
  return {
    id: dbSpread.spread_id,
    categoryId: dbSpread.category_id,
    name: getSpreadName(dbSpread, language),
    cardCount: dbSpread.card_count,
    positions: dbSpread.positions || [],
    custom_fields: dbSpread.custom_fields || [],
    description: getSpreadDescription(dbSpread, language),
    isActive: dbSpread.is_active ?? true,
    isSystem: dbSpread.is_system ?? false,
    displayOrder: dbSpread.display_order ?? 0,
  };
}

export function usePublicSpreads() {
  const { language } = useLanguage();
  const [dbSpreads, setDbSpreads] = useState<CustomSpread[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch active spreads from database
  const fetchSpreads = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    
    try {
      const { data, error: fetchError } = await supabase
        .from('custom_spreads')
        .select('*')
        .eq('is_active', true)
        .order('display_order', { ascending: true })
        .order('category_id', { ascending: true })
        .order('name', { ascending: true });

      if (fetchError) throw fetchError;

      // Transform positions and custom_fields from Json to typed arrays
      const transformedData: CustomSpread[] = (data || []).map(spread => ({
        ...spread,
        positions: Array.isArray(spread.positions) 
          ? (spread.positions as unknown as SpreadPosition[])
          : [],
        custom_fields: Array.isArray(spread.custom_fields)
          ? (spread.custom_fields as unknown as CustomField[])
          : [],
        template_metadata: spread.template_metadata 
          ? (spread.template_metadata as unknown as TemplateMetadata)
          : null
      }));

      setDbSpreads(transformedData);
    } catch (err) {
      console.error('Error fetching public spreads:', err);
      setError('Nie udało się pobrać rozkładów');
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Fetch on mount
  useEffect(() => {
    fetchSpreads();
  }, [fetchSpreads]);

  // Transform spreads based on current language
  const spreads = useMemo(() => {
    return dbSpreads.map(s => transformSpread(s, language));
  }, [dbSpreads, language]);

  // Get spreads by category
  const getSpreadsByCategory = useCallback((categoryId: string): PublicSpread[] => {
    return spreads.filter(s => s.categoryId === categoryId);
  }, [spreads]);

  // Get spread by ID
  const getSpreadById = useCallback((spreadId: string): PublicSpread | undefined => {
    return spreads.find(s => s.id === spreadId);
  }, [spreads]);

  // Get translated category by ID
  const getCategoryById = useCallback((categoryId: string): PublicSpreadCategory | undefined => {
    const staticCategory = staticCategories.find(c => c.id === categoryId);
    if (!staticCategory) return undefined;
    
    const translation = categoryTranslations[categoryId]?.[language];
    return {
      ...staticCategory,
      name: translation?.name || staticCategory.name,
      description: translation?.description || staticCategory.description,
    };
  }, [language]);

  // Get all categories with translations
  const getTranslatedCategories = useCallback((): PublicSpreadCategory[] => {
    return staticCategories.map(cat => {
      const translation = categoryTranslations[cat.id]?.[language];
      return {
        ...cat,
        name: translation?.name || cat.name,
        description: translation?.description || cat.description,
      };
    });
  }, [language]);

  // Get all categories that have at least one spread
  const categoriesWithSpreads = useMemo(() => {
    const categoryIds = new Set(spreads.map(s => s.categoryId));
    return getTranslatedCategories().filter(c => categoryIds.has(c.id));
  }, [spreads, getTranslatedCategories]);

  // Get all unique category IDs from spreads
  const spreadCategories = useMemo(() => {
    return getTranslatedCategories();
  }, [getTranslatedCategories]);

  return {
    spreads,
    spreadCategories,
    categoriesWithSpreads,
    isLoading,
    error,
    refetch: fetchSpreads,
    getSpreadsByCategory,
    getSpreadById,
    getCategoryById,
  };
}
