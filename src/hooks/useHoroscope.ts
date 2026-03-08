import { useState, useEffect, useMemo, useCallback, useRef } from 'react';

import { useProfile } from '@/hooks/useProfile';
import { useLanguage } from '@/contexts/LanguageContext';
import { getZodiacSign, ZodiacInfo, ZodiacSign, zodiacSigns } from '@/utils/zodiacUtils';
import type { ThematicFocus } from '@/components/horoscope/HoroscopeThemeTabs';
import { loadFromLocalCache, saveToLocalCache } from './useHoroscopeCache';

export type HoroscopeMode = 'daily' | 'tomorrow' | 'weekly' | 'monthly' | 'yearly';

export interface HoroscopeData {
  zodiacSign: ZodiacInfo | null;
  horoscope: string | null;
  luckyNumber: number | null;
  luckyColor: string | null;
  compatibility: string | null;
  theme: string | null;
  watch: string | null;
  action: string | null;
  mood: string | null;
  focusArea: string | null;
  tarotSuggestion: string | null;
  energyPoints: string[] | null;
  weekTheme: string | null;
  keyAreas: string[] | null;
  bestActionDays: string | null;
  reflectionDays: string | null;
  readingGuidance: string | null;
  monthTheme: string | null;
  closingTheme: string | null;
  openingTheme: string | null;
  tarotQuestions: string[] | null;
  yearTheme: string | null;
  yearChallenges: string | null;
  yearOpportunities: string | null;
  yearKeyMonths: string | null;
  mode: HoroscopeMode;
  setMode: (mode: HoroscopeMode) => void;
  thematicFocus: ThematicFocus;
  setThematicFocus: (focus: ThematicFocus) => void;
  isLoading: boolean;
  isFetching: boolean;
  error: string | null;
  hasBirthDate: boolean;
  selectedSign: ZodiacSign | null;
  setSelectedSign: (sign: ZodiacSign) => void;
  streamingText: string | null;
}

interface HoroscopeState {
  horoscope: string | null;
  luckyNumber: number | null;
  luckyColor: string | null;
  compatibility: string | null;
  theme: string | null;
  watch: string | null;
  action: string | null;
  mood: string | null;
  focusArea: string | null;
  tarotSuggestion: string | null;
  energyPoints: string[] | null;
  weekTheme: string | null;
  keyAreas: string[] | null;
  bestActionDays: string | null;
  reflectionDays: string | null;
  readingGuidance: string | null;
  monthTheme: string | null;
  closingTheme: string | null;
  openingTheme: string | null;
  tarotQuestions: string[] | null;
  yearTheme: string | null;
  yearChallenges: string | null;
  yearOpportunities: string | null;
  yearKeyMonths: string | null;
}

const emptyState: HoroscopeState = {
  horoscope: null, luckyNumber: null, luckyColor: null, compatibility: null,
  theme: null, watch: null, action: null, mood: null, focusArea: null,
  tarotSuggestion: null, energyPoints: null, weekTheme: null, keyAreas: null,
  bestActionDays: null, reflectionDays: null, readingGuidance: null,
  monthTheme: null, closingTheme: null, openingTheme: null, tarotQuestions: null,
  yearTheme: null, yearChallenges: null, yearOpportunities: null, yearKeyMonths: null,
};

function parseData(d: Record<string, any>): HoroscopeState {
  return {
    horoscope: d.horoscope ?? null,
    luckyNumber: d.luckyNumber ?? null,
    luckyColor: d.luckyColor ?? null,
    compatibility: d.compatibility ?? null,
    theme: d.theme || null,
    watch: d.watch || null,
    action: d.action || null,
    mood: d.mood || null,
    focusArea: d.focusArea || null,
    tarotSuggestion: d.tarotSuggestion || null,
    energyPoints: d.energyPoints || null,
    weekTheme: d.weekTheme || null,
    keyAreas: d.keyAreas || null,
    bestActionDays: d.bestActionDays || null,
    reflectionDays: d.reflectionDays || null,
    readingGuidance: d.readingGuidance || null,
    monthTheme: d.monthTheme || null,
    closingTheme: d.closingTheme || null,
    openingTheme: d.openingTheme || null,
    tarotQuestions: d.tarotQuestions
      ? (typeof d.tarotQuestions === 'string' ? (() => { try { const tq = JSON.parse(d.tarotQuestions); return Array.isArray(tq) ? tq : null; } catch { return null; } })() : (Array.isArray(d.tarotQuestions) ? d.tarotQuestions : null))
      : null,
    yearTheme: d.yearTheme || null,
    yearChallenges: d.yearChallenges || null,
    yearOpportunities: d.yearOpportunities || null,
    yearKeyMonths: d.yearKeyMonths || null,
  };
}

export function useHoroscope(): HoroscopeData {
  const { profile, loading: profileLoading } = useProfile();
  const { language } = useLanguage();
  
  const [selectedSignOverride, setSelectedSignOverride] = useState<ZodiacSign | null>(null);
  const [mode, setMode] = useState<HoroscopeMode>('daily');
  const [thematicFocus, setThematicFocus] = useState<ThematicFocus>('general');
  const [data, setData] = useState<HoroscopeState>(emptyState);
  const [isFetching, setIsFetching] = useState(false);
  const [isInitialLoad, setIsInitialLoad] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [streamingText, setStreamingText] = useState<string | null>(null);
  const hasDataRef = useRef(false);
  
  const userZodiacSign = useMemo(() => {
    if (!profile?.birth_date) return null;
    return getZodiacSign(profile.birth_date);
  }, [profile?.birth_date]);
  
  const activeSign = useMemo(() => {
    if (selectedSignOverride) {
      return zodiacSigns.find(s => s.id === selectedSignOverride) || null;
    }
    return userZodiacSign;
  }, [selectedSignOverride, userZodiacSign]);
  
  const hasBirthDate = !!profile?.birth_date;

  const setSelectedSign = useCallback((sign: ZodiacSign) => {
    setSelectedSignOverride(sign);
  }, []);

  useEffect(() => {
    if (!activeSign) {
      setData(emptyState);
      hasDataRef.current = false;
      setIsInitialLoad(true);
      return;
    }

    // Try localStorage cache first
    const cached = loadFromLocalCache(activeSign.id, language, mode, thematicFocus);
    if (cached) {
      setData(parseData(cached));
      hasDataRef.current = true;
      setIsInitialLoad(false);
      setError(null);
      return;
    }
    
    const abortController = new AbortController();
    
    const fetchHoroscope = async () => {
      if (!hasDataRef.current) {
        setIsInitialLoad(true);
      }
      setIsFetching(true);
      setError(null);
      setStreamingText(null);
      
      try {
        const url = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/generate-horoscope`;
        const resp = await fetch(url, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
            'apikey': import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,
          },
          body: JSON.stringify({ zodiacSign: activeSign.id, language, mode, thematicFocus }),
          signal: abortController.signal,
        });

        if (!resp.ok) {
          throw new Error(`HTTP error ${resp.status}`);
        }

        const contentType = resp.headers.get('content-type') || '';

        if (contentType.includes('text/event-stream') && resp.body) {
          // SSE streaming response (new generation)
          const reader = resp.body.getReader();
          const decoder = new TextDecoder();
          let buffer = '';
          let accumulated = '';
          let streamDone = false;

          // Show content area immediately (streaming started)
          setIsInitialLoad(false);

          while (!streamDone) {
            const { done, value } = await reader.read();
            if (done) break;
            buffer += decoder.decode(value, { stream: true });

            let newlineIdx: number;
            while ((newlineIdx = buffer.indexOf('\n')) !== -1) {
              let line = buffer.slice(0, newlineIdx);
              buffer = buffer.slice(newlineIdx + 1);
              if (line.endsWith('\r')) line = line.slice(0, -1);
              if (!line.startsWith('data: ')) continue;
              const jsonStr = line.slice(6).trim();
              if (jsonStr === '[DONE]') { streamDone = true; break; }

              try {
                const parsed = JSON.parse(jsonStr);

                if (parsed.complete) {
                  // Final structured data
                  const completeData = parseData(parsed.complete);
                  setData(completeData);
                  hasDataRef.current = true;
                  saveToLocalCache(activeSign.id, language, mode, thematicFocus, completeData);
                  setStreamingText(null);
                } else if (parsed.delta) {
                  accumulated += parsed.delta;
                  // Extract partial "horoscope" value from the accumulating JSON
                  const match = accumulated.match(/"horoscope"\s*:\s*"((?:[^"\\]|\\.)*)$/);
                  if (match) {
                    const partial = match[1]
                      .replace(/\\n/g, '\n')
                      .replace(/\\"/g, '"')
                      .replace(/\\\\/g, '\\');
                    setStreamingText(partial);
                  }
                }
              } catch { /* partial JSON, skip */ }
            }
          }
        } else {
          // JSON response (cached or fallback)
          const respData = await resp.json();
          if (respData.error) throw new Error(respData.error);
          const parsed = parseData(respData);
          setData(parsed);
          hasDataRef.current = true;
          saveToLocalCache(activeSign.id, language, mode, thematicFocus, parsed);
        }
      } catch (err) {
        if (abortController.signal.aborted) return;
        console.error('Error fetching horoscope:', err);
        setError(err instanceof Error ? err.message : 'Failed to load horoscope');
      } finally {
        setIsFetching(false);
        setIsInitialLoad(false);
        setStreamingText(null);
      }
    };
    
    fetchHoroscope();
    
    return () => {
      abortController.abort();
    };
  }, [activeSign?.id, language, mode, thematicFocus]);
  
  return {
    ...data,
    zodiacSign: activeSign,
    mode,
    setMode,
    thematicFocus,
    setThematicFocus,
    isLoading: (isInitialLoad && !hasDataRef.current) || profileLoading,
    isFetching,
    error,
    hasBirthDate,
    selectedSign: selectedSignOverride || userZodiacSign?.id || null,
    setSelectedSign,
    streamingText,
  };
}
