import { useState, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from './use-toast';
import { Json } from '@/integrations/supabase/types';
import { spreads as systemSpreads } from '@/data/spreads';
import { spreadDescriptionTranslations } from '@/data/spreadTranslations';
import { Language } from '@/contexts/LanguageContext';
import { validateCustomFields, validateSpreadData } from '@/lib/schemas/customFieldSchema';

export interface PositionTranslations {
  pl?: string;
  en?: string;
  de?: string;
  nl?: string;
  ru?: string;
  uk?: string;
  pt?: string;
  it?: string;
  es?: string;
  fr?: string;
  sv?: string;
  no?: string;
}

export interface SpreadPosition {
  index: number;
  title: string;
  description: string;
  // Multi-language support for positions
  titles?: PositionTranslations;
  descriptions?: PositionTranslations;
}

// Multi-language labels for custom fields
export interface CustomFieldLabels {
  pl: string;
  en?: string;
  de?: string;
  nl?: string;
  ru?: string;
  uk?: string;
  pt?: string;
  it?: string;
  es?: string;
  fr?: string;
  sv?: string;
  no?: string;
}

export interface CustomField {
  id: string;
  type: 'text' | 'textarea' | 'select' | 'checkbox' | 'date';
  label: string; // Primary label (Polish) - kept for backward compatibility
  label_en?: string; // English label - kept for backward compatibility
  labels?: CustomFieldLabels; // Multi-language labels
  placeholder?: string;
  placeholders?: CustomFieldLabels; // Multi-language placeholders
  required: boolean;
  options?: string[];
  purpose: string; // Description for AI context
  validation?: {
    minLength?: number;
    maxLength?: number;
    pattern?: string;
    patternMessage?: string;
    min?: number;
    max?: number;
    minDate?: 'past' | 'today' | 'future' | string;
    maxDate?: 'past' | 'today' | 'future' | string;
  };
  helpText?: string;
  conditional?: {
    fieldId: string;
    operator: 'equals' | 'notEquals' | 'contains' | 'isEmpty' | 'isNotEmpty';
    value?: string;
  };
}

// Helper to get field label for a specific language
export function getFieldLabelForLanguage(field: CustomField, language: string): string {
  // First try the labels object
  if (field.labels) {
    const langLabel = field.labels[language as keyof CustomFieldLabels];
    if (langLabel) return langLabel;
  }
  // Fall back to legacy label_en for English
  if (language === 'en' && field.label_en) {
    return field.label_en;
  }
  // Default to primary label (Polish)
  return field.label;
}

// Helper to get field placeholder for a specific language
export function getFieldPlaceholderForLanguage(field: CustomField, language: string): string | undefined {
  if (field.placeholders) {
    const langPlaceholder = field.placeholders[language as keyof CustomFieldLabels];
    if (langPlaceholder) return langPlaceholder;
  }
  return field.placeholder;
}

// Template metadata for spread templates
export interface TemplateMetadata {
  tags?: string[];
  difficulty?: 'beginner' | 'intermediate' | 'advanced';
  estimatedTime?: string;
  useCount?: number;
  originalAuthor?: string;
}

export interface CustomSpread {
  id: string;
  spread_id: string;
  name: string;
  name_en: string | null;
  name_de: string | null;
  name_nl: string | null;
  name_ru: string | null;
  name_uk: string | null;
  name_pt: string | null;
  name_it: string | null;
  name_es: string | null;
  name_fr: string | null;
  name_sv: string | null;
  name_no: string | null;
  description: string | null;
  description_en: string | null;
  description_de: string | null;
  description_nl: string | null;
  description_ru: string | null;
  description_uk: string | null;
  description_pt: string | null;
  description_it: string | null;
  description_es: string | null;
  description_fr: string | null;
  description_sv: string | null;
  description_no: string | null;
  card_count: number;
  positions: SpreadPosition[];
  custom_fields: CustomField[];
  category_id: string;
  is_active: boolean | null;
  is_system: boolean | null;
  is_template: boolean | null;
  template_metadata: TemplateMetadata | null;
  display_order: number | null;
  created_by: string | null;
  created_at: string | null;
  updated_at: string | null;
}

export interface CreateSpreadData {
  spread_id: string;
  name: string;
  name_en?: string;
  name_de?: string;
  name_nl?: string;
  name_ru?: string;
  name_uk?: string;
  name_pt?: string;
  name_it?: string;
  name_es?: string;
  name_fr?: string;
  name_sv?: string;
  name_no?: string;
  description?: string;
  description_en?: string;
  description_de?: string;
  description_nl?: string;
  description_ru?: string;
  description_uk?: string;
  description_pt?: string;
  description_it?: string;
  description_es?: string;
  description_fr?: string;
  description_sv?: string;
  description_no?: string;
  card_count: number;
  positions: SpreadPosition[];
  custom_fields?: CustomField[];
  category_id: string;
  is_system?: boolean;
  display_order?: number;
}

export interface UpdateSpreadData {
  name?: string;
  name_en?: string;
  name_de?: string;
  name_nl?: string;
  name_ru?: string;
  name_uk?: string;
  name_pt?: string;
  name_it?: string;
  name_es?: string;
  name_fr?: string;
  name_sv?: string;
  name_no?: string;
  description?: string;
  description_en?: string;
  description_de?: string;
  description_nl?: string;
  description_ru?: string;
  description_uk?: string;
  description_pt?: string;
  description_it?: string;
  description_es?: string;
  description_fr?: string;
  description_sv?: string;
  description_no?: string;
  card_count?: number;
  positions?: SpreadPosition[];
  custom_fields?: CustomField[];
  category_id?: string;
  is_active?: boolean;
  is_template?: boolean;
  template_metadata?: TemplateMetadata;
  display_order?: number;
}

// Export format for JSON
export interface ExportedSpread {
  spread_id: string;
  name: string;
  name_en: string | null;
  description: string | null;
  description_en: string | null;
  description_de: string | null;
  description_nl: string | null;
  description_ru: string | null;
  description_uk: string | null;
  description_pt: string | null;
  description_it: string | null;
  description_es: string | null;
  description_fr: string | null;
  description_sv: string | null;
  description_no: string | null;
  card_count: number;
  positions: SpreadPosition[];
  custom_fields: CustomField[];
  category_id: string;
  is_system: boolean;
  display_order: number;
}

// Language code to database column mapping
const langToColumn: Record<string, keyof CustomSpread> = {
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

export function getSpreadDescriptionForLanguage(spread: CustomSpread, language: string): string | null {
  const column = langToColumn[language];
  if (column && spread[column]) {
    return spread[column] as string;
  }
  return null;
}

export function useCustomSpreads() {
  const { toast } = useToast();
  const [spreads, setSpreads] = useState<CustomSpread[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const fetchSpreads = useCallback(async (includeInactive = true) => {
    setIsLoading(true);
    try {
      let query = supabase
        .from('custom_spreads')
        .select('*')
        .order('display_order', { ascending: true })
        .order('category_id', { ascending: true })
        .order('name', { ascending: true });

      if (!includeInactive) {
        query = query.eq('is_active', true);
      }

      const { data, error } = await query;

      if (error) throw error;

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

      setSpreads(transformedData);
      return transformedData;
    } catch (err) {
      console.error('Error fetching custom spreads:', err);
      toast({
        title: 'Błąd',
        description: 'Nie udało się pobrać rozkładów',
        variant: 'destructive'
      });
      return [];
    } finally {
      setIsLoading(false);
    }
  }, [toast]);

  const createSpread = useCallback(async (data: CreateSpreadData) => {
    // Validate custom fields if provided
    if (data.custom_fields && data.custom_fields.length > 0) {
      const validation = validateCustomFields(data.custom_fields);
      if (!validation.success) {
        toast({
          title: 'Błąd walidacji',
          description: validation.errors.join('\n'),
          variant: 'destructive'
        });
        return null;
      }
    }

    try {
      const { data: result, error } = await supabase
        .from('custom_spreads')
        .insert({
          spread_id: data.spread_id,
          name: data.name,
          name_en: data.name_en || null,
          name_de: data.name_de || null,
          name_nl: data.name_nl || null,
          name_ru: data.name_ru || null,
          name_uk: data.name_uk || null,
          name_pt: data.name_pt || null,
          name_it: data.name_it || null,
          name_es: data.name_es || null,
          name_fr: data.name_fr || null,
          name_sv: data.name_sv || null,
          name_no: data.name_no || null,
          description: data.description || null,
          description_en: data.description_en || null,
          description_de: data.description_de || null,
          description_nl: data.description_nl || null,
          description_ru: data.description_ru || null,
          description_uk: data.description_uk || null,
          description_pt: data.description_pt || null,
          description_it: data.description_it || null,
          description_es: data.description_es || null,
          description_fr: data.description_fr || null,
          description_sv: data.description_sv || null,
          description_no: data.description_no || null,
          card_count: data.card_count,
          positions: data.positions as unknown as Json,
          custom_fields: (data.custom_fields || []) as unknown as Json,
          category_id: data.category_id,
          is_active: true,
          is_system: data.is_system || false,
          display_order: data.display_order || 0
        })
        .select()
        .single();

      if (error) throw error;

      // Transform positions and custom_fields
      const transformedResult: CustomSpread = {
        ...result,
        positions: Array.isArray(result.positions) 
          ? (result.positions as unknown as SpreadPosition[])
          : [],
        custom_fields: Array.isArray(result.custom_fields)
          ? (result.custom_fields as unknown as CustomField[])
          : [],
        template_metadata: result.template_metadata
          ? (result.template_metadata as unknown as TemplateMetadata)
          : null
      };

      setSpreads(prev => [...prev, transformedResult]);

      toast({
        title: 'Sukces',
        description: 'Rozkład został utworzony'
      });
      return transformedResult;
    } catch (err) {
      console.error('Error creating spread:', err);
      toast({
        title: 'Błąd',
        description: 'Nie udało się utworzyć rozkładu',
        variant: 'destructive'
      });
      return null;
    }
  }, [toast]);

  const updateSpread = useCallback(async (id: string, data: UpdateSpreadData) => {
    // Validate custom fields if provided
    if (data.custom_fields && data.custom_fields.length > 0) {
      const validation = validateCustomFields(data.custom_fields);
      if (!validation.success) {
        toast({
          title: 'Błąd walidacji',
          description: validation.errors.join('\n'),
          variant: 'destructive'
        });
        return null;
      }
    }

    try {
      const updateData: Record<string, unknown> = {};
      if (data.name !== undefined) updateData.name = data.name;
      if (data.name_en !== undefined) updateData.name_en = data.name_en;
      if (data.name_de !== undefined) updateData.name_de = data.name_de;
      if (data.name_nl !== undefined) updateData.name_nl = data.name_nl;
      if (data.name_ru !== undefined) updateData.name_ru = data.name_ru;
      if (data.name_uk !== undefined) updateData.name_uk = data.name_uk;
      if (data.name_pt !== undefined) updateData.name_pt = data.name_pt;
      if (data.name_it !== undefined) updateData.name_it = data.name_it;
      if (data.name_es !== undefined) updateData.name_es = data.name_es;
      if (data.name_fr !== undefined) updateData.name_fr = data.name_fr;
      if (data.name_sv !== undefined) updateData.name_sv = data.name_sv;
      if (data.name_no !== undefined) updateData.name_no = data.name_no;
      if (data.description !== undefined) updateData.description = data.description;
      if (data.description_en !== undefined) updateData.description_en = data.description_en;
      if (data.description_de !== undefined) updateData.description_de = data.description_de;
      if (data.description_nl !== undefined) updateData.description_nl = data.description_nl;
      if (data.description_ru !== undefined) updateData.description_ru = data.description_ru;
      if (data.description_uk !== undefined) updateData.description_uk = data.description_uk;
      if (data.description_pt !== undefined) updateData.description_pt = data.description_pt;
      if (data.description_it !== undefined) updateData.description_it = data.description_it;
      if (data.description_es !== undefined) updateData.description_es = data.description_es;
      if (data.description_fr !== undefined) updateData.description_fr = data.description_fr;
      if (data.description_sv !== undefined) updateData.description_sv = data.description_sv;
      if (data.description_no !== undefined) updateData.description_no = data.description_no;
      if (data.card_count !== undefined) updateData.card_count = data.card_count;
      if (data.positions !== undefined) updateData.positions = data.positions as unknown as Json;
      if (data.custom_fields !== undefined) updateData.custom_fields = data.custom_fields as unknown as Json;
      if (data.category_id !== undefined) updateData.category_id = data.category_id;
      if (data.is_active !== undefined) updateData.is_active = data.is_active;
      if (data.is_template !== undefined) updateData.is_template = data.is_template;
      if (data.template_metadata !== undefined) updateData.template_metadata = data.template_metadata as unknown as Json;
      if (data.display_order !== undefined) updateData.display_order = data.display_order;

      const { data: result, error } = await supabase
        .from('custom_spreads')
        .update(updateData)
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;

      // Transform positions and custom_fields
      const transformedResult: CustomSpread = {
        ...result,
        positions: Array.isArray(result.positions) 
          ? (result.positions as unknown as SpreadPosition[])
          : [],
        custom_fields: Array.isArray(result.custom_fields)
          ? (result.custom_fields as unknown as CustomField[])
          : [],
        template_metadata: result.template_metadata
          ? (result.template_metadata as unknown as TemplateMetadata)
          : null
      };

      setSpreads(prev => prev.map(s => s.id === id ? transformedResult : s));

      toast({
        title: 'Sukces',
        description: 'Rozkład został zaktualizowany'
      });
      return transformedResult;
    } catch (err) {
      console.error('Error updating spread:', err);
      toast({
        title: 'Błąd',
        description: 'Nie udało się zaktualizować rozkładu',
        variant: 'destructive'
      });
      return null;
    }
  }, [toast]);

  const deleteSpread = useCallback(async (id: string) => {
    try {
      const { error } = await supabase
        .from('custom_spreads')
        .delete()
        .eq('id', id);

      if (error) throw error;

      setSpreads(prev => prev.filter(s => s.id !== id));

      toast({
        title: 'Sukces',
        description: 'Rozkład został usunięty'
      });
      return true;
    } catch (err) {
      console.error('Error deleting spread:', err);
      toast({
        title: 'Błąd',
        description: 'Nie udało się usunąć rozkładu',
        variant: 'destructive'
      });
      return false;
    }
  }, [toast]);

  const toggleActive = useCallback(async (id: string, isActive: boolean) => {
    return updateSpread(id, { is_active: isActive });
  }, [updateSpread]);

  const updateDisplayOrder = useCallback(async (id: string, newOrder: number) => {
    return updateSpread(id, { display_order: newOrder });
  }, [updateSpread]);

  const moveSpread = useCallback(async (spread: CustomSpread, direction: 'up' | 'down') => {
    const currentOrder = spread.display_order ?? 0;
    const sameCategorySpreads = spreads
      .filter(s => s.category_id === spread.category_id)
      .sort((a, b) => (a.display_order ?? 0) - (b.display_order ?? 0));
    
    const currentIndex = sameCategorySpreads.findIndex(s => s.id === spread.id);
    const targetIndex = direction === 'up' ? currentIndex - 1 : currentIndex + 1;
    
    if (targetIndex < 0 || targetIndex >= sameCategorySpreads.length) {
      return; // Can't move beyond bounds
    }
    
    const targetSpread = sameCategorySpreads[targetIndex];
    const targetOrder = targetSpread.display_order ?? 0;
    
    // Swap orders
    await updateSpread(spread.id, { display_order: targetOrder });
    await updateSpread(targetSpread.id, { display_order: currentOrder });
    
    // Refresh to get updated order
    await fetchSpreads();
  }, [spreads, updateSpread, fetchSpreads]);

  const importSystemSpreads = useCallback(async () => {
    setIsLoading(true);
    try {
      // Check for existing system spreads
      const existingIds = spreads.filter(s => s.is_system).map(s => s.spread_id);
      const toImport = systemSpreads.filter(s => !existingIds.includes(s.id));
      
      if (toImport.length === 0) {
        toast({
          title: 'Informacja',
          description: 'Wszystkie rozkłady systemowe są już zaimportowane'
        });
        return 0;
      }
      
      let imported = 0;
      for (let i = 0; i < toImport.length; i++) {
        const spread = toImport[i];
        
        // Get descriptions from translations - typed as Record<Language, string>
        const descriptions = spreadDescriptionTranslations[spread.id] as Record<Language, string> | undefined;
        
        const { error } = await supabase
          .from('custom_spreads')
          .insert({
            spread_id: spread.id,
            name: spread.name,
            name_en: null,
            description: descriptions?.pl || null,
            description_en: descriptions?.en || null,
            description_de: descriptions?.de || null,
            description_nl: descriptions?.nl || null,
            description_ru: descriptions?.ru || null,
            description_uk: descriptions?.uk || null,
            description_pt: descriptions?.pt || null,
            description_it: descriptions?.it || null,
            description_es: descriptions?.es || null,
            description_fr: descriptions?.fr || null,
            description_sv: descriptions?.sv || null,
            description_no: descriptions?.no || null,
            card_count: spread.cardCount,
            positions: spread.positions as unknown as Json,
            custom_fields: [],
            category_id: spread.categoryId,
            is_active: true,
            is_system: true,
            display_order: i
          });
        
        if (!error) {
          imported++;
        } else {
          console.error('Error importing spread:', spread.id, error);
        }
      }
      
      await fetchSpreads();
      
      toast({
        title: 'Sukces',
        description: `Zaimportowano ${imported} rozkładów systemowych`
      });
      
      return imported;
    } catch (err) {
      console.error('Error importing system spreads:', err);
      toast({
        title: 'Błąd',
        description: 'Nie udało się zaimportować rozkładów',
        variant: 'destructive'
      });
      return 0;
    } finally {
      setIsLoading(false);
    }
  }, [spreads, fetchSpreads, toast]);

  // Sync spreads from database (Zarządzanie rozkładami) to categories
  // This compares spreads edited by admin with the static file and syncs changes
  const refreshSystemSpreads = useCallback(async () => {
    setIsLoading(true);
    try {
      let updated = 0;
      let created = 0;
      let deleted = 0;

      // Get current database spreads (source of truth for admin edits)
      const { data: dbSpreads, error: fetchError } = await supabase
        .from('custom_spreads')
        .select('*');

      if (fetchError) throw fetchError;

      // Create a map of database spreads by spread_id for quick lookup
      const dbSpreadMap = new Map<string, typeof dbSpreads[0]>();
      (dbSpreads || []).forEach(s => dbSpreadMap.set(s.spread_id, s));

      // Create a set of static spread IDs for comparison
      const staticSpreadIds = new Set(systemSpreads.map(s => s.id));

      // PHASE 1: Check static spreads against database
      // If a static spread doesn't exist in DB -> create it
      // If it exists in DB -> update static definition with DB changes (DB is source of truth)
      for (let i = 0; i < systemSpreads.length; i++) {
        const staticSpread = systemSpreads[i];
        const dbSpread = dbSpreadMap.get(staticSpread.id);
        
        // Get descriptions from translations as fallback
        const descriptions = spreadDescriptionTranslations[staticSpread.id] as Record<Language, string> | undefined;

        if (dbSpread) {
          // Spread exists in DB - DB is source of truth, so we keep DB version
          // But sync category assignments if changed in static file
          if (dbSpread.category_id !== staticSpread.categoryId) {
            const { error } = await supabase
              .from('custom_spreads')
              .update({ category_id: staticSpread.categoryId })
              .eq('id', dbSpread.id);
            
            if (!error) updated++;
          }
        } else {
          // Spread doesn't exist in DB - create it from static definition
          const { error } = await supabase
            .from('custom_spreads')
            .insert({
              spread_id: staticSpread.id,
              name: staticSpread.name,
              name_en: null,
              description: descriptions?.pl || null,
              description_en: descriptions?.en || null,
              description_de: descriptions?.de || null,
              description_nl: descriptions?.nl || null,
              description_ru: descriptions?.ru || null,
              description_uk: descriptions?.uk || null,
              description_pt: descriptions?.pt || null,
              description_it: descriptions?.it || null,
              description_es: descriptions?.es || null,
              description_fr: descriptions?.fr || null,
              description_sv: descriptions?.sv || null,
              description_no: descriptions?.no || null,
              card_count: staticSpread.cardCount,
              positions: staticSpread.positions as unknown as Json,
              custom_fields: [],
              category_id: staticSpread.categoryId,
              is_active: true,
              is_system: true,
              display_order: i
            });

          if (!error) created++;
        }
      }

      // PHASE 2: Find spreads that were deleted from static file but still exist in DB as system spreads
      // These should be removed since admin removed them from the source
      for (const dbSpread of dbSpreads || []) {
        if (dbSpread.is_system && !staticSpreadIds.has(dbSpread.spread_id)) {
          const { error } = await supabase
            .from('custom_spreads')
            .delete()
            .eq('id', dbSpread.id);

          if (!error) deleted++;
        }
      }

      await fetchSpreads();

      toast({
        title: 'Synchronizacja zakończona',
        description: `Zaktualizowano: ${updated}, dodano: ${created}, usunięto: ${deleted}`
      });

      return { updated, created, deleted };
    } catch (err) {
      console.error('Error syncing spreads:', err);
      toast({
        title: 'Błąd',
        description: 'Nie udało się zsynchronizować rozkładów',
        variant: 'destructive'
      });
      return { updated: 0, created: 0, deleted: 0 };
    } finally {
      setIsLoading(false);
    }
  }, [fetchSpreads, toast]);

  // Duplicate a spread
  const duplicateSpread = useCallback(async (spread: CustomSpread) => {
    const newSpreadId = `${spread.spread_id}_copy_${Date.now()}`;
    const newName = `${spread.name} (kopia)`;
    const newNameEn = spread.name_en ? `${spread.name_en} (copy)` : undefined;

    return createSpread({
      spread_id: newSpreadId,
      name: newName,
      name_en: newNameEn,
      description: spread.description || undefined,
      description_en: spread.description_en || undefined,
      description_de: spread.description_de || undefined,
      description_nl: spread.description_nl || undefined,
      description_ru: spread.description_ru || undefined,
      description_uk: spread.description_uk || undefined,
      description_pt: spread.description_pt || undefined,
      description_it: spread.description_it || undefined,
      description_es: spread.description_es || undefined,
      description_fr: spread.description_fr || undefined,
      description_sv: spread.description_sv || undefined,
      description_no: spread.description_no || undefined,
      card_count: spread.card_count,
      positions: [...spread.positions],
      custom_fields: spread.custom_fields ? [...spread.custom_fields] : [],
      category_id: spread.category_id,
      is_system: false,
      display_order: (spread.display_order ?? 0) + 1
    });
  }, [createSpread]);

  // Export spreads to JSON
  const exportSpreadsToJSON = useCallback((spreadIds?: string[]): string => {
    const toExport = spreadIds 
      ? spreads.filter(s => spreadIds.includes(s.id))
      : spreads;

    const exportData: ExportedSpread[] = toExport.map(s => ({
      spread_id: s.spread_id,
      name: s.name,
      name_en: s.name_en,
      description: s.description,
      description_en: s.description_en,
      description_de: s.description_de,
      description_nl: s.description_nl,
      description_ru: s.description_ru,
      description_uk: s.description_uk,
      description_pt: s.description_pt,
      description_it: s.description_it,
      description_es: s.description_es,
      description_fr: s.description_fr,
      description_sv: s.description_sv,
      description_no: s.description_no,
      card_count: s.card_count,
      positions: s.positions,
      custom_fields: s.custom_fields,
      category_id: s.category_id,
      is_system: s.is_system ?? false,
      display_order: s.display_order ?? 0
    }));

    return JSON.stringify(exportData, null, 2);
  }, [spreads]);

  // Import spreads from JSON
  const importSpreadsFromJSON = useCallback(async (jsonString: string): Promise<number> => {
    try {
      const importData = JSON.parse(jsonString) as ExportedSpread[];
      
      if (!Array.isArray(importData)) {
        throw new Error('Nieprawidłowy format JSON');
      }

      let imported = 0;
      const existingIds = spreads.map(s => s.spread_id);

      for (const spread of importData) {
        // Skip if spread_id already exists
        let spreadId = spread.spread_id;
        if (existingIds.includes(spreadId)) {
          spreadId = `${spreadId}_import_${Date.now()}`;
        }

        const result = await createSpread({
          spread_id: spreadId,
          name: spread.name,
          name_en: spread.name_en || undefined,
          description: spread.description || undefined,
          description_en: spread.description_en || undefined,
          description_de: spread.description_de || undefined,
          description_nl: spread.description_nl || undefined,
          description_ru: spread.description_ru || undefined,
          description_uk: spread.description_uk || undefined,
          description_pt: spread.description_pt || undefined,
          description_it: spread.description_it || undefined,
          description_es: spread.description_es || undefined,
          description_fr: spread.description_fr || undefined,
          description_sv: spread.description_sv || undefined,
          description_no: spread.description_no || undefined,
          card_count: spread.card_count,
          positions: spread.positions,
          custom_fields: spread.custom_fields,
          category_id: spread.category_id,
          is_system: false, // Imported spreads are never system spreads
          display_order: spread.display_order
        });

        if (result) {
          imported++;
          existingIds.push(spreadId);
        }
      }

      toast({
        title: 'Sukces',
        description: `Zaimportowano ${imported} z ${importData.length} rozkładów`
      });

      return imported;
    } catch (err) {
      console.error('Error importing spreads from JSON:', err);
      toast({
        title: 'Błąd importu',
        description: err instanceof Error ? err.message : 'Nie udało się zaimportować rozkładów',
        variant: 'destructive'
      });
      return 0;
    }
  }, [spreads, createSpread, toast]);

  // Bulk toggle active status
  const bulkToggleActive = useCallback(async (ids: string[], isActive: boolean) => {
    setIsLoading(true);
    let updated = 0;

    for (const id of ids) {
      const result = await toggleActive(id, isActive);
      if (result) updated++;
    }

    await fetchSpreads();
    setIsLoading(false);

    toast({
      title: 'Sukces',
      description: `Zaktualizowano ${updated} rozkładów`
    });

    return updated;
  }, [toggleActive, fetchSpreads, toast]);

  // Bulk delete
  const bulkDelete = useCallback(async (ids: string[]) => {
    setIsLoading(true);
    let deleted = 0;

    for (const id of ids) {
      const result = await deleteSpread(id);
      if (result) deleted++;
    }

    await fetchSpreads();
    setIsLoading(false);

    toast({
      title: 'Sukces',
      description: `Usunięto ${deleted} rozkładów`
    });

    return deleted;
  }, [deleteSpread, fetchSpreads, toast]);

  // Fetch only templates
  const fetchTemplates = useCallback(async () => {
    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from('custom_spreads')
        .select('*')
        .eq('is_template', true)
        .order('category_id', { ascending: true })
        .order('name', { ascending: true });

      if (error) throw error;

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

      return transformedData;
    } catch (err) {
      console.error('Error fetching templates:', err);
      toast({
        title: 'Błąd',
        description: 'Nie udało się pobrać szablonów',
        variant: 'destructive'
      });
      return [];
    } finally {
      setIsLoading(false);
    }
  }, [toast]);

  // Toggle template status
  const toggleTemplate = useCallback(async (id: string, isTemplate: boolean) => {
    return updateSpread(id, { is_template: isTemplate });
  }, [updateSpread]);

  // Create spread from template
  const createFromTemplate = useCallback(async (
    templateId: string, 
    customizations: { 
      name: string; 
      name_en?: string;
      categoryId?: string;
      customFields?: CustomField[];
    }
  ) => {
    // Find the template
    const template = spreads.find(s => s.id === templateId);
    if (!template) {
      toast({
        title: 'Błąd',
        description: 'Nie znaleziono szablonu',
        variant: 'destructive'
      });
      return null;
    }

    // Generate new spread_id
    const newSpreadId = `${template.spread_id}_from_template_${Date.now()}`;

    // Create new spread based on template
    const result = await createSpread({
      spread_id: newSpreadId,
      name: customizations.name,
      name_en: customizations.name_en,
      description: template.description || undefined,
      description_en: template.description_en || undefined,
      description_de: template.description_de || undefined,
      description_nl: template.description_nl || undefined,
      description_ru: template.description_ru || undefined,
      description_uk: template.description_uk || undefined,
      description_pt: template.description_pt || undefined,
      description_it: template.description_it || undefined,
      description_es: template.description_es || undefined,
      description_fr: template.description_fr || undefined,
      description_sv: template.description_sv || undefined,
      description_no: template.description_no || undefined,
      card_count: template.card_count,
      positions: [...template.positions],
      custom_fields: customizations.customFields || [...(template.custom_fields || [])],
      category_id: customizations.categoryId || template.category_id,
      is_system: false,
      display_order: 0
    });

    // Increment template use count
    if (result && template.template_metadata) {
      const newMetadata: TemplateMetadata = {
        ...template.template_metadata,
        useCount: (template.template_metadata.useCount || 0) + 1
      };
      await updateSpread(template.id, { template_metadata: newMetadata });
    }

    return result;
  }, [spreads, createSpread, updateSpread, toast]);

  return {
    spreads,
    isLoading,
    fetchSpreads,
    fetchTemplates,
    createSpread,
    updateSpread,
    deleteSpread,
    toggleActive,
    toggleTemplate,
    createFromTemplate,
    updateDisplayOrder,
    moveSpread,
    importSystemSpreads,
    refreshSystemSpreads,
    duplicateSpread,
    exportSpreadsToJSON,
    importSpreadsFromJSON,
    bulkToggleActive,
    bulkDelete
  };
}
