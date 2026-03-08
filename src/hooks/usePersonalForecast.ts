import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from './useAuth';
import { useProfile } from './useProfile';
import { useLanguage } from '@/contexts/LanguageContext';
import { getZodiacSign } from '@/utils/zodiacUtils';

export type ForecastMode = 'daily' | 'weekly' | 'monthly';

export interface PersonalForecastData {
  forecast: string;
  activeTransits: string[];
  developmentCycles: string[];
  lessonsAndChallenges: string;
  dailyGuidance: string;
  tarotSuggestion: string;
  energyLevel: string;
  bestTimeOfDay: string;
}

export function usePersonalForecast() {
  const { user } = useAuth();
  const { profile } = useProfile();
  const { language } = useLanguage();
  const [mode, setMode] = useState<ForecastMode>('daily');
  const [forecastData, setForecastData] = useState<PersonalForecastData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const hasRequiredData = !!(profile?.birth_date && (profile as any)?.birth_time);
  const zodiacSign = profile?.birth_date ? getZodiacSign(profile.birth_date) : null;

  const fetchForecast = useCallback(async () => {
    if (!user || !profile?.birth_date || !zodiacSign) return;

    setIsLoading(true);
    setError(null);

    try {
      const { data, error: funcError } = await supabase.functions.invoke('generate-personal-forecast', {
        body: {
          birthDate: profile.birth_date,
          birthTime: (profile as any)?.birth_time || null,
          birthPlace: (profile as any)?.birth_place || null,
          zodiacSign: zodiacSign.id,
          language,
          mode,
        }
      });

      if (funcError) throw funcError;
      if (data?.forecastData) {
        setForecastData(data.forecastData);
      }
    } catch (err) {
      console.error('Error fetching personal forecast:', err);
      setError(err instanceof Error ? err.message : 'Failed to load personal forecast');
    } finally {
      setIsLoading(false);
    }
  }, [user?.id, profile?.birth_date, (profile as any)?.birth_time, zodiacSign?.id, language, mode]);

  useEffect(() => {
    if (hasRequiredData && zodiacSign) {
      fetchForecast();
    }
  }, [fetchForecast, hasRequiredData]);

  return {
    forecastData,
    isLoading,
    error,
    hasRequiredData,
    mode,
    setMode,
    zodiacSign,
  };
}
