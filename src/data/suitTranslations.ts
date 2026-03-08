import type { Language } from '@/contexts/LanguageContext';

export interface SuitTranslation {
  suit: 'Wands' | 'Cups' | 'Swords' | 'Pentacles';
  element: string;
  symbol: string;
  labels: Record<Language, string>;
  elements: Record<Language, string>;
}

export const suitTranslations: SuitTranslation[] = [
  {
    suit: 'Wands',
    element: 'Fire',
    symbol: '🔥',
    labels: {
      pl: 'Różdżki',
      en: 'Wands',
      de: 'Stäbe',
      nl: 'Staven',
      ru: 'Жезлы',
      uk: 'Жезли',
      pt: 'Paus',
      it: 'Bastoni',
      es: 'Bastos',
      fr: 'Bâtons',
      sv: 'Stavar',
      no: 'Staver'
    },
    elements: {
      pl: 'Ogień',
      en: 'Fire',
      de: 'Feuer',
      nl: 'Vuur',
      ru: 'Огонь',
      uk: 'Вогонь',
      pt: 'Fogo',
      it: 'Fuoco',
      es: 'Fuego',
      fr: 'Feu',
      sv: 'Eld',
      no: 'Ild'
    }
  },
  {
    suit: 'Cups',
    element: 'Water',
    symbol: '💧',
    labels: {
      pl: 'Kielichy',
      en: 'Cups',
      de: 'Kelche',
      nl: 'Bekers',
      ru: 'Кубки',
      uk: 'Кубки',
      pt: 'Copas',
      it: 'Coppe',
      es: 'Copas',
      fr: 'Coupes',
      sv: 'Bägare',
      no: 'Beger'
    },
    elements: {
      pl: 'Woda',
      en: 'Water',
      de: 'Wasser',
      nl: 'Water',
      ru: 'Вода',
      uk: 'Вода',
      pt: 'Água',
      it: 'Acqua',
      es: 'Agua',
      fr: 'Eau',
      sv: 'Vatten',
      no: 'Vann'
    }
  },
  {
    suit: 'Swords',
    element: 'Air',
    symbol: '💨',
    labels: {
      pl: 'Miecze',
      en: 'Swords',
      de: 'Schwerter',
      nl: 'Zwaarden',
      ru: 'Мечи',
      uk: 'Мечі',
      pt: 'Espadas',
      it: 'Spade',
      es: 'Espadas',
      fr: 'Épées',
      sv: 'Svärd',
      no: 'Sverd'
    },
    elements: {
      pl: 'Powietrze',
      en: 'Air',
      de: 'Luft',
      nl: 'Lucht',
      ru: 'Воздух',
      uk: 'Повітря',
      pt: 'Ar',
      it: 'Aria',
      es: 'Aire',
      fr: 'Air',
      sv: 'Luft',
      no: 'Luft'
    }
  },
  {
    suit: 'Pentacles',
    element: 'Earth',
    symbol: '🌍',
    labels: {
      pl: 'Pentakle',
      en: 'Pentacles',
      de: 'Münzen',
      nl: 'Pentakels',
      ru: 'Пентакли',
      uk: 'Пентаклі',
      pt: 'Ouros',
      it: 'Denari',
      es: 'Oros',
      fr: 'Deniers',
      sv: 'Pentagram',
      no: 'Mynter'
    },
    elements: {
      pl: 'Ziemia',
      en: 'Earth',
      de: 'Erde',
      nl: 'Aarde',
      ru: 'Земля',
      uk: 'Земля',
      pt: 'Terra',
      it: 'Terra',
      es: 'Tierra',
      fr: 'Terre',
      sv: 'Jord',
      no: 'Jord'
    }
  }
];

/**
 * Get translated suit name by suit key
 */
export function getSuitLabel(suit: string, language: Language): string {
  const suitData = suitTranslations.find(s => s.suit === suit);
  if (!suitData) return suit;
  return suitData.labels[language] || suitData.labels.en;
}

/**
 * Get translated element name by suit key
 */
export function getSuitElement(suit: string, language: Language): string {
  const suitData = suitTranslations.find(s => s.suit === suit);
  if (!suitData) return suit;
  return suitData.elements[language] || suitData.elements.en;
}
