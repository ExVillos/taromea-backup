import { useState, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from './use-toast';
import { JournalEntry, ConversationData } from '@/types/journal';

export interface ModerationEntry {
  id: string;
  user_id: string;
  entry_type: string;
  spread_name: string;
  question: string | null;
  cards: string[];
  notes: string | null;
  ai_analysis: string | null;
  guide_id: string | null;
  deck_style_id: string | null;
  conversation_data: ConversationData | null;
  created_at: string;
  updated_at: string;
  // Additional fields for moderation
  user_display_name?: string;
}

export interface ModerationFilter {
  userId?: string;
  entryType?: string;
  dateFrom?: Date;
  dateTo?: Date;
  searchQuery?: string;
}

export function useJournalModeration() {
  const { toast } = useToast();
  const [entries, setEntries] = useState<ModerationEntry[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [totalCount, setTotalCount] = useState(0);

  const fetchEntries = useCallback(async (filter?: ModerationFilter, page = 0, pageSize = 50) => {
    setIsLoading(true);
    try {
      // Build query
      let query = supabase
        .from('journal_entries')
        .select('*', { count: 'exact' })
        .order('created_at', { ascending: false })
        .range(page * pageSize, (page + 1) * pageSize - 1);

      // Apply filters
      if (filter?.userId) {
        query = query.eq('user_id', filter.userId);
      }
      if (filter?.entryType) {
        query = query.eq('entry_type', filter.entryType);
      }
      if (filter?.dateFrom) {
        query = query.gte('created_at', filter.dateFrom.toISOString());
      }
      if (filter?.dateTo) {
        query = query.lte('created_at', filter.dateTo.toISOString());
      }
      if (filter?.searchQuery) {
        query = query.or(`spread_name.ilike.%${filter.searchQuery}%,question.ilike.%${filter.searchQuery}%`);
      }

      const { data, error, count } = await query;

      if (error) throw error;

      // Fetch user profiles for display names
      const userIds = [...new Set((data || []).map(e => e.user_id))];
      const { data: profiles } = await supabase
        .from('user_public_profiles')
        .select('user_id, display_name')
        .in('user_id', userIds);

      const profileMap = new Map(profiles?.map(p => [p.user_id, p.display_name]) || []);

      // Transform entries
      const transformedEntries: ModerationEntry[] = (data || []).map(entry => ({
        ...entry,
        conversation_data: entry.conversation_data as unknown as ConversationData | null,
        user_display_name: profileMap.get(entry.user_id) || 'Nieznany'
      }));

      setEntries(transformedEntries);
      setTotalCount(count || 0);
      return transformedEntries;
    } catch (err) {
      console.error('Error fetching moderation entries:', err);
      toast({
        title: 'Błąd',
        description: 'Nie udało się pobrać wpisów dziennika',
        variant: 'destructive'
      });
      return [];
    } finally {
      setIsLoading(false);
    }
  }, [toast]);

  const deleteEntry = useCallback(async (id: string) => {
    try {
      const { error } = await supabase
        .from('journal_entries')
        .delete()
        .eq('id', id);

      if (error) throw error;

      setEntries(prev => prev.filter(e => e.id !== id));
      setTotalCount(prev => prev - 1);

      toast({
        title: 'Sukces',
        description: 'Wpis został usunięty'
      });
      return true;
    } catch (err) {
      console.error('Error deleting entry:', err);
      toast({
        title: 'Błąd',
        description: 'Nie udało się usunąć wpisu',
        variant: 'destructive'
      });
      return false;
    }
  }, [toast]);

  const deleteBulkEntries = useCallback(async (ids: string[]) => {
    if (ids.length === 0) return true;
    
    try {
      const { error } = await supabase
        .from('journal_entries')
        .delete()
        .in('id', ids);

      if (error) throw error;

      setEntries(prev => prev.filter(e => !ids.includes(e.id)));
      setTotalCount(prev => prev - ids.length);

      toast({
        title: 'Sukces',
        description: `Usunięto ${ids.length} wpisów`
      });
      return true;
    } catch (err) {
      console.error('Error deleting entries:', err);
      toast({
        title: 'Błąd',
        description: 'Nie udało się usunąć wpisów',
        variant: 'destructive'
      });
      return false;
    }
  }, [toast]);

  const deleteEntriesForUser = useCallback(async (userId: string) => {
    try {
      const { error } = await supabase
        .from('journal_entries')
        .delete()
        .eq('user_id', userId);

      if (error) throw error;

      setEntries(prev => prev.filter(e => e.user_id !== userId));

      toast({
        title: 'Sukces',
        description: 'Wszystkie wpisy użytkownika zostały usunięte'
      });
      return true;
    } catch (err) {
      console.error('Error deleting user entries:', err);
      toast({
        title: 'Błąd',
        description: 'Nie udało się usunąć wpisów użytkownika',
        variant: 'destructive'
      });
      return false;
    }
  }, [toast]);

  const deleteDuplicates = useCallback(async () => {
    try {
      // Find duplicates by grouping
      const { data: allEntries, error: fetchError } = await supabase
        .from('journal_entries')
        .select('id, user_id, spread_name, question, created_at')
        .order('created_at', { ascending: true });

      if (fetchError) throw fetchError;

      // Group entries by key and find duplicates
      const groups = new Map<string, string[]>();
      allEntries?.forEach(entry => {
        const key = `${entry.user_id}-${entry.spread_name}-${entry.question || ''}-${entry.created_at}`;
        const existing = groups.get(key) || [];
        existing.push(entry.id);
        groups.set(key, existing);
      });

      // Collect IDs to delete (all except first in each group)
      const idsToDelete: string[] = [];
      groups.forEach(ids => {
        if (ids.length > 1) {
          idsToDelete.push(...ids.slice(1)); // Keep first, delete rest
        }
      });

      if (idsToDelete.length === 0) {
        toast({
          title: 'Informacja',
          description: 'Nie znaleziono duplikatów do usunięcia'
        });
        return true;
      }

      // Delete duplicates in batches
      const batchSize = 100;
      for (let i = 0; i < idsToDelete.length; i += batchSize) {
        const batch = idsToDelete.slice(i, i + batchSize);
        const { error } = await supabase
          .from('journal_entries')
          .delete()
          .in('id', batch);
        if (error) throw error;
      }

      toast({
        title: 'Sukces',
        description: `Usunięto ${idsToDelete.length} duplikatów`
      });

      // Refresh entries
      await fetchEntries();
      return true;
    } catch (err) {
      console.error('Error deleting duplicates:', err);
      toast({
        title: 'Błąd',
        description: 'Nie udało się usunąć duplikatów',
        variant: 'destructive'
      });
      return false;
    }
  }, [toast, fetchEntries]);

  const getEntryStats = useCallback(() => {
    const stats = {
      total: entries.length,
      byType: {} as Record<string, number>,
      byGuide: {} as Record<string, number>,
      byUser: {} as Record<string, number>
    };

    entries.forEach(entry => {
      // By type
      stats.byType[entry.entry_type] = (stats.byType[entry.entry_type] || 0) + 1;
      
      // By guide
      if (entry.guide_id) {
        stats.byGuide[entry.guide_id] = (stats.byGuide[entry.guide_id] || 0) + 1;
      }

      // By user
      const userName = entry.user_display_name || 'Unknown';
      stats.byUser[userName] = (stats.byUser[userName] || 0) + 1;
    });

    return stats;
  }, [entries]);

  return {
    entries,
    isLoading,
    totalCount,
    fetchEntries,
    deleteEntry,
    deleteBulkEntries,
    deleteEntriesForUser,
    deleteDuplicates,
    getEntryStats
  };
}
