import { useState, useEffect, useCallback, useMemo } from 'react';
import { useAuth } from './useAuth';
import { isTesterMode } from './useAuth';
import { useSubscription } from './useSubscription';
import { supabase } from '@/integrations/supabase/client';

interface UserEnergy {
  id: string;
  user_id: string;
  daily_points: number;
  bonus_points: number;
  last_reset_date: string;
}

interface EnergyCost {
  id: string;
  feature_key: string;
  name_pl: string;
  name_en: string;
  cost: number;
  is_active: boolean;
  description: string | null;
}

interface EnergyPack {
  id: string;
  name_pl: string;
  name_en: string;
  points: number;
  price_pln: number;
  stripe_price_id: string | null;
  is_active: boolean;
  display_order: number;
}

const DEFAULT_DAILY_POINTS = 5;

export function useEnergy() {
  const { user } = useAuth();
  const { isPremium, loading: subLoading } = useSubscription();
  const [energy, setEnergy] = useState<UserEnergy | null>(null);
  const [costs, setCosts] = useState<EnergyCost[]>([]);
  const [packs, setPacks] = useState<EnergyPack[]>([]);
  const [loading, setLoading] = useState(true);

  const today = new Date().toISOString().split('T')[0];

  // Calculate time until midnight reset
  const timeUntilReset = useMemo(() => {
    const now = new Date();
    const midnight = new Date();
    midnight.setHours(24, 0, 0, 0);
    const diff = midnight.getTime() - now.getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    return { hours, minutes };
  }, []);

  const fetchEnergy = useCallback(async () => {
    if (!user || isTesterMode()) {
      setEnergy(null);
      setLoading(false);
      return;
    }

    try {
      // Fetch user energy
      const { data: energyData, error: energyError } = await supabase
        .from('user_energy')
        .select('*')
        .eq('user_id', user.id)
        .single();

      if (energyError && energyError.code === 'PGRST116') {
        // No record exists, create one
        const { data: newEnergy, error: insertError } = await supabase
          .from('user_energy')
          .insert({
            user_id: user.id,
            daily_points: DEFAULT_DAILY_POINTS,
            bonus_points: 0,
            last_reset_date: today,
          })
          .select()
          .single();

        if (!insertError && newEnergy) {
          setEnergy(newEnergy as UserEnergy);
        }
      } else if (energyData) {
        // Check if daily reset is needed
        if (energyData.last_reset_date !== today) {
          const { data: updatedEnergy, error: updateError } = await supabase
            .from('user_energy')
            .update({
              daily_points: DEFAULT_DAILY_POINTS,
              last_reset_date: today,
            })
            .eq('id', energyData.id)
            .select()
            .single();

          if (!updateError && updatedEnergy) {
            // Log the reset transaction
            await supabase.from('energy_transactions').insert({
              user_id: user.id,
              type: 'daily_reset',
              points_change: DEFAULT_DAILY_POINTS,
              balance_after: DEFAULT_DAILY_POINTS + energyData.bonus_points,
              metadata: { previous_daily: energyData.daily_points },
            });
            setEnergy(updatedEnergy as UserEnergy);
          }
        } else {
          setEnergy(energyData as UserEnergy);
        }
      }
    } catch (err) {
      console.error('Error fetching energy:', err);
    } finally {
      setLoading(false);
    }
  }, [user, today]);

  const fetchCosts = useCallback(async () => {
    const { data, error } = await supabase
      .from('energy_costs')
      .select('*')
      .eq('is_active', true);

    if (!error && data) {
      setCosts(data as EnergyCost[]);
    }
  }, []);

  const fetchPacks = useCallback(async () => {
    const { data, error } = await supabase
      .from('energy_packs')
      .select('*')
      .eq('is_active', true)
      .order('display_order', { ascending: true });

    if (!error && data) {
      setPacks(data as EnergyPack[]);
    }
  }, []);

  useEffect(() => {
    fetchEnergy();
    fetchCosts();
    fetchPacks();
  }, [fetchEnergy, fetchCosts, fetchPacks]);

  // Get cost for a specific feature
  const getFeatureCost = useCallback((featureKey: string): number => {
    const cost = costs.find(c => c.feature_key === featureKey);
    return cost?.cost ?? 1;
  }, [costs]);

  // Check if user can use a feature
  const canUseFeature = useCallback((featureKey: string): boolean => {
    if (isPremium) return true;
    if (!energy) return false;

    const cost = getFeatureCost(featureKey);
    if (cost === 0) return true;

    return (energy.daily_points + energy.bonus_points) >= cost;
  }, [isPremium, energy, getFeatureCost]);

  // Consume energy for a feature
  const consumeEnergy = useCallback(async (featureKey: string): Promise<boolean> => {
    if (isPremium) return true; // Premium users don't consume energy
    if (!user || !energy) return false;

    const cost = getFeatureCost(featureKey);
    if (cost === 0) return true; // Free feature

    const totalPoints = energy.daily_points + energy.bonus_points;
    if (totalPoints < cost) return false;

    // Calculate new values - consume from daily first, then bonus
    let newDaily = energy.daily_points;
    let newBonus = energy.bonus_points;
    let remaining = cost;

    if (newDaily >= remaining) {
      newDaily -= remaining;
      remaining = 0;
    } else {
      remaining -= newDaily;
      newDaily = 0;
      newBonus -= remaining;
    }

    try {
      const { error } = await supabase
        .from('user_energy')
        .update({
          daily_points: newDaily,
          bonus_points: newBonus,
        })
        .eq('id', energy.id);

      if (!error) {
        // Log the transaction
        await supabase.from('energy_transactions').insert({
          user_id: user.id,
          type: 'consumption',
          points_change: -cost,
          balance_after: newDaily + newBonus,
          feature_key: featureKey,
        });

        setEnergy(prev => prev ? {
          ...prev,
          daily_points: newDaily,
          bonus_points: newBonus,
        } : null);
        return true;
      }
    } catch (err) {
      console.error('Error consuming energy:', err);
    }
    return false;
  }, [isPremium, user, energy, getFeatureCost]);

  // Total points
  const totalPoints = energy ? energy.daily_points + energy.bonus_points : 0;
  const dailyPoints = energy?.daily_points ?? 0;
  const bonusPoints = energy?.bonus_points ?? 0;

  // Combined loading: wait for both energy and subscription to be ready
  const isLoading = loading || subLoading;

  return {
    // State
    dailyPoints,
    bonusPoints,
    totalPoints,
    loading: isLoading,
    isPremium,
    costs,
    packs,
    
    // Helpers
    getFeatureCost,
    canUseFeature,
    timeUntilReset,
    
    // Actions
    consumeEnergy,
    refetch: fetchEnergy,
  };
}
