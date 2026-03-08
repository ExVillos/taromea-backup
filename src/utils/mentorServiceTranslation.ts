/**
 * Helper to translate mentor service names from DB (stored in Polish)
 * to the user's current language using standard service type mappings.
 */

// Known default Polish service names mapped to their service_type
const KNOWN_POLISH_NAMES: Record<string, string> = {
  'Konsultacja tekstowa': 'chat',
  'Rozkład tarota': 'tarot_reading',
  'Czat': 'chat',
  'Sesja terapeutyczna': 'therapeutic',
  'Sesja wideo': 'video_session',
  'Analiza archetypowa': 'archetypal_analysis',
  'Kompleksowy rozkład': 'complex_reading',
};

/**
 * Returns the localized service name.
 * If the DB name matches a known Polish default, returns the translated version.
 * Otherwise returns the original DB name (custom name by mentor).
 */
export function getLocalizedServiceName(
  dbName: string,
  serviceType: string,
  t: (key: string) => string
): string {
  // If the name matches a known Polish default, use translation
  if (KNOWN_POLISH_NAMES[dbName]) {
    return t(`mentor.serviceDefaultName.${KNOWN_POLISH_NAMES[dbName]}`);
  }
  
  // Also try matching by service_type if the name looks like a default
  // (covers cases where mentor didn't customize the name)
  const translatedDefault = t(`mentor.serviceDefaultName.${serviceType}`);
  if (translatedDefault && !translatedDefault.startsWith('mentor.serviceDefaultName.')) {
    // Check if DB name equals the translated version in any language
    // If so, it's a default name - return current language translation
    if (dbName === translatedDefault) {
      return translatedDefault;
    }
  }

  // For non-Polish defaults that match the service type key, translate
  if (serviceType === 'chat' || serviceType === 'tarot_reading') {
    const defaultPl = serviceType === 'chat' ? 'Konsultacja tekstowa' : 'Rozkład tarota';
    if (dbName === defaultPl) {
      return t(`mentor.serviceDefaultName.${serviceType}`);
    }
  }

  return dbName;
}
