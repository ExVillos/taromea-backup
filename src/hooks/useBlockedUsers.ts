import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import type { User } from '@supabase/supabase-js';

export interface BlockedUser {
  id: string;
  user_id: string;
  blocked_user_id: string;
  reason: string | null;
  created_at: string;
  expires_at: string | null;
  blocked_by: string | null;
  is_admin_block: boolean;
  block_type: string;
  // Joined data
  blocked_user_name?: string;
}

interface UseBlockedUsersProps {
  user: User | null;
}

export function useBlockedUsers({ user }: UseBlockedUsersProps) {
  const [blockedUsers, setBlockedUsers] = useState<BlockedUser[]>([]);
  const [blockedByUsers, setBlockedByUsers] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchBlockedUsers = useCallback(async () => {
    if (!user) {
      setBlockedUsers([]);
      setBlockedByUsers([]);
      setLoading(false);
      return;
    }

    try {
      // Fetch users blocked by current user
      const { data: blocked, error: blockedError } = await supabase
        .from('blocked_users')
        .select('*')
        .eq('user_id', user.id);

      if (blockedError) throw blockedError;

      // Fetch users who blocked the current user
      const { data: blockedBy, error: blockedByError } = await supabase
        .from('blocked_users')
        .select('user_id')
        .eq('blocked_user_id', user.id);

      if (blockedByError) throw blockedByError;

      // Get names of blocked users
      const blockedList = (blocked || []) as BlockedUser[];
      const blockedIds = blockedList.map(b => b.blocked_user_id);

      if (blockedIds.length > 0) {
        const { data: profiles } = await supabase
          .from('user_public_profiles')
          .select('user_id, display_name')
          .in('user_id', blockedIds);

        const profileMap = new Map(
          profiles?.map(p => [p.user_id, p.display_name]) || []
        );

        blockedList.forEach(b => {
          b.blocked_user_name = profileMap.get(b.blocked_user_id) || 'Nieznany użytkownik';
        });
      }

      setBlockedUsers(blockedList);
      setBlockedByUsers((blockedBy || []).map(b => b.user_id));
    } catch (err) {
      console.error('Error fetching blocked users:', err);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    fetchBlockedUsers();
  }, [fetchBlockedUsers]);

  const blockUser = useCallback(async (
    userId: string, 
    reason?: string,
    duration?: '24h' | '7d' | '30d' | 'permanent',
    isAdminBlock?: boolean
  ) => {
    if (!user) return { error: 'Not authenticated' };

    const calculateExpiresAt = (dur: string): string | null => {
      if (dur === 'permanent' || !dur) return null;
      
      const now = new Date();
      switch (dur) {
        case '24h': return new Date(now.getTime() + 24 * 60 * 60 * 1000).toISOString();
        case '7d': return new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000).toISOString();
        case '30d': return new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000).toISOString();
        default: return null;
      }
    };

    try {
      const { error } = await supabase
        .from('blocked_users')
        .insert({
          user_id: user.id,
          blocked_user_id: userId,
          reason: reason || null,
          expires_at: calculateExpiresAt(duration || 'permanent'),
          blocked_by: isAdminBlock ? user.id : null,
          is_admin_block: isAdminBlock || false,
          block_type: duration || 'permanent'
        });

      if (error) throw error;

      await fetchBlockedUsers();
      return { error: null };
    } catch (err) {
      console.error('Error blocking user:', err);
      return { error: err instanceof Error ? err.message : 'Failed to block user' };
    }
  }, [user, fetchBlockedUsers]);

  const unblockUser = useCallback(async (userId: string) => {
    if (!user) return { error: 'Not authenticated' };

    try {
      const { error } = await supabase
        .from('blocked_users')
        .delete()
        .eq('user_id', user.id)
        .eq('blocked_user_id', userId);

      if (error) throw error;

      setBlockedUsers(prev => prev.filter(b => b.blocked_user_id !== userId));
      return { error: null };
    } catch (err) {
      console.error('Error unblocking user:', err);
      return { error: err instanceof Error ? err.message : 'Failed to unblock user' };
    }
  }, [user]);

  const isBlocked = useCallback((userId: string): boolean => {
    return blockedUsers.some(b => {
      if (b.blocked_user_id !== userId) return false;
      // Check if block has expired
      if (b.expires_at && new Date(b.expires_at) < new Date()) return false;
      return true;
    });
  }, [blockedUsers]);

  const isBlockedBy = useCallback((userId: string): boolean => {
    return blockedByUsers.includes(userId);
  }, [blockedByUsers]);

  const getBlockedUserIds = useCallback((): string[] => {
    return blockedUsers.map(b => b.blocked_user_id);
  }, [blockedUsers]);

  return {
    blockedUsers,
    blockedByUsers,
    loading,
    blockUser,
    unblockUser,
    isBlocked,
    isBlockedBy,
    getBlockedUserIds,
    refetch: fetchBlockedUsers
  };
}
