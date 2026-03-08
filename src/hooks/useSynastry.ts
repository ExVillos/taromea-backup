import { useState, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';

interface SynastryState {
  sign1: string;
  sign2: string;
  result: string;
  isGenerating: boolean;
  error: string | null;
}

export function useSynastry() {
  const [state, setState] = useState<SynastryState>({
    sign1: '',
    sign2: '',
    result: '',
    isGenerating: false,
    error: null,
  });

  const setSign1 = useCallback((sign: string) => {
    setState(prev => ({ ...prev, sign1: sign, result: '', error: null }));
  }, []);

  const setSign2 = useCallback((sign: string) => {
    setState(prev => ({ ...prev, sign2: sign, result: '', error: null }));
  }, []);

  const generateSynastry = useCallback(async (language: string) => {
    if (!state.sign1 || !state.sign2) return;

    setState(prev => ({ ...prev, isGenerating: true, error: null, result: '' }));

    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session?.access_token) throw new Error('Not authenticated');

      const response = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/generate-synastry`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${session.access_token}`,
          },
          body: JSON.stringify({
            sign1: state.sign1,
            sign2: state.sign2,
            language,
          }),
        }
      );

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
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
      console.error('Synastry error:', err);
      setState(prev => ({
        ...prev,
        isGenerating: false,
        error: err instanceof Error ? err.message : 'Unknown error',
      }));
    }
  }, [state.sign1, state.sign2]);

  const reset = useCallback(() => {
    setState({ sign1: '', sign2: '', result: '', isGenerating: false, error: null });
  }, []);

  return {
    ...state,
    setSign1,
    setSign2,
    generateSynastry,
    reset,
  };
}
