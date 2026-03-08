import { useState, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { useLanguage } from '@/contexts/LanguageContext';

export interface CommunitySpreadPosition {
  index: number;
  title: string;
  description: string;
}

export interface CommunitySpread {
  id: string;
  name: string;
  description: string | null;
  card_count: number;
  positions: CommunitySpreadPosition[];
  category: string;
  status: 'pending' | 'approved' | 'rejected';
  rejection_reason: string | null;
  rating_avg: number;
  rating_count: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
  author_display_name?: string;
  user_id?: string;
  is_favorite?: boolean;
  user_rating?: number;
  original_language?: string;
  // Multilingual fields
  name_en?: string | null;
  name_de?: string | null;
  name_nl?: string | null;
  name_ru?: string | null;
  name_uk?: string | null;
  name_pt?: string | null;
  name_it?: string | null;
  name_es?: string | null;
  name_fr?: string | null;
  name_sv?: string | null;
  name_no?: string | null;
  description_en?: string | null;
  description_de?: string | null;
  description_nl?: string | null;
  description_ru?: string | null;
  description_uk?: string | null;
  description_pt?: string | null;
  description_it?: string | null;
  description_es?: string | null;
  description_fr?: string | null;
  description_sv?: string | null;
  description_no?: string | null;
  positions_translations?: Record<string, CommunitySpreadPosition[]>;
}


export interface CreateCommunitySpreadData {
  name: string;
  description?: string;
  card_count: number;
  positions: CommunitySpreadPosition[];
  category: string;
  language?: string;
}

export interface FetchOptions {
  search?: string;
  sortBy?: 'rating' | 'newest' | 'alphabetical';
  filter?: 'all' | 'favorites' | 'mine' | 'pending';
  category?: string;
  limit?: number;
}

export function useCommunitySpreads() {
  const [spreads, setSpreads] = useState<CommunitySpread[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();
  const { t } = useLanguage();

  const fetchSpreads = useCallback(async (options: FetchOptions = {}) => {
    setIsLoading(true);
    setError(null);

    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      // Use public view for general queries to avoid exposing user_id
      // Use direct table only for "mine" and "pending" admin queries
      const usePublicView = options.filter !== 'mine' && options.filter !== 'pending';
      
      let spreadsData: any[] = [];
      
      if (usePublicView) {
        // Use sanitized public view - no user_id exposed
        let query = supabase
          .from('community_spreads_public')
          .select('*');

        // Public view only shows approved & active spreads
        if (options.search) {
          query = query.or(`name.ilike.%${options.search}%,description.ilike.%${options.search}%`);
        }

        if (options.category && options.category !== 'all') {
          query = query.eq('category', options.category);
        }

        switch (options.sortBy) {
          case 'rating':
            query = query.order('rating_avg', { ascending: false }).order('rating_count', { ascending: false });
            break;
          case 'alphabetical':
            query = query.order('name', { ascending: true });
            break;
          case 'newest':
          default:
            query = query.order('created_at', { ascending: false });
            break;
        }

        if (options.limit) {
          query = query.limit(options.limit);
        }

        const { data, error: spreadsError } = await query;
        if (spreadsError) throw spreadsError;
        spreadsData = data || [];
      } else {
        // Use direct table for user's own spreads or admin pending view
        let query = supabase
          .from('community_spreads')
          .select('*');

        if (options.filter === 'mine' && user) {
          query = query.eq('user_id', user.id);
        } else if (options.filter === 'pending') {
          query = query.eq('status', 'pending');
        }

        query = query.eq('is_active', true);

        if (options.search) {
          query = query.or(`name.ilike.%${options.search}%,description.ilike.%${options.search}%`);
        }

        if (options.category && options.category !== 'all') {
          query = query.eq('category', options.category);
        }

        switch (options.sortBy) {
          case 'rating':
            query = query.order('rating_avg', { ascending: false }).order('rating_count', { ascending: false });
            break;
          case 'alphabetical':
            query = query.order('name', { ascending: true });
            break;
          case 'newest':
          default:
            query = query.order('created_at', { ascending: false });
            break;
        }

        if (options.limit) {
          query = query.limit(options.limit);
        }

        const { data, error: spreadsError } = await query;
        if (spreadsError) throw spreadsError;
        
        // For direct table queries, fetch author names separately
        const userIds = [...new Set((data || []).map(s => s.user_id))];
        let profileMap = new Map<string, string>();
        if (userIds.length > 0) {
          const { data: profiles } = await supabase
            .from('profiles')
            .select('user_id, display_name')
            .in('user_id', userIds);
          profileMap = new Map(profiles?.map(p => [p.user_id, p.display_name || 'Anonim']) || []);
        }
        
        spreadsData = (data || []).map(s => ({
          ...s,
          author_display_name: profileMap.get(s.user_id) || 'Anonim'
        }));
      }

      // Fetch favorites if user is logged in
      let favoriteIds = new Set<string>();
      if (user) {
        const { data: favorites } = await supabase
          .from('community_spread_favorites')
          .select('spread_id')
          .eq('user_id', user.id);
        
        favoriteIds = new Set(favorites?.map(f => f.spread_id) || []);
      }

      // Fetch user ratings if logged in
      let userRatings = new Map<string, number>();
      if (user && spreadsData?.length) {
        const { data: ratings } = await supabase
          .from('community_spread_ratings')
          .select('spread_id, rating')
          .eq('user_id', user.id)
          .in('spread_id', spreadsData.map(s => s.id));
        
        userRatings = new Map(ratings?.map(r => [r.spread_id, r.rating]) || []);
      }

      let result = spreadsData.map(spread => ({
        ...spread,
        positions: (spread.positions as unknown) as CommunitySpreadPosition[],
        status: (spread.status || 'approved') as 'pending' | 'approved' | 'rejected',
        category: spread.category || 'other',
        author_display_name: spread.author_display_name || 'Anonim',
        user_id: spread.user_id,
        is_favorite: favoriteIds.has(spread.id),
        user_rating: userRatings.get(spread.id)
      }));

      // Filter favorites after fetching
      if (options.filter === 'favorites') {
        result = result.filter(s => s.is_favorite);
      }

      setSpreads(result);
      return result;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unknown error';
      setError(message);
      console.error('Error fetching community spreads:', err);
      return [];
    } finally {
      setIsLoading(false);
    }
  }, []);

  const createSpread = useCallback(async (data: CreateCommunitySpreadData) => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('Not authenticated');

      const lang = data.language || 'pl';
      const insertData: Record<string, any> = {
        user_id: user.id,
        name: data.name,
        description: data.description || null,
        card_count: data.card_count,
        positions: JSON.parse(JSON.stringify(data.positions)),
        category: data.category || 'other',
        status: 'pending',
        original_language: lang
      };

      // If language is not Polish, also save to language-specific columns
      if (lang !== 'pl') {
        const langSuffix = lang;
        insertData[`name_${langSuffix}`] = data.name;
        if (data.description) {
          insertData[`description_${langSuffix}`] = data.description;
        }
        insertData.positions_translations = {
          [langSuffix]: data.positions
        };
      }

      const { data: newSpread, error } = await supabase
        .from('community_spreads')
        .insert([insertData as any])
        .select()
        .single();

      if (error) throw error;

      toast({
        title: t('communitySpreads.created'),
        description: t('communitySpreads.pendingApproval')
      });

      return newSpread;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unknown error';
      toast({
        title: t('common.error'),
        description: message,
        variant: 'destructive'
      });
      throw err;
    }
  }, [toast, t]);

  const rateSpread = useCallback(async (spreadId: string, rating: number) => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('Not authenticated');

      // Upsert rating
      const { error } = await supabase
        .from('community_spread_ratings')
        .upsert({
          spread_id: spreadId,
          user_id: user.id,
          rating
        }, {
          onConflict: 'spread_id,user_id'
        });

      if (error) throw error;

      // Update local state
      setSpreads(prev => prev.map(s => 
        s.id === spreadId ? { ...s, user_rating: rating } : s
      ));

      toast({
        title: t('communitySpreads.ratingSuccess')
      });

      return true;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unknown error';
      toast({
        title: t('common.error'),
        description: message,
        variant: 'destructive'
      });
      return false;
    }
  }, [toast, t]);

  const toggleFavorite = useCallback(async (spreadId: string) => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('Not authenticated');

      const spread = spreads.find(s => s.id === spreadId);
      const isFavorite = spread?.is_favorite;

      if (isFavorite) {
        const { error } = await supabase
          .from('community_spread_favorites')
          .delete()
          .eq('spread_id', spreadId)
          .eq('user_id', user.id);

        if (error) throw error;
      } else {
        const { error } = await supabase
          .from('community_spread_favorites')
          .insert({
            spread_id: spreadId,
            user_id: user.id
          });

        if (error) throw error;
      }

      // Update local state
      setSpreads(prev => prev.map(s => 
        s.id === spreadId ? { ...s, is_favorite: !isFavorite } : s
      ));

      toast({
        title: isFavorite 
          ? t('communitySpreads.removedFromFavorites')
          : t('communitySpreads.addedToFavorites')
      });

      return true;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unknown error';
      toast({
        title: t('common.error'),
        description: message,
        variant: 'destructive'
      });
      return false;
    }
  }, [spreads, toast, t]);

  const updateSpreadStatus = useCallback(async (
    spreadId: string, 
    status: 'approved' | 'rejected',
    rejectionReason?: string
  ) => {
    try {
      const { error } = await supabase
        .from('community_spreads')
        .update({
          status,
          rejection_reason: rejectionReason || null
        })
        .eq('id', spreadId);

      if (error) throw error;

      setSpreads(prev => prev.map(s => 
        s.id === spreadId ? { ...s, status, rejection_reason: rejectionReason || null } : s
      ));

      toast({
        title: status === 'approved' 
          ? t('communitySpreads.approved')
          : t('communitySpreads.rejected')
      });

      return true;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unknown error';
      toast({
        title: t('common.error'),
        description: message,
        variant: 'destructive'
      });
      return false;
    }
  }, [toast, t]);

  const deleteSpread = useCallback(async (spreadId: string) => {
    try {
      const { error } = await supabase
        .from('community_spreads')
        .delete()
        .eq('id', spreadId);

      if (error) throw error;

      setSpreads(prev => prev.filter(s => s.id !== spreadId));

      toast({
        title: t('communitySpreads.deleted')
      });

      return true;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unknown error';
      toast({
        title: t('common.error'),
        description: message,
        variant: 'destructive'
      });
      return false;
    }
  }, [toast, t]);

  return {
    spreads,
    isLoading,
    error,
    fetchSpreads,
    createSpread,
    rateSpread,
    toggleFavorite,
    updateSpreadStatus,
    deleteSpread
  };
}
