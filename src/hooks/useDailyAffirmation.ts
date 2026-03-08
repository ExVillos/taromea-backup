import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useLanguage } from '@/contexts/LanguageContext';

export interface AffirmationData {
  affirmation: string | null;
  theme: string | null;
  isLoading: boolean;
  error: string | null;
}

export function useDailyAffirmation(): AffirmationData {
  const { language } = useLanguage();
  
  const [affirmation, setAffirmation] = useState<string | null>(null);
  const [theme, setTheme] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  useEffect(() => {
    const fetchAffirmation = async () => {
      setIsLoading(true);
      setError(null);
      
      try {
        // First, try to get from cache
        const today = new Date().toISOString().split('T')[0];
        
        const { data: cached, error: cacheError } = await supabase
          .from('daily_affirmation_cache')
          .select('*')
          .eq('language', language)
          .eq('cache_date', today)
          .maybeSingle();
        
        if (cacheError) {
          console.error('Cache fetch error:', cacheError);
        }
        
        if (cached) {
          setAffirmation(cached.affirmation);
          setTheme(cached.theme);
          setIsLoading(false);
          return;
        }
        
        // If not in cache, call edge function to generate
        const { data, error: funcError } = await supabase.functions.invoke('generate-affirmation', {
          body: { language }
        });
        
        if (funcError) {
          throw funcError;
        }
        
        if (data) {
          setAffirmation(data.affirmation);
          setTheme(data.theme);
        }
      } catch (err) {
        console.error('Error fetching affirmation:', err);
        setError(err instanceof Error ? err.message : 'Nie udało się pobrać afirmacji');
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchAffirmation();
  }, [language]);
  
  return {
    affirmation,
    theme,
    isLoading,
    error
  };
}
