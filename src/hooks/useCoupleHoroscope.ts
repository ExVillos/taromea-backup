import { useState, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useProfile } from './useProfile';

interface PersonData {
  name: string;
  birthDate: string; // YYYY-MM-DD
  description: string;
}

interface CoupleHoroscopeState {
  person1: PersonData;
  person2: PersonData;
  result: string;
  isGenerating: boolean;
  error: string | null;
  savedToJournal: boolean;
}

export function useCoupleHoroscope() {
  const { profile } = useProfile();

  const [state, setState] = useState<CoupleHoroscopeState>({
    person1: {
      name: profile?.display_name || '',
      birthDate: profile?.birth_date || '',
      description: '',
    },
    person2: { name: '', birthDate: '', description: '' },
    result: '',
    isGenerating: false,
    error: null,
    savedToJournal: false,
  });

  const syncProfile = useCallback(() => {
    if (profile) {
      setState(prev => ({
        ...prev,
        person1: {
          ...prev.person1,
          name: prev.person1.name || profile.display_name || '',
          birthDate: prev.person1.birthDate || profile.birth_date || '',
        },
      }));
    }
  }, [profile]);

  const updatePerson1 = useCallback((updates: Partial<PersonData>) => {
    setState(prev => ({ ...prev, person1: { ...prev.person1, ...updates } }));
  }, []);

  const updatePerson2 = useCallback((updates: Partial<PersonData>) => {
    setState(prev => ({ ...prev, person2: { ...prev.person2, ...updates } }));
  }, []);

  const generateCoupleHoroscope = useCallback(async (language: string) => {
    setState(prev => ({ ...prev, isGenerating: true, error: null, result: '', savedToJournal: false }));

    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session?.access_token) {
        throw new Error('Not authenticated');
      }

      const response = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/couple-horoscope`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${session.access_token}`,
          },
          body: JSON.stringify({
            person1: state.person1,
            person2: state.person2,
            language,
          }),
        }
      );

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        if (response.status === 403) {
          throw new Error(errData.error || 'This request has been blocked due to age safety concerns.');
        }
        throw new Error(errData.error || `Error ${response.status}`);
      }

      if (!response.body) throw new Error('No response body');

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let textBuffer = '';
      let fullResult = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        textBuffer += decoder.decode(value, { stream: true });

        let newlineIndex: number;
        while ((newlineIndex = textBuffer.indexOf('\n')) !== -1) {
          let line = textBuffer.slice(0, newlineIndex);
          textBuffer = textBuffer.slice(newlineIndex + 1);

          if (line.endsWith('\r')) line = line.slice(0, -1);
          if (line.startsWith(':') || line.trim() === '') continue;
          if (!line.startsWith('data: ')) continue;

          const jsonStr = line.slice(6).trim();
          if (jsonStr === '[DONE]') break;

          try {
            const parsed = JSON.parse(jsonStr);
            const content = parsed.choices?.[0]?.delta?.content;
            if (content) {
              fullResult += content;
              setState(prev => ({ ...prev, result: fullResult }));
            }
          } catch {
            textBuffer = line + '\n' + textBuffer;
            break;
          }
        }
      }

      // Final flush
      if (textBuffer.trim()) {
        for (let raw of textBuffer.split('\n')) {
          if (!raw) continue;
          if (raw.endsWith('\r')) raw = raw.slice(0, -1);
          if (raw.startsWith(':') || raw.trim() === '') continue;
          if (!raw.startsWith('data: ')) continue;
          const jsonStr = raw.slice(6).trim();
          if (jsonStr === '[DONE]') continue;
          try {
            const parsed = JSON.parse(jsonStr);
            const content = parsed.choices?.[0]?.delta?.content;
            if (content) {
              fullResult += content;
              setState(prev => ({ ...prev, result: fullResult }));
            }
          } catch { /* ignore */ }
        }
      }

      setState(prev => ({ ...prev, isGenerating: false }));
    } catch (err) {
      console.error('Couple horoscope error:', err);
      setState(prev => ({
        ...prev,
        isGenerating: false,
        error: err instanceof Error ? err.message : 'Unknown error',
      }));
    }
  }, [state.person1, state.person2]);

  const saveToJournal = useCallback(async (addEntry: (entry: any) => Promise<string | undefined>) => {
    if (!state.result) return;

    try {
      await addEntry({
        spreadName: `🔮 ${state.person1.name} & ${state.person2.name}`,
        question: `Couple Horoscope: ${state.person1.name} ↔ ${state.person2.name}`,
        cards: [],
        aiAnalysis: state.result,
        type: 'spread',
      });
      setState(prev => ({ ...prev, savedToJournal: true }));
    } catch (err) {
      console.error('Save to journal error:', err);
    }
  }, [state.result, state.person1.name, state.person2.name]);

  const reset = useCallback(() => {
    setState({
      person1: {
        name: profile?.display_name || '',
        birthDate: profile?.birth_date || '',
        description: '',
      },
      person2: { name: '', birthDate: '', description: '' },
      result: '',
      isGenerating: false,
      error: null,
      savedToJournal: false,
    });
  }, [profile]);

  return {
    ...state,
    syncProfile,
    updatePerson1,
    updatePerson2,
    generateCoupleHoroscope,
    saveToJournal,
    reset,
  };
}
