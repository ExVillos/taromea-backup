import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

interface AppSetting {
  id: string;
  key: string;
  value: string;
  description: string | null;
  updated_at: string;
}

interface UseAppSettingsResult {
  settings: Record<string, string>;
  isLoading: boolean;
  error: string | null;
  getSetting: (key: string) => string | undefined;
  updateSetting: (key: string, value: string) => Promise<boolean>;
  refreshSettings: () => Promise<void>;
}

export function useAppSettings(): UseAppSettingsResult {
  const [settings, setSettings] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  const fetchSettings = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const { data, error: fetchError } = await supabase
        .from('app_settings')
        .select('*');

      if (fetchError) throw fetchError;

      const settingsMap: Record<string, string> = {};
      (data as AppSetting[] | null)?.forEach(setting => {
        settingsMap[setting.key] = setting.value;
      });

      setSettings(settingsMap);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Błąd pobierania ustawień';
      setError(message);
      console.error('Error fetching app settings:', err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchSettings();
  }, [fetchSettings]);

  const getSetting = useCallback((key: string) => {
    return settings[key];
  }, [settings]);

  const updateSetting = useCallback(async (key: string, value: string): Promise<boolean> => {
    try {
      const { error: upsertError } = await supabase
        .from('app_settings')
        .upsert({ key, value }, { onConflict: 'key' });

      if (upsertError) throw upsertError;

      setSettings(prev => ({ ...prev, [key]: value }));

      toast({
        title: 'Zapisano',
        description: `Ustawienie "${key}" zostało zaktualizowane`
      });

      return true;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Błąd aktualizacji ustawienia';
      toast({
        title: 'Błąd',
        description: message,
        variant: 'destructive'
      });
      return false;
    }
  }, [toast]);

  return {
    settings,
    isLoading,
    error,
    getSetting,
    updateSetting,
    refreshSettings: fetchSettings
  };
}
