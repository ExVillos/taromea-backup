import type { HoroscopeMode } from './useHoroscope';
import type { ThematicFocus } from '@/components/horoscope/HoroscopeThemeTabs';

interface HoroscopeCacheData {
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

function getTodayKey(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function getCacheKey(sign: string, language: string, mode: HoroscopeMode, focus: ThematicFocus): string {
  return `horoscope_cache_${getTodayKey()}_${sign}_${language}_${mode}_${focus}`;
}

export function loadFromLocalCache(sign: string, language: string, mode: HoroscopeMode, focus: ThematicFocus): HoroscopeCacheData | null {
  try {
    const key = getCacheKey(sign, language, mode, focus);
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    return JSON.parse(raw) as HoroscopeCacheData;
  } catch {
    return null;
  }
}

export function saveToLocalCache(sign: string, language: string, mode: HoroscopeMode, focus: ThematicFocus, data: HoroscopeCacheData): void {
  try {
    const key = getCacheKey(sign, language, mode, focus);
    localStorage.setItem(key, JSON.stringify(data));
    // Clean old keys
    const today = getTodayKey();
    for (let i = localStorage.length - 1; i >= 0; i--) {
      const k = localStorage.key(i);
      if (k && k.startsWith('horoscope_cache_') && !k.startsWith(`horoscope_cache_${today}`)) {
        localStorage.removeItem(k);
      }
    }
  } catch {
    // localStorage full or unavailable — silent fail
  }
}
