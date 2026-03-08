import { useState, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from './use-toast';
import { guides as systemGuides } from '@/data/guides';

export interface CustomGuide {
  id: string;
  guide_id: string;
  name: string;
  full_name: string | null;
  description: string | null;
  avatar_emoji: string | null;
  avatar_image_url: string | null;
  style: string | null;
  greeting: string | null;
  system_prompt: string;
  tarot_deck: string | null;
  is_active: boolean;
  is_system: boolean;
  created_by: string | null;
  created_at: string;
  updated_at: string;
  // Additional fields from database
  rating_avg?: number;
  rating_count?: number;
}

export interface CreateGuideData {
  guide_id: string;
  name: string;
  full_name?: string;
  description?: string;
  avatar_emoji?: string;
  avatar_image_url?: string;
  style?: string;
  greeting?: string;
  system_prompt: string;
  tarot_deck?: string;
  is_active?: boolean;
  is_system?: boolean;
}

export interface UpdateGuideData extends Partial<CreateGuideData> {
  id: string;
}


export function useCustomGuides() {
  const { toast } = useToast();
  const [guides, setGuides] = useState<CustomGuide[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isImporting, setIsImporting] = useState(false);

  // Fetch all custom guides
  const fetchGuides = useCallback(async (includeInactive = false) => {
    setIsLoading(true);
    try {
      let query = supabase
        .from('custom_guides')
        .select('*')
        .order('name', { ascending: true });

      if (!includeInactive) {
        query = query.eq('is_active', true);
      }

      const { data, error } = await query;

      if (error) throw error;

      setGuides((data || []) as CustomGuide[]);
      return (data || []) as CustomGuide[];
    } catch (err) {
      console.error('Error fetching guides:', err);
      toast({
        title: 'Błąd',
        description: 'Nie udało się pobrać przewodników',
        variant: 'destructive'
      });
      return [];
    } finally {
      setIsLoading(false);
    }
  }, [toast]);

  // Create a new guide
  const createGuide = useCallback(async (data: CreateGuideData) => {
    try {
      const { data: userData } = await supabase.auth.getUser();
      
      const { data: result, error } = await supabase
        .from('custom_guides')
        .insert({
          guide_id: data.guide_id,
          name: data.name,
          full_name: data.full_name || null,
          description: data.description || null,
          avatar_emoji: data.avatar_emoji || null,
          avatar_image_url: data.avatar_image_url || null,
          style: data.style || null,
          greeting: data.greeting || null,
          system_prompt: data.system_prompt,
          tarot_deck: data.tarot_deck || null,
          is_active: data.is_active ?? true,
          is_system: data.is_system ?? false,
          created_by: userData?.user?.id || null
        })
        .select()
        .single();

      if (error) throw error;

      setGuides(prev => [...prev, result as CustomGuide]);

      toast({
        title: 'Sukces',
        description: 'Przewodnik został utworzony'
      });

      return result as CustomGuide;
    } catch (err) {
      console.error('Error creating guide:', err);
      toast({
        title: 'Błąd',
        description: 'Nie udało się utworzyć przewodnika',
        variant: 'destructive'
      });
      return null;
    }
  }, [toast]);

  // Update an existing guide
  const updateGuide = useCallback(async (data: UpdateGuideData) => {
    try {
      const { id, ...updateData } = data;
      
      const { data: result, error } = await supabase
        .from('custom_guides')
        .update(updateData)
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;

      setGuides(prev => prev.map(g => g.id === id ? result as CustomGuide : g));

      toast({
        title: 'Sukces',
        description: 'Przewodnik został zaktualizowany'
      });

      return result as CustomGuide;
    } catch (err) {
      console.error('Error updating guide:', err);
      toast({
        title: 'Błąd',
        description: 'Nie udało się zaktualizować przewodnika',
        variant: 'destructive'
      });
      return null;
    }
  }, [toast]);

  // Delete a guide
  const deleteGuide = useCallback(async (id: string) => {
    try {
      const { error } = await supabase
        .from('custom_guides')
        .delete()
        .eq('id', id);

      if (error) throw error;

      setGuides(prev => prev.filter(g => g.id !== id));

      toast({
        title: 'Sukces',
        description: 'Przewodnik został usunięty'
      });

      return true;
    } catch (err) {
      console.error('Error deleting guide:', err);
      toast({
        title: 'Błąd',
        description: 'Nie udało się usunąć przewodnika',
        variant: 'destructive'
      });
      return false;
    }
  }, [toast]);

  // Toggle guide active status
  const toggleActive = useCallback(async (id: string) => {
    const guide = guides.find(g => g.id === id);
    if (!guide) return false;

    try {
      const { error } = await supabase
        .from('custom_guides')
        .update({ is_active: !guide.is_active })
        .eq('id', id);

      if (error) throw error;

      setGuides(prev => prev.map(g => 
        g.id === id ? { ...g, is_active: !g.is_active } : g
      ));

      return true;
    } catch (err) {
      console.error('Error toggling guide status:', err);
      return false;
    }
  }, [guides]);

  // Import system guides to database
  const importSystemGuides = useCallback(async () => {
    setIsImporting(true);
    try {
      // Check which guides already exist
      const { data: existing } = await supabase
        .from('custom_guides')
        .select('guide_id');

      const existingIds = new Set((existing || []).map(g => g.guide_id));
      
      // Filter out already imported guides
      const toImport = systemGuides.filter(g => !existingIds.has(g.id));

      if (toImport.length === 0) {
        toast({
          title: 'Informacja',
          description: 'Wszystkie przewodnicy systemowi są już zaimportowani'
        });
        return;
      }

      // Prepare data for import
      // Note: system_prompt is now managed server-side in the edge function for security
      // Admins can customize prompts via the admin panel after import
      const importData = toImport.map(guide => ({
        guide_id: guide.id,
        name: guide.name,
        full_name: guide.fullName || guide.name,
        description: guide.description || '',
        avatar_emoji: guide.avatar || '🌟',
        avatar_image_url: guide.avatarImage || null,
        style: guide.style || '',
        greeting: guide.greeting || '',
        system_prompt: `Jesteś ${guide.fullName || guide.name} - ${guide.description || 'przewodnik duchowy tarota'}. ${guide.style ? `Twój styl to: ${guide.style}.` : ''}`,
        tarot_deck: guide.tarotDeck || 'rider-waite-smith',
        is_active: true,
        is_system: true
      }));

      const { error } = await supabase
        .from('custom_guides')
        .insert(importData);

      if (error) throw error;

      toast({
        title: 'Sukces',
        description: `Zaimportowano ${toImport.length} przewodników`
      });

      // Refresh the list
      await fetchGuides(true);
    } catch (err) {
      console.error('Error importing system guides:', err);
      toast({
        title: 'Błąd',
        description: 'Nie udało się zaimportować przewodników',
        variant: 'destructive'
      });
    } finally {
      setIsImporting(false);
    }
  }, [toast, fetchGuides]);

  return {
    guides,
    isLoading,
    isImporting,
    fetchGuides,
    createGuide,
    updateGuide,
    deleteGuide,
    toggleActive,
    importSystemGuides,
  };
}
