import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from './use-toast';

export interface PremiumFeatureSetting {
  id: string;
  feature_key: string;
  is_premium: boolean;
  free_limit: number | null;
  premium_limit: number | null;
  description: string | null;
  updated_at: string;
}

// Feature descriptions for UI display
export const FEATURE_LABELS: Record<string, { name: string; description: string }> = {
  unlimited_spreads: { name: 'Rozkłady dziennie', description: 'Liczba rozkładów, które użytkownik może wykonać dziennie' },
  ai_requests: { name: 'Zapytania AI dziennie', description: 'Liczba zapytań do AI (interpretacje, follow-up)' },
  all_guides: { name: 'Przewodnicy AI', description: 'Liczba dostępnych przewodników AI' },
  full_follow_ups: { name: 'Pytania follow-up', description: 'Liczba pytań follow-up na sesję' },
  calendar_view: { name: 'Widok kalendarza', description: 'Widok kalendarza w dzienniku' },
  unlimited_journal: { name: 'Wpisy dziennika', description: 'Maksymalna liczba wpisów w dzienniku' },
  all_lessons: { name: 'Lekcje tarota', description: 'Liczba dostępnych lekcji' },
  all_themes: { name: 'Motywy', description: 'Liczba dostępnych motywów' },
  theme_creator: { name: 'Kreator motywów', description: 'Dostęp do kreatora własnych motywów' },
  mentor_chat: { name: 'Chat z mentorami', description: 'Dostęp do czatu z certyfikowanymi mentorami' },
  create_community_spreads: { name: 'Tworzenie rozkładów', description: 'Możliwość tworzenia rozkładów społeczności' },
  comment_spreads: { name: 'Komentowanie rozkładów', description: 'Możliwość komentowania rozkładów społeczności' },
  full_horoscope: { name: 'Pełny horoskop', description: 'Dostęp do pełnego horoskopu dziennego' },
  ai_card_message: { name: 'Wiadomość AI karty dnia', description: 'Spersonalizowana wiadomość AI dla karty dnia' },
  advanced_spreads: { name: 'Karty w rozkładzie', description: 'Maksymalna liczba kart w rozkładzie' },
};

export function usePremiumFeatureSettings() {
  const { toast } = useToast();
  const [settings, setSettings] = useState<PremiumFeatureSetting[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  const fetchSettings = useCallback(async () => {
    try {
      const { data, error } = await supabase
        .from('premium_feature_settings')
        .select('*')
        .order('feature_key');

      if (error) throw error;
      setSettings((data as PremiumFeatureSetting[]) || []);
    } catch (err) {
      console.error('Error fetching premium feature settings:', err);
      toast({
        title: 'Błąd',
        description: 'Nie udało się pobrać ustawień funkcji premium',
        variant: 'destructive'
      });
    } finally {
      setIsLoading(false);
    }
  }, [toast]);

  useEffect(() => {
    fetchSettings();
  }, [fetchSettings]);

  const updateSetting = useCallback(async (
    featureKey: string, 
    updates: Partial<Pick<PremiumFeatureSetting, 'is_premium' | 'free_limit' | 'premium_limit'>>
  ) => {
    setIsSaving(true);
    try {
      const { error } = await supabase
        .from('premium_feature_settings')
        .update({
          ...updates,
          updated_at: new Date().toISOString()
        })
        .eq('feature_key', featureKey);

      if (error) throw error;

      // Update local state
      setSettings(prev => prev.map(s => 
        s.feature_key === featureKey ? { ...s, ...updates } : s
      ));

      toast({
        title: 'Sukces',
        description: 'Zapisano zmiany'
      });
      return true;
    } catch (err) {
      console.error('Error updating premium feature setting:', err);
      toast({
        title: 'Błąd',
        description: 'Nie udało się zapisać zmian',
        variant: 'destructive'
      });
      return false;
    } finally {
      setIsSaving(false);
    }
  }, [toast]);

  const bulkUpdateSettings = useCallback(async (
    updates: Array<{ feature_key: string; is_premium: boolean; free_limit: number | null; premium_limit: number | null }>
  ) => {
    setIsSaving(true);
    try {
      for (const update of updates) {
        const { error } = await supabase
          .from('premium_feature_settings')
          .update({
            is_premium: update.is_premium,
            free_limit: update.free_limit,
            premium_limit: update.premium_limit,
            updated_at: new Date().toISOString()
          })
          .eq('feature_key', update.feature_key);

        if (error) throw error;
      }

      await fetchSettings();

      toast({
        title: 'Sukces',
        description: 'Zapisano wszystkie zmiany'
      });
      return true;
    } catch (err) {
      console.error('Error bulk updating premium feature settings:', err);
      toast({
        title: 'Błąd',
        description: 'Nie udało się zapisać zmian',
        variant: 'destructive'
      });
      return false;
    } finally {
      setIsSaving(false);
    }
  }, [fetchSettings, toast]);

  // Helper to get setting by key
  const getSetting = useCallback((featureKey: string): PremiumFeatureSetting | undefined => {
    return settings.find(s => s.feature_key === featureKey);
  }, [settings]);

  // Helper to check if feature requires premium
  const isFeaturePremium = useCallback((featureKey: string): boolean => {
    const setting = getSetting(featureKey);
    return setting?.is_premium ?? true;
  }, [getSetting]);

  // Helper to get limit for a feature
  const getLimit = useCallback((featureKey: string, isPremium: boolean): number | null => {
    const setting = getSetting(featureKey);
    if (!setting) return null;
    return isPremium ? setting.premium_limit : setting.free_limit;
  }, [getSetting]);

  return {
    settings,
    isLoading,
    isSaving,
    fetchSettings,
    updateSetting,
    bulkUpdateSettings,
    getSetting,
    isFeaturePremium,
    getLimit,
  };
}
