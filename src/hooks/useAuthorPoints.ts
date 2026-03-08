import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';

export interface AuthorPoints {
  id: string;
  user_id: string;
  total_points: number;
  published_count: number;
  total_views: number;
  total_bookmarks: number;
  created_at: string;
  updated_at: string;
}

export interface AuthorBadge {
  id: string;
  badge_id: string;
  name_pl: string;
  name_en: string;
  description_pl: string | null;
  description_en: string | null;
  icon: string;
  color: string;
  points_required: number;
  condition_type: 'published' | 'views' | 'bookmarks' | 'points';
  condition_value: number;
  display_order: number;
}

export interface UserBadge {
  id: string;
  user_id: string;
  badge_id: string;
  earned_at: string;
  badge?: AuthorBadge;
}

export function useAuthorPoints(userId?: string) {
  const { user } = useAuth();
  const targetUserId = userId || user?.id;

  const [points, setPoints] = useState<AuthorPoints | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const fetchPoints = useCallback(async () => {
    if (!targetUserId) {
      setPoints(null);
      setIsLoading(false);
      return;
    }

    try {
      const { data, error } = await (supabase
        .from('author_points' as any)
        .select('*')
        .eq('user_id', targetUserId)
        .maybeSingle() as any);

      if (error) throw error;
      setPoints(data as AuthorPoints | null);
    } catch (error) {
      console.error('Error fetching author points:', error);
    } finally {
      setIsLoading(false);
    }
  }, [targetUserId]);

  useEffect(() => {
    fetchPoints();
  }, [fetchPoints]);

  return { points, isLoading, fetchPoints };
}

export function useAuthorBadges() {
  const [badges, setBadges] = useState<AuthorBadge[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchBadges = useCallback(async () => {
    try {
      const { data, error } = await (supabase
        .from('author_badges' as any)
        .select('*')
        .order('display_order', { ascending: true }) as any);

      if (error) throw error;
      setBadges((data || []) as AuthorBadge[]);
    } catch (error) {
      console.error('Error fetching badges:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchBadges();
  }, [fetchBadges]);

  return { badges, isLoading, fetchBadges };
}

export function useUserBadges(userId?: string) {
  const { user } = useAuth();
  const targetUserId = userId || user?.id;

  const [userBadges, setUserBadges] = useState<UserBadge[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchUserBadges = useCallback(async () => {
    if (!targetUserId) {
      setUserBadges([]);
      setIsLoading(false);
      return;
    }

    try {
      const { data, error } = await (supabase
        .from('user_badges' as any)
        .select(`
          *,
          badge:author_badges(*)
        `)
        .eq('user_id', targetUserId)
        .order('earned_at', { ascending: false }) as any);

      if (error) throw error;
      
      const parsedData = (data || []).map((item: any) => ({
        ...item,
        badge: item.badge as AuthorBadge
      })) as UserBadge[];
      
      setUserBadges(parsedData);
    } catch (error) {
      console.error('Error fetching user badges:', error);
    } finally {
      setIsLoading(false);
    }
  }, [targetUserId]);

  useEffect(() => {
    fetchUserBadges();
  }, [fetchUserBadges]);

  // Check and award new badges
  const checkAndAwardBadges = useCallback(async (points: AuthorPoints, allBadges: AuthorBadge[]) => {
    if (!targetUserId) return;

    const earnedBadgeIds = new Set(userBadges.map(ub => ub.badge_id));
    const newBadges: string[] = [];

    for (const badge of allBadges) {
      if (earnedBadgeIds.has(badge.id)) continue;

      let earned = false;
      switch (badge.condition_type) {
        case 'published':
          earned = points.published_count >= badge.condition_value;
          break;
        case 'views':
          earned = points.total_views >= badge.condition_value;
          break;
        case 'bookmarks':
          earned = points.total_bookmarks >= badge.condition_value;
          break;
        case 'points':
          earned = points.total_points >= badge.condition_value;
          break;
      }

      if (earned) {
        newBadges.push(badge.id);
      }
    }

    if (newBadges.length > 0) {
      try {
        const { error } = await (supabase
          .from('user_badges' as any)
          .insert(newBadges.map(badgeId => ({
            user_id: targetUserId,
            badge_id: badgeId
          }))) as any);

        if (error) throw error;

        // Create notifications for new badges
        for (const badgeId of newBadges) {
          const badge = allBadges.find(b => b.id === badgeId);
          if (badge) {
            await (supabase.from('user_notifications' as any).insert({
              user_id: targetUserId,
              type: 'badge_earned',
              title: `Nowa odznaka: ${badge.name_pl}`,
              description: badge.description_pl || `New badge: ${badge.name_en}`,
              metadata: { 
                badge_id: badgeId,
                badge_name_pl: badge.name_pl,
                badge_name_en: badge.name_en
              }
            }) as any);
          }
        }

        fetchUserBadges();
      } catch (error) {
        console.error('Error awarding badges:', error);
      }
    }
  }, [targetUserId, userBadges, fetchUserBadges]);

  return { userBadges, isLoading, fetchUserBadges, checkAndAwardBadges };
}
