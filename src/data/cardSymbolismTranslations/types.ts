/**
 * Type definitions for localized card symbolism translations
 */

export interface LocalizedCardSymbolism {
  symbolism: string;
  contexts: {
    love: string;
    career: string;
    spiritual: string;
    health?: string;
  };
  numerology?: string;
  timing?: string;
}

export type CardSymbolismTranslations = Record<string, LocalizedCardSymbolism>;
