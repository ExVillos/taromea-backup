/**
 * Card Symbolism Translation System
 * 
 * Provides localized card symbolism data with fallback chain:
 * Selected Language -> English -> Polish
 */

import { cardSymbolism } from '../cardSymbolism';
import type { LocalizedCardSymbolism, CardSymbolismTranslations } from './types';

// Language translation imports (lazy loaded)
// Will be populated as translations are added
const translationModules: Record<string, () => Promise<{ default: CardSymbolismTranslations }>> = {
  de: () => import('./de'),
  es: () => import('./es'),
  fr: () => import('./fr'),
  it: () => import('./it'),
  pt: () => import('./pt'),
  nl: () => import('./nl'),
  sv: () => import('./sv'),
  no: () => import('./no'),
  ru: () => import('./ru'),
  uk: () => import('./uk'),
};

// Cache for loaded translations
const loadedTranslations: Record<string, CardSymbolismTranslations> = {};

/**
 * Get localized symbolism for a card
 * Synchronous version - uses cache or falls back to PL/EN
 */
export function getLocalizedSymbolism(
  cardId: string,
  language: string
): LocalizedCardSymbolism | null {
  const data = cardSymbolism[cardId];
  if (!data) return null;

  // Normalize cardId: convert underscores to hyphens for translation lookup
  const normalizedCardId = cardId.replace(/_/g, '-');

  // For Polish and English, use the main file directly
  if (language === 'pl' || language === 'en') {
    return {
      symbolism: data.symbolism[language],
      contexts: {
        love: data.contexts.love[language],
        career: data.contexts.career[language],
        spiritual: data.contexts.spiritual[language],
        health: data.contexts.health?.[language],
      },
      numerology: data.numerology?.[language],
      timing: data.timing?.[language],
    };
  }

  // Check if we have loaded translations for this language
  // Use normalizedCardId (with hyphens) for translation files
  if (loadedTranslations[language]?.[normalizedCardId]) {
    return loadedTranslations[language][normalizedCardId];
  }

  // Fallback chain: try English, then Polish
  return {
    symbolism: data.symbolism.en || data.symbolism.pl,
    contexts: {
      love: data.contexts.love.en || data.contexts.love.pl,
      career: data.contexts.career.en || data.contexts.career.pl,
      spiritual: data.contexts.spiritual.en || data.contexts.spiritual.pl,
      health: data.contexts.health?.en || data.contexts.health?.pl,
    },
    numerology: data.numerology?.en || data.numerology?.pl,
    timing: data.timing?.en || data.timing?.pl,
  };
}

/**
 * Preload translations for a specific language
 * Call this early to ensure translations are ready when needed
 */
export async function preloadSymbolismTranslations(language: string): Promise<void> {
  if (language === 'pl' || language === 'en') return;
  if (loadedTranslations[language]) return;
  
  const loader = translationModules[language];
  if (loader) {
    try {
      const module = await loader();
      loadedTranslations[language] = module.default;
    } catch (error) {
      console.warn(`Failed to load card symbolism translations for ${language}:`, error);
    }
  }
}

/**
 * Check if translations are available for a language
 */
export function hasSymbolismTranslations(language: string): boolean {
  return language === 'pl' || language === 'en' || !!loadedTranslations[language];
}

/**
 * Register translations for a language (for dynamic loading)
 */
export function registerSymbolismTranslations(
  language: string,
  translations: CardSymbolismTranslations
): void {
  loadedTranslations[language] = translations;
}

// Re-export types
export type { LocalizedCardSymbolism, CardSymbolismTranslations } from './types';
