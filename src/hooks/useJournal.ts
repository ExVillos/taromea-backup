import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from './useAuth';
import { JournalEntry, ConversationData } from '@/types/journal';
import type { Json } from '@/integrations/supabase/types';
import { captureAstroContext, AstroContextSnapshot } from '@/utils/astroContext';

// Re-export for backward compatibility
export type { JournalEntry, ConversationData, ConversationMessage, ConversationCard } from '@/types/journal';

interface DbJournalEntry {
  id: string;
  user_id: string;
  spread_name: string;
  question: string | null;
  cards: string[];
  notes: string | null;
  ai_analysis: string | null;
  entry_type: string;
  created_at: string;
  updated_at: string;
  conversation_data: unknown;
  guide_id: string | null;
  deck_style_id: string | null;
  is_favorite: boolean | null;
  astro_context: unknown;
}

const LOCAL_STORAGE_KEY = 'tarot_journal_entries';

// Convert database entry to app format
function dbToAppEntry(dbEntry: DbJournalEntry): JournalEntry {
  return {
    id: dbEntry.id,
    spreadName: dbEntry.spread_name,
    date: new Date(dbEntry.created_at),
    question: dbEntry.question || '',
    cards: dbEntry.cards || [],
    notes: dbEntry.notes || '',
    aiAnalysis: dbEntry.ai_analysis || undefined,
    type: (dbEntry.entry_type as JournalEntry['type']) || 'spread',
    conversationData: dbEntry.conversation_data as ConversationData | undefined,
    mentorId: dbEntry.guide_id || undefined,
    deckStyleId: dbEntry.deck_style_id || undefined,
    isFavorite: dbEntry.is_favorite || false,
    astroContext: dbEntry.astro_context as AstroContextSnapshot | undefined,
  };
}

// Convert app entry to database format
function appToDbEntry(entry: Omit<JournalEntry, 'id' | 'date'> & { date?: Date }, userId: string): Omit<DbJournalEntry, 'id' | 'created_at' | 'updated_at'> {
  return {
    user_id: userId,
    spread_name: entry.spreadName,
    question: entry.question || null,
    cards: entry.cards || [],
    notes: entry.notes || '',
    ai_analysis: entry.aiAnalysis || null,
    entry_type: entry.type || 'spread',
    conversation_data: entry.conversationData || null,
    guide_id: entry.mentorId || null,
    deck_style_id: entry.deckStyleId || null,
    is_favorite: entry.isFavorite || false,
    astro_context: entry.astroContext || null,
  };
}

export function useJournal() {
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const { user, isAuthenticated } = useAuth();

  // Load entries from database or localStorage
  useEffect(() => {
    async function loadEntries() {
      setLoading(true);
      
      if (isAuthenticated && user) {
        // Load from database for authenticated users
        try {
          const { data, error } = await supabase
            .from('journal_entries')
            .select('*')
            .order('created_at', { ascending: false });
          
          if (error) {
            console.error('Failed to load journal entries:', error);
            // Fallback to localStorage if database fails
            loadFromLocalStorage();
          } else if (data) {
            const appEntries = (data as DbJournalEntry[]).map(dbToAppEntry);
            setEntries(appEntries);
            
            // Check migration status BEFORE calling migration function
            const migrationKey = `tarot_journal_migrated_${user.id}`;
            const migrationStatus = localStorage.getItem(migrationKey);
            if (!migrationStatus || migrationStatus === 'error') {
              migrateLocalStorageToDb();
            }
          }
        } catch (error) {
          console.error('Failed to load journal entries:', error);
          loadFromLocalStorage();
        }
      } else {
        // Use localStorage for non-authenticated users
        loadFromLocalStorage();
      }
      
      setLoading(false);
    }

    function loadFromLocalStorage() {
      const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (stored) {
        try {
          const parsed = JSON.parse(stored);
          const entriesWithDates = parsed.map((e: JournalEntry) => ({
            ...e,
            date: new Date(e.date)
          }));
          setEntries(entriesWithDates);
        } catch (error) {
          console.error('Failed to parse journal entries:', error);
        }
      }
    }

    async function migrateLocalStorageToDb() {
      if (!user) return;
      
      const migrationKey = `tarot_journal_migrated_${user.id}`;
      
      // Set flag OPTIMISTICALLY at the start to prevent race conditions
      localStorage.setItem(migrationKey, 'in_progress');
      
      const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (!stored) {
        // No local entries to migrate, mark as done
        localStorage.setItem(migrationKey, 'true');
        return;
      }
      
      try {
        const localEntries = JSON.parse(stored) as JournalEntry[];
        if (localEntries.length === 0) {
          localStorage.setItem(migrationKey, 'true');
          localStorage.removeItem(LOCAL_STORAGE_KEY);
          return;
        }
        
        // Insert entries one by one with upsert to handle duplicates gracefully
        // The unique index on the database will prevent duplicates
        let successCount = 0;
        for (const entry of localEntries) {
          const dbEntry = appToDbEntry(entry, user.id);
          const insertData = {
            user_id: dbEntry.user_id,
            spread_name: dbEntry.spread_name,
            question: dbEntry.question,
            cards: dbEntry.cards,
            notes: dbEntry.notes,
            ai_analysis: dbEntry.ai_analysis,
            entry_type: dbEntry.entry_type,
            guide_id: dbEntry.guide_id,
            deck_style_id: dbEntry.deck_style_id,
            conversation_data: dbEntry.conversation_data as Json,
            created_at: new Date(entry.date).toISOString()
          };
          
          const { error } = await supabase
            .from('journal_entries')
            .insert(insertData);
          
          // Ignore duplicate key errors (unique constraint violation)
          if (!error || error.code === '23505') {
            successCount++;
          } else {
            console.warn('Failed to migrate entry:', error);
          }
        }
        
        // Mark migration as done and clear localStorage
        localStorage.setItem(migrationKey, 'true');
        localStorage.removeItem(LOCAL_STORAGE_KEY);
        
        // Reload entries from database
        const { data } = await supabase
          .from('journal_entries')
          .select('*')
          .order('created_at', { ascending: false });
        
        if (data) {
          setEntries((data as DbJournalEntry[]).map(dbToAppEntry));
        }
        
        // Migration complete
      } catch (error) {
        console.error('Failed to migrate localStorage entries:', error);
        // Mark as error so it can be retried
        localStorage.setItem(migrationKey, 'error');
      }
    }

    loadEntries();
  }, [user, isAuthenticated]);

  // Save to localStorage for non-authenticated users
  useEffect(() => {
    if (!isAuthenticated && entries.length > 0) {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(entries));
    }
  }, [entries, isAuthenticated]);

  const addEntry = useCallback(async (entry: Omit<JournalEntry, 'id' | 'date'> & { date?: Date }): Promise<string> => {
    const newId = crypto.randomUUID();
    const newDate = entry.date || new Date();
    
    // Auto-capture astrological context if not already provided
    const astroContext = entry.astroContext || captureAstroContext(newDate);

    const newEntry: JournalEntry = {
      ...entry,
      id: newId,
      date: newDate,
      notes: entry.notes || '',
      astroContext,
    };

    // Optimistic update - add entry immediately
    setEntries(prev => [newEntry, ...prev]);

    if (isAuthenticated && user) {
      try {
        const dbEntry = appToDbEntry({ ...entry, astroContext }, user.id);
        const insertData = {
          user_id: dbEntry.user_id,
          spread_name: dbEntry.spread_name,
          question: dbEntry.question,
          cards: dbEntry.cards,
          notes: dbEntry.notes,
          ai_analysis: dbEntry.ai_analysis,
          entry_type: dbEntry.entry_type,
          guide_id: dbEntry.guide_id,
          deck_style_id: dbEntry.deck_style_id,
          conversation_data: dbEntry.conversation_data as Json,
          astro_context: dbEntry.astro_context as Json,
        };
        
        const { data, error } = await supabase
          .from('journal_entries')
          .insert(insertData)
          .select()
          .single();
        
        if (error) {
          console.error('Failed to add journal entry:', error);
          // Keep optimistic entry with temp id
          return newId;
        }
        
        if (data) {
          const appEntry = dbToAppEntry(data as DbJournalEntry);
          // Replace temp entry with real one from DB
          setEntries(prev => prev.map(e => e.id === newId ? appEntry : e));
          return appEntry.id;
        }
      } catch (error) {
        console.error('Failed to add journal entry:', error);
        // Keep optimistic entry
      }
    }
    
    return newId;
  }, [user, isAuthenticated]);

  const updateEntry = useCallback(async (id: string, updates: Partial<JournalEntry>) => {
    if (isAuthenticated && user) {
      try {
        const dbUpdates: Record<string, unknown> = {};
        if (updates.spreadName !== undefined) dbUpdates.spread_name = updates.spreadName;
        if (updates.question !== undefined) dbUpdates.question = updates.question;
        if (updates.cards !== undefined) dbUpdates.cards = updates.cards;
        if (updates.notes !== undefined) dbUpdates.notes = updates.notes;
        if (updates.aiAnalysis !== undefined) dbUpdates.ai_analysis = updates.aiAnalysis;
        if (updates.type !== undefined) dbUpdates.entry_type = updates.type;
        // New fields
        if (updates.conversationData !== undefined) dbUpdates.conversation_data = updates.conversationData;
        if (updates.mentorId !== undefined) dbUpdates.mentor_id = updates.mentorId;
        if (updates.deckStyleId !== undefined) dbUpdates.deck_style_id = updates.deckStyleId;
        if (updates.isFavorite !== undefined) dbUpdates.is_favorite = updates.isFavorite;
        
        const { error } = await supabase
          .from('journal_entries')
          .update(dbUpdates)
          .eq('id', id);
        
        if (error) {
          console.error('Failed to update journal entry:', error);
        }
      } catch (error) {
        console.error('Failed to update journal entry:', error);
      }
    }
    
    setEntries(prev => prev.map(e => 
      e.id === id ? { ...e, ...updates } : e
    ));
  }, [user, isAuthenticated]);

  const toggleFavorite = useCallback(async (id: string) => {
    const entry = entries.find(e => e.id === id);
    if (!entry) return;
    
    const newValue = !entry.isFavorite;
    await updateEntry(id, { isFavorite: newValue });
  }, [entries, updateEntry]);

  const createNote = useCallback(async (title: string, content: string): Promise<string> => {
    return await addEntry({
      spreadName: title,
      question: '',
      cards: [],
      notes: content,
      type: 'note'
    });
  }, [addEntry]);

  const deleteEntry = useCallback(async (id: string) => {
    // Optimistic update - remove from state immediately
    const previousEntries = entries;
    setEntries(prev => prev.filter(e => e.id !== id));
    
    if (isAuthenticated && user) {
      try {
        const { error } = await supabase
          .from('journal_entries')
          .delete()
          .eq('id', id);
        
        if (error) {
          console.error('Failed to delete journal entry:', error);
          // Revert optimistic update on error
          setEntries(previousEntries);
        }
      } catch (error) {
        console.error('Failed to delete journal entry:', error);
        // Revert optimistic update on error
        setEntries(previousEntries);
      }
    }
  }, [user, isAuthenticated, entries]);

  const getEntryById = useCallback((id: string) => {
    return entries.find(e => e.id === id);
  }, [entries]);

  return {
    entries,
    loading,
    addEntry,
    updateEntry,
    deleteEntry,
    getEntryById,
    toggleFavorite,
    createNote
  };
}
