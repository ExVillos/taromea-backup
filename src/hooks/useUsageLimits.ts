import { useState, useEffect, useCallback } from 'react';
import { useAuth } from './useAuth';
import { useSubscription, DEFAULT_FREE_LIMITS } from './useSubscription';
import { supabase } from '@/integrations/supabase/client';

interface UsageLimits {
  id: string;
  user_id: string;
  limit_date: string;
  spreads_used: number;
  ai_requests_used: number;
  follow_ups_used: number;
}

export function useUsageLimits() {
  const { user } = useAuth();
  const { isPremium, getLimit, getLimits } = useSubscription();
  const [usage, setUsage] = useState<UsageLimits | null>(null);
  const [loading, setLoading] = useState(true);

  const today = new Date().toISOString().split('T')[0];

  // Get dynamic limits from subscription hook
  const dynamicLimits = getLimits();

  const fetchUsage = useCallback(async () => {
    if (!user) {
      setUsage(null);
      setLoading(false);
      return;
    }

    try {
      const { data, error } = await supabase
        .from('usage_limits')
        .select('*')
        .eq('user_id', user.id)
        .eq('limit_date', today)
        .single();

      if (error && error.code === 'PGRST116') {
        // No record for today, create one
        const { data: newUsage, error: insertError } = await supabase
          .from('usage_limits')
          .insert({
            user_id: user.id,
            limit_date: today,
            spreads_used: 0,
            ai_requests_used: 0,
            follow_ups_used: 0,
          })
          .select()
          .single();

        if (!insertError && newUsage) {
          setUsage(newUsage as UsageLimits);
        }
      } else if (data) {
        setUsage(data as UsageLimits);
      }
    } catch (err) {
      console.error('Error fetching usage limits:', err);
    } finally {
      setLoading(false);
    }
  }, [user, today]);

  useEffect(() => {
    fetchUsage();
  }, [fetchUsage]);

  const incrementUsage = useCallback(async (type: 'spreads' | 'ai_requests' | 'follow_ups') => {
    if (!user || !usage) return false;

    const columnMap = {
      spreads: 'spreads_used',
      ai_requests: 'ai_requests_used',
      follow_ups: 'follow_ups_used',
    };

    const column = columnMap[type];
    const currentValue = usage[column as keyof UsageLimits] as number;

    try {
      const { error } = await supabase
        .from('usage_limits')
        .update({ [column]: currentValue + 1 })
        .eq('id', usage.id);

      if (!error) {
        setUsage(prev => prev ? { ...prev, [column]: currentValue + 1 } : null);
        return true;
      }
    } catch (err) {
      console.error('Error incrementing usage:', err);
    }
    return false;
  }, [user, usage]);

  const canDoSpread = useCallback((): boolean => {
    if (isPremium) return true;
    if (!usage) return true; // Allow if not loaded yet
    
    // Use dynamic limit from DB
    const spreadsLimit = getLimit('unlimited_spreads') ?? DEFAULT_FREE_LIMITS.unlimited_spreads;
    return usage.spreads_used < spreadsLimit;
  }, [isPremium, usage, getLimit]);

  const canUseAI = useCallback((): boolean => {
    if (isPremium) return true;
    if (!usage) return true;
    
    // Use dynamic limit from DB
    const aiLimit = getLimit('ai_requests') ?? DEFAULT_FREE_LIMITS.ai_requests;
    return usage.ai_requests_used < aiLimit;
  }, [isPremium, usage, getLimit]);

  const getSpreadsRemaining = useCallback((): number => {
    if (isPremium) return Infinity;
    
    const spreadsLimit = getLimit('unlimited_spreads') ?? DEFAULT_FREE_LIMITS.unlimited_spreads;
    if (!usage) return spreadsLimit;
    return Math.max(0, spreadsLimit - usage.spreads_used);
  }, [isPremium, usage, getLimit]);

  const getAIRequestsRemaining = useCallback((): number => {
    if (isPremium) return Infinity;
    
    const aiLimit = getLimit('ai_requests') ?? DEFAULT_FREE_LIMITS.ai_requests;
    if (!usage) return aiLimit;
    return Math.max(0, aiLimit - usage.ai_requests_used);
  }, [isPremium, usage, getLimit]);

  const getUsagePercentage = useCallback((type: 'spreads' | 'ai_requests'): number => {
    if (isPremium) return 0;
    if (!usage) return 0;

    if (type === 'spreads') {
      const limit = getLimit('unlimited_spreads') ?? DEFAULT_FREE_LIMITS.unlimited_spreads;
      return Math.min(100, (usage.spreads_used / limit) * 100);
    } else {
      const limit = getLimit('ai_requests') ?? DEFAULT_FREE_LIMITS.ai_requests;
      return Math.min(100, (usage.ai_requests_used / limit) * 100);
    }
  }, [isPremium, usage, getLimit]);

  return {
    usage,
    loading,
    incrementUsage,
    canDoSpread,
    canUseAI,
    getSpreadsRemaining,
    getAIRequestsRemaining,
    getUsagePercentage,
    refetch: fetchUsage,
    limits: dynamicLimits,
  };
}
