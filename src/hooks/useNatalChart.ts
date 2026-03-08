import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from './useAuth';
import { useProfile } from './useProfile';
import { useLanguage } from '@/contexts/LanguageContext';

export interface NatalChartData {
  sunSign: string;
  moonSign: string;
  ascendant: string;
  dominantElement: string;
  sunDescription: string;
  moonDescription: string;
  ascendantDescription: string;
  elementDescription: string;
  keyAspects: string[];
  personalitySnapshot: string;
  strengths: string[];
  challenges: string[];
  lifeTheme: string;
}

export function useNatalChart() {
  const { user } = useAuth();
  const { profile } = useProfile();
  const { language } = useLanguage();
  const [chartData, setChartData] = useState<NatalChartData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const hasRequiredData = !!(profile?.birth_date && (profile as any)?.birth_time);
  const birthPlace = (profile as any)?.birth_place as string | null;

  const fetchChart = useCallback(async () => {
    if (!user || !profile?.birth_date) return;

    setIsLoading(true);
    setError(null);

    try {
      // Check cache first
      const { data: cached } = await supabase
        .from('natal_chart_cache')
        .select('chart_data')
        .eq('user_id', user.id)
        .eq('language', language)
        .maybeSingle();

      if (cached?.chart_data) {
        setChartData(cached.chart_data as unknown as NatalChartData);
        setIsLoading(false);
        return;
      }

      // Generate via edge function
      const { data, error: funcError } = await supabase.functions.invoke('generate-natal-chart', {
        body: {
          birthDate: profile.birth_date,
          birthTime: (profile as any)?.birth_time || null,
          birthPlace: birthPlace || null,
          language,
        }
      });

      if (funcError) throw funcError;
      if (data?.chartData) {
        setChartData(data.chartData);
      }
    } catch (err) {
      console.error('Error fetching natal chart:', err);
      setError(err instanceof Error ? err.message : 'Failed to load natal chart');
    } finally {
      setIsLoading(false);
    }
  }, [user?.id, profile?.birth_date, (profile as any)?.birth_time, birthPlace, language]);

  useEffect(() => {
    if (profile?.birth_date) {
      fetchChart();
    }
  }, [fetchChart]);

  const regenerate = useCallback(async () => {
    if (!user) return;
    // Delete cache to force regeneration
    await supabase
      .from('natal_chart_cache')
      .delete()
      .eq('user_id', user.id)
      .eq('language', language);
    await fetchChart();
  }, [user?.id, language, fetchChart]);

  return {
    chartData,
    isLoading,
    error,
    hasRequiredData,
    regenerate,
  };
}
