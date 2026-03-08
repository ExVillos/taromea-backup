import { useState, useEffect, useCallback } from 'react';
import { useAuth } from './useAuth';
import { isTesterMode } from './useAuth';
import { supabase } from '@/integrations/supabase/client';

export type PlanType = 'free' | 'premium' | 'trial';

export interface Subscription {
  id: string;
  user_id: string;
  plan_type: PlanType;
  started_at: string;
  expires_at: string | null;
  stripe_customer_id: string | null;
  stripe_subscription_id: string | null;
  cancelled_at: string | null;
}

export type PremiumFeature = 
  | 'unlimited_spreads'
  | 'advanced_spreads'
  | 'all_guides'
  | 'full_follow_ups'
  | 'ai_card_message'
  | 'calendar_view'
  | 'unlimited_journal'
  | 'all_lessons'
  | 'create_community_spreads'
  | 'comment_spreads'
  | 'full_horoscope'
  | 'all_themes'
  | 'theme_creator'
  | 'mentor_chat'
  | 'ai_requests';

// Legacy constant kept for backwards compatibility - now loaded from DB
export const FREE_GUIDES = ['concise', 'modern_oracle', 'practical'];

// Default limits (fallback when DB values are not available)
export const DEFAULT_FREE_LIMITS = {
  unlimited_spreads: 3,
  ai_requests: 5,
  full_follow_ups: 2,
  unlimited_journal: 20,
  advanced_spreads: 3,
  all_lessons: 2,
  all_themes: 2,
  all_guides: 3,
};

// These are kept for backwards compatibility but will be overridden by DB values
export const FREE_LIMITS = {
  spreads_per_day: 3,
  ai_requests_per_day: 5,
  follow_ups_per_session: 2,
  journal_entries: 20,
  max_cards_in_spread: 3,
  lessons_available: 2,
  themes_available: 2,
};

export const PREMIUM_LIMITS = {
  spreads_per_day: Infinity,
  ai_requests_per_day: Infinity,
  follow_ups_per_session: 5,
  journal_entries: Infinity,
  max_cards_in_spread: 10,
  lessons_available: Infinity,
  themes_available: Infinity,
};

interface FeatureSetting {
  is_premium: boolean;
  free_limit: number | null;
  premium_limit: number | null;
}

interface FeatureSettings {
  [key: string]: FeatureSetting;
}

export function useSubscription() {
  const { user, loading: authLoading } = useAuth();
  const [subscription, setSubscription] = useState<Subscription | null>(null);
  const [loading, setLoading] = useState(true);
  const [checkingStripe, setCheckingStripe] = useState(false);
  const [featureSettings, setFeatureSettings] = useState<FeatureSettings>({});
  const [settingsLoaded, setSettingsLoaded] = useState(false);
  const [premiumGuideIds, setPremiumGuideIds] = useState<Set<string>>(new Set());
  const [stripeError, setStripeError] = useState(false);

  // Fetch premium guide IDs from database
  const fetchPremiumGuides = useCallback(async () => {
    try {
      const { data, error } = await supabase
        .from('custom_guides')
        .select('guide_id')
        .eq('is_premium', true)
        .eq('is_active', true);

      if (error) {
        console.error('Error fetching premium guides:', error);
        return;
      }

      if (data) {
        setPremiumGuideIds(new Set(data.map(g => g.guide_id)));
      }
    } catch (err) {
      console.error('Error fetching premium guides:', err);
    }
  }, []);

  // Fetch feature settings from database
  const fetchFeatureSettings = useCallback(async () => {
    try {
      const { data, error } = await supabase
        .from('premium_feature_settings')
        .select('feature_key, is_premium, free_limit, premium_limit');

      if (error) {
        console.error('Error fetching feature settings:', error);
        return;
      }

      if (data) {
        const settingsMap: FeatureSettings = {};
        data.forEach((setting) => {
          settingsMap[setting.feature_key] = {
            is_premium: setting.is_premium,
            free_limit: setting.free_limit,
            premium_limit: setting.premium_limit,
          };
        });
        setFeatureSettings(settingsMap);
        setSettingsLoaded(true);
      }
    } catch (err) {
      console.error('Error fetching feature settings:', err);
    }
  }, []);

  // Fetch settings on mount
  useEffect(() => {
    fetchFeatureSettings();
    fetchPremiumGuides();
  }, [fetchFeatureSettings, fetchPremiumGuides]);

  // Sync subscription with Stripe
  // Track last sync time to avoid excessive calls
  const lastSyncRef = useState<number>(0)[0];
  const lastSyncTimeRef = { current: lastSyncRef };

  const syncWithStripe = useCallback(async () => {
    if (!user || checkingStripe || isTesterMode()) return;
    
    // Debounce: skip if synced within last 30 seconds
    const now = Date.now();
    if (now - lastSyncTimeRef.current < 30000) return;
    
    // Verify we have a valid session before calling edge function
    const { data: sessionData } = await supabase.auth.getSession();
    if (!sessionData.session) return;
    
    lastSyncTimeRef.current = now;
    
    setCheckingStripe(true);
    try {
      const { error } = await supabase.functions.invoke('check-subscription');
      
      if (error) {
        console.error('Error checking Stripe subscription:', error);
        setStripeError(true);
        return;
      }

      setStripeError(false);

      // Refetch from database after sync
      const { data: subData } = await supabase
        .from('user_subscriptions')
        .select('*')
        .eq('user_id', user.id)
        .single();

      if (subData) {
        setSubscription(subData as Subscription);
      }
    } catch (err) {
      console.error('Error syncing with Stripe:', err);
      setStripeError(true);
    } finally {
      setCheckingStripe(false);
    }
  }, [user, checkingStripe]);

  const fetchSubscription = useCallback(async () => {
    if (authLoading) return; // Wait for auth to finish before deciding

    // Tester mode: treat as premium, skip all DB calls
    if (isTesterMode()) {
      setLoading(false);
      return;
    }

    if (!user) {
      setSubscription(null);
      setLoading(false);
      return;
    }

    try {
      const { data, error } = await supabase
        .from('user_subscriptions')
        .select('*')
        .eq('user_id', user.id)
        .single();

      if (error) {
        // If no subscription exists, create a free one
        if (error.code === 'PGRST116') {
          const { data: newSub, error: insertError } = await supabase
            .from('user_subscriptions')
            .insert({ user_id: user.id, plan_type: 'free' })
            .select()
            .single();

          if (!insertError && newSub) {
            setSubscription(newSub as Subscription);
          }
        }
      } else if (data) {
        setSubscription(data as Subscription);
      }

      // Sync with Stripe after initial fetch
      syncWithStripe();
    } catch (err) {
      console.error('Error fetching subscription:', err);
    } finally {
      setLoading(false);
    }
  }, [user, authLoading, syncWithStripe]);

  useEffect(() => {
    fetchSubscription();
  }, [fetchSubscription]);

  // Check for subscription success in URL
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('subscription') === 'success') {
      // Remove query param and sync
      window.history.replaceState({}, '', window.location.pathname);
      syncWithStripe();
    }
  }, [syncWithStripe]);

  const isPremium = useCallback((): boolean => {
    // Tester mode always gets premium access
    if (isTesterMode()) return true;

    if (!subscription) return false;
    
    // Check if premium or trial and not expired
    if (subscription.plan_type === 'free') return false;
    
    if (subscription.expires_at) {
      return new Date(subscription.expires_at) > new Date();
    }
    
    return subscription.plan_type === 'premium';
  }, [subscription]);

  // Get limit for a specific feature from DB
  const getLimit = useCallback((featureKey: string): number | null => {
    const setting = featureSettings[featureKey];
    if (!setting) {
      // Return default limit if feature not in DB
      const defaultLimit = DEFAULT_FREE_LIMITS[featureKey as keyof typeof DEFAULT_FREE_LIMITS];
      return isPremium() ? null : (defaultLimit ?? null);
    }
    return isPremium() ? setting.premium_limit : setting.free_limit;
  }, [featureSettings, isPremium]);

  // Check if feature is available for current user
  const canUseFeature = useCallback((feature: PremiumFeature): boolean => {
    // Fail-open: if loading or stripe error, allow access
    if (loading || stripeError) return true;
    
    // Premium users can use all features
    if (isPremium()) return true;
    
    // Check if feature is marked as premium in DB
    const setting = featureSettings[feature];
    if (setting) {
      return !setting.is_premium;
    }
    
    // Default: feature is premium-only if not in DB
    return false;
  }, [isPremium, featureSettings, loading, stripeError]);

  // Check if user is within limit for a feature
  const isWithinLimit = useCallback((featureKey: string, currentUsage: number): boolean => {
    const limit = getLimit(featureKey);
    // null limit means unlimited
    if (limit === null) return true;
    return currentUsage < limit;
  }, [getLimit]);

  const canUseGuide = useCallback((guideId: string): boolean => {
    if (isPremium()) return true;
    // If guide is in premium set, free user cannot access
    return !premiumGuideIds.has(guideId);
  }, [isPremium, premiumGuideIds]);

  // Get limits object (backwards compatible)
  const getLimits = useCallback(() => {
    if (isPremium()) {
      return {
        spreads_per_day: getLimit('unlimited_spreads') ?? Infinity,
        ai_requests_per_day: getLimit('ai_requests') ?? Infinity,
        follow_ups_per_session: getLimit('full_follow_ups') ?? 5,
        journal_entries: getLimit('unlimited_journal') ?? Infinity,
        max_cards_in_spread: getLimit('advanced_spreads') ?? 10,
        lessons_available: getLimit('all_lessons') ?? Infinity,
        themes_available: getLimit('all_themes') ?? Infinity,
      };
    }
    
    return {
      spreads_per_day: getLimit('unlimited_spreads') ?? DEFAULT_FREE_LIMITS.unlimited_spreads,
      ai_requests_per_day: getLimit('ai_requests') ?? DEFAULT_FREE_LIMITS.ai_requests,
      follow_ups_per_session: getLimit('full_follow_ups') ?? DEFAULT_FREE_LIMITS.full_follow_ups,
      journal_entries: getLimit('unlimited_journal') ?? DEFAULT_FREE_LIMITS.unlimited_journal,
      max_cards_in_spread: getLimit('advanced_spreads') ?? DEFAULT_FREE_LIMITS.advanced_spreads,
      lessons_available: getLimit('all_lessons') ?? DEFAULT_FREE_LIMITS.all_lessons,
      themes_available: getLimit('all_themes') ?? DEFAULT_FREE_LIMITS.all_themes,
    };
  }, [isPremium, getLimit]);

  const getMaxFollowUps = useCallback((): number => {
    const limit = getLimit('full_follow_ups');
    if (limit === null) return isPremium() ? 5 : DEFAULT_FREE_LIMITS.full_follow_ups;
    return limit;
  }, [getLimit, isPremium]);

  const canUseSpread = useCallback((cardCount: number): boolean => {
    if (isPremium()) return true;
    const maxCards = getLimit('advanced_spreads') ?? DEFAULT_FREE_LIMITS.advanced_spreads;
    return cardCount <= maxCards;
  }, [isPremium, getLimit]);

  // Create checkout session
  const createCheckout = useCallback(async (plan: 'monthly' | 'yearly') => {
    try {
      const { data, error } = await supabase.functions.invoke('create-checkout', {
        body: { plan },
      });

      if (error) throw error;
      if (data?.url) {
        window.open(data.url, '_blank');
      }
    } catch (err) {
      console.error('Error creating checkout:', err);
      throw err;
    }
  }, []);

  // Open customer portal
  const openCustomerPortal = useCallback(async () => {
    try {
      const { data, error } = await supabase.functions.invoke('customer-portal');

      if (error) throw error;
      
      // Handle admin-granted premium case
      if (data?.error === 'admin_granted_premium') {
        return { adminGranted: true, message: data.message };
      }
      
      if (data?.url) {
        window.open(data.url, '_blank');
        return { adminGranted: false };
      }
    } catch (err) {
      console.error('Error opening customer portal:', err);
      throw err;
    }
  }, []);

  return {
    subscription,
    loading: loading || authLoading,
    settingsLoaded,
    featureSettings,
    isPremium: isPremium(),
    canUseFeature,
    canUseGuide,
    getLimits,
    getLimit,
    isWithinLimit,
    getMaxFollowUps,
    canUseSpread,
    refetch: fetchSubscription,
    refetchSettings: fetchFeatureSettings,
    syncWithStripe,
    createCheckout,
    openCustomerPortal,
  };
}
