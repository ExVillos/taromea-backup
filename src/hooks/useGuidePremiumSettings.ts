import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from './use-toast';

export interface GuideWithPremium {
  id: string;
  guide_id: string;
  name: string;
  full_name: string | null;
  avatar_image_url: string | null;
  avatar_emoji: string | null;
  is_premium: boolean;
  is_active: boolean;
}

export function useGuidePremiumSettings() {
  const { toast } = useToast();
  const [guides, setGuides] = useState<GuideWithPremium[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  const fetchGuides = useCallback(async () => {
    try {
      const { data, error } = await supabase
        .from('custom_guides')
        .select('id, guide_id, name, full_name, avatar_image_url, avatar_emoji, is_premium, is_active')
        .eq('is_active', true)
        .order('name');

      if (error) throw error;
      setGuides((data as GuideWithPremium[]) || []);
    } catch (err) {
      console.error('Error fetching guides:', err);
      toast({
        title: 'Błąd',
        description: 'Nie udało się pobrać listy przewodników',
        variant: 'destructive'
      });
    } finally {
      setIsLoading(false);
    }
  }, [toast]);

  useEffect(() => {
    fetchGuides();
  }, [fetchGuides]);

  const toggleGuidePremium = useCallback(async (guideId: string, isPremium: boolean) => {
    setIsSaving(true);
    try {
      const { error } = await supabase
        .from('custom_guides')
        .update({ is_premium: isPremium, updated_at: new Date().toISOString() })
        .eq('id', guideId);

      if (error) throw error;

      // Update local state
      setGuides(prev => prev.map(g => 
        g.id === guideId ? { ...g, is_premium: isPremium } : g
      ));

      return true;
    } catch (err) {
      console.error('Error updating guide premium status:', err);
      toast({
        title: 'Błąd',
        description: 'Nie udało się zaktualizować statusu przewodnika',
        variant: 'destructive'
      });
      return false;
    } finally {
      setIsSaving(false);
    }
  }, [toast]);

  const bulkUpdatePremiumGuides = useCallback(async (premiumGuideIds: string[]) => {
    setIsSaving(true);
    try {
      // First, set all guides to free
      const { error: resetError } = await supabase
        .from('custom_guides')
        .update({ is_premium: false, updated_at: new Date().toISOString() })
        .eq('is_active', true);

      if (resetError) throw resetError;

      // Then set selected guides to premium
      if (premiumGuideIds.length > 0) {
        const { error: updateError } = await supabase
          .from('custom_guides')
          .update({ is_premium: true, updated_at: new Date().toISOString() })
          .in('id', premiumGuideIds);

        if (updateError) throw updateError;
      }

      await fetchGuides();

      toast({
        title: 'Sukces',
        description: 'Zapisano zmiany statusów przewodników'
      });
      return true;
    } catch (err) {
      console.error('Error bulk updating guide premium status:', err);
      toast({
        title: 'Błąd',
        description: 'Nie udało się zapisać zmian',
        variant: 'destructive'
      });
      return false;
    } finally {
      setIsSaving(false);
    }
  }, [fetchGuides, toast]);

  // Helper to get counts
  const premiumCount = guides.filter(g => g.is_premium).length;
  const totalCount = guides.length;

  return {
    guides,
    isLoading,
    isSaving,
    fetchGuides,
    toggleGuidePremium,
    bulkUpdatePremiumGuides,
    premiumCount,
    totalCount,
  };
}
