import { useState, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';

export interface AppStatistics {
  users: {
    total: number;
    byLanguage: Record<string, number>;
    withSoundEnabled: number;
  };
  journal: {
    total: number;
    byType: Record<string, number>;
    bySpread: Record<string, number>;
    last7Days: { date: string; count: number }[];
  };
  cards: {
    totalGenerated: number;
    byDeck: Record<string, number>;
  };
  guides: {
    favorites: { guideId: string; count: number }[];
  };
  // Backward compatibility alias
  mentors?: {
    favorites: { mentorId: string; count: number }[];
  };
}

interface UseAppStatisticsResult {
  statistics: AppStatistics | null;
  isLoading: boolean;
  error: string | null;
  fetchStatistics: () => Promise<void>;
}

export function useAppStatistics(): UseAppStatisticsResult {
  const [statistics, setStatistics] = useState<AppStatistics | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchStatistics = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      // Fetch users stats
      const { data: profiles, error: profilesError } = await supabase
        .from('profiles')
        .select('preferred_language, sound_enabled, favorite_guide_id');

      if (profilesError) throw profilesError;

      const userStats = {
        total: profiles?.length || 0,
        byLanguage: {} as Record<string, number>,
        withSoundEnabled: 0
      };

      const guideCounts: Record<string, number> = {};

      profiles?.forEach(profile => {
        // Language stats
        const lang = profile.preferred_language || 'pl';
        userStats.byLanguage[lang] = (userStats.byLanguage[lang] || 0) + 1;

        // Sound stats
        if (profile.sound_enabled) {
          userStats.withSoundEnabled++;
        }

        // Guide stats
        if (profile.favorite_guide_id) {
          guideCounts[profile.favorite_guide_id] = (guideCounts[profile.favorite_guide_id] || 0) + 1;
        }
      });

      // Fetch journal stats
      const { data: journalEntries, error: journalError } = await supabase
        .from('journal_entries')
        .select('entry_type, spread_name, created_at');

      if (journalError) throw journalError;

      const journalStats = {
        total: journalEntries?.length || 0,
        byType: {} as Record<string, number>,
        bySpread: {} as Record<string, number>,
        last7Days: [] as { date: string; count: number }[]
      };

      // Calculate last 7 days
      const last7DaysMap: Record<string, number> = {};
      const now = new Date();
      for (let i = 6; i >= 0; i--) {
        const date = new Date(now);
        date.setDate(date.getDate() - i);
        const dateStr = date.toISOString().split('T')[0];
        last7DaysMap[dateStr] = 0;
      }

      journalEntries?.forEach(entry => {
        // Type stats
        journalStats.byType[entry.entry_type] = (journalStats.byType[entry.entry_type] || 0) + 1;

        // Spread stats
        if (entry.spread_name) {
          journalStats.bySpread[entry.spread_name] = (journalStats.bySpread[entry.spread_name] || 0) + 1;
        }

        // Daily stats
        const entryDate = entry.created_at.split('T')[0];
        if (last7DaysMap[entryDate] !== undefined) {
          last7DaysMap[entryDate]++;
        }
      });

      journalStats.last7Days = Object.entries(last7DaysMap).map(([date, count]) => ({
        date,
        count
      }));

      // Fetch card generation stats
      const { data: cardImages, error: cardsError } = await supabase
        .from('generated_card_images')
        .select('deck_style_id');

      if (cardsError) throw cardsError;

      const cardStats = {
        totalGenerated: cardImages?.length || 0,
        byDeck: {} as Record<string, number>
      };

      cardImages?.forEach(card => {
        cardStats.byDeck[card.deck_style_id] = (cardStats.byDeck[card.deck_style_id] || 0) + 1;
      });

      // Sort guides by popularity
      const guideFavorites = Object.entries(guideCounts)
        .map(([guideId, count]) => ({ guideId, count }))
        .sort((a, b) => b.count - a.count);

      // Also create mentor format for backward compatibility
      const mentorFavorites = guideFavorites.map(g => ({ mentorId: g.guideId, count: g.count }));

      setStatistics({
        users: userStats,
        journal: journalStats,
        cards: cardStats,
        guides: { favorites: guideFavorites },
        mentors: { favorites: mentorFavorites }
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Błąd pobierania statystyk';
      setError(message);
      console.error('Error fetching statistics:', err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  return {
    statistics,
    isLoading,
    error,
    fetchStatistics
  };
}
