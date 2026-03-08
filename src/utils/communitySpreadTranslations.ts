import { CommunitySpread, CommunitySpreadPosition } from '@/hooks/useCommunitySpreads';

const LANG_SUFFIX_MAP: Record<string, string> = {
  en: 'en', de: 'de', nl: 'nl', ru: 'ru', uk: 'uk',
  pt: 'pt', it: 'it', es: 'es', fr: 'fr', sv: 'sv', no: 'no'
};

/**
 * Get translated name for a community spread based on current language.
 * Falls back to original name (Polish).
 */
export function getTranslatedSpreadName(spread: CommunitySpread, language: string): string {
  if (language === 'pl') return spread.name;
  const suffix = LANG_SUFFIX_MAP[language];
  if (!suffix) return spread.name;
  const key = `name_${suffix}` as keyof CommunitySpread;
  return (spread[key] as string) || spread.name;
}

/**
 * Get translated description for a community spread.
 */
export function getTranslatedSpreadDescription(spread: CommunitySpread, language: string): string | null {
  if (language === 'pl') return spread.description;
  const suffix = LANG_SUFFIX_MAP[language];
  if (!suffix) return spread.description;
  const key = `description_${suffix}` as keyof CommunitySpread;
  return (spread[key] as string) || spread.description;
}

/**
 * Get translated positions for a community spread.
 * Falls back to original positions.
 */
export function getTranslatedPositions(spread: CommunitySpread, language: string): CommunitySpreadPosition[] {
  if (language === 'pl') return spread.positions;
  
  const translations = spread.positions_translations as Record<string, CommunitySpreadPosition[]> | undefined;
  if (translations && translations[language] && Array.isArray(translations[language])) {
    return translations[language].map((pos, idx) => ({
      index: pos.index ?? idx + 1,
      title: pos.title || spread.positions[idx]?.title || '',
      description: pos.description || spread.positions[idx]?.description || ''
    }));
  }
  
  return spread.positions;
}
