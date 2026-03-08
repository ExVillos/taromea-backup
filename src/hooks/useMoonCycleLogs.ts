import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from './useAuth';
import { getCurrentMoonPhase } from '@/utils/moonPhaseUtils';

export type MoodType = 'great' | 'good' | 'neutral' | 'low' | 'difficult';

export interface MoonCycleLog {
  id: string;
  user_id: string;
  log_date: string;
  phase_id: string;
  mood: MoodType | null;
  energy_level: number | null;
  notes: string | null;
  created_at: string;
}

export const moodEmojis: Record<MoodType, string> = {
  great: '✨',
  good: '😊',
  neutral: '😐',
  low: '😔',
  difficult: '😣',
};

export function useMoonCycleLogs() {
  const { user } = useAuth();
  const [logs, setLogs] = useState<MoonCycleLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [todayLog, setTodayLog] = useState<MoonCycleLog | null>(null);

  const fetchLogs = useCallback(async (limit = 90) => {
    if (!user) { setLogs([]); setLoading(false); return; }

    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('moon_cycle_logs')
        .select('*')
        .eq('user_id', user.id)
        .order('log_date', { ascending: false })
        .limit(limit);

      if (error) throw error;
      const mapped = (data || []) as MoonCycleLog[];
      setLogs(mapped);

      const today = new Date().toISOString().split('T')[0];
      setTodayLog(mapped.find(l => l.log_date === today) || null);
    } catch (err) {
      console.error('Error fetching moon logs:', err);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => { fetchLogs(); }, [fetchLogs]);

  const logToday = useCallback(async (mood?: MoodType, energyLevel?: number, notes?: string) => {
    if (!user) return;

    const phase = getCurrentMoonPhase();
    const today = new Date().toISOString().split('T')[0];

    const payload = {
      user_id: user.id,
      log_date: today,
      phase_id: phase.id,
      mood: mood || null,
      energy_level: energyLevel || null,
      notes: notes || null,
    };

    const { data, error } = await supabase
      .from('moon_cycle_logs')
      .upsert(payload, { onConflict: 'user_id,log_date' })
      .select()
      .single();

    if (error) {
      console.error('Error logging moon cycle:', error);
      return;
    }

    const log = data as MoonCycleLog;
    setTodayLog(log);
    setLogs(prev => {
      const filtered = prev.filter(l => l.log_date !== today);
      return [log, ...filtered];
    });
  }, [user]);

  const updateLog = useCallback(async (logDate: string, updates: { mood?: MoodType; energy_level?: number; notes?: string }) => {
    if (!user) return;

    const { data, error } = await supabase
      .from('moon_cycle_logs')
      .update(updates)
      .eq('user_id', user.id)
      .eq('log_date', logDate)
      .select()
      .single();

    if (error) {
      console.error('Error updating moon log:', error);
      return;
    }

    const log = data as MoonCycleLog;
    setLogs(prev => prev.map(l => l.log_date === logDate ? log : l));
    if (todayLog?.log_date === logDate) setTodayLog(log);
  }, [user, todayLog]);

  // Pattern statistics
  const getStats = useCallback(() => {
    if (logs.length === 0) return null;

    const moodCounts: Record<string, number> = {};
    const phaseMoods: Record<string, { moods: string[]; energies: number[] }> = {};

    logs.forEach(log => {
      if (log.mood) {
        moodCounts[log.mood] = (moodCounts[log.mood] || 0) + 1;
      }
      if (!phaseMoods[log.phase_id]) {
        phaseMoods[log.phase_id] = { moods: [], energies: [] };
      }
      if (log.mood) phaseMoods[log.phase_id].moods.push(log.mood);
      if (log.energy_level) phaseMoods[log.phase_id].energies.push(log.energy_level);
    });

    // Find best phase (highest avg energy)
    let bestPhase: string | null = null;
    let bestAvg = 0;
    Object.entries(phaseMoods).forEach(([phaseId, data]) => {
      if (data.energies.length > 0) {
        const avg = data.energies.reduce((a, b) => a + b, 0) / data.energies.length;
        if (avg > bestAvg) { bestAvg = avg; bestPhase = phaseId; }
      }
    });

    // Most common mood
    const topMood = Object.entries(moodCounts).sort((a, b) => b[1] - a[1])[0]?.[0] as MoodType | undefined;

    return {
      totalLogs: logs.length,
      moodCounts,
      phaseMoods,
      bestPhase,
      bestPhaseAvgEnergy: bestAvg,
      topMood,
      logsWithMood: logs.filter(l => l.mood).length,
    };
  }, [logs]);

  return {
    logs,
    loading,
    todayLog,
    logToday,
    updateLog,
    getStats,
    refetch: fetchLogs,
  };
}
