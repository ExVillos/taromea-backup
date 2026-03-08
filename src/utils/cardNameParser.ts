// Map of Polish card names to card IDs
// This enables converting legacy journal entries to visual card displays

const majorArcanaMap: Record<string, string> = {
  'głupiec': 'the_fool',
  'blazen': 'the_fool',
  'mag': 'the_magician',
  'arcykapłanka': 'the_high_priestess',
  'arcykaplan': 'the_high_priestess',
  'cesarzowa': 'the_empress',
  'cesarz': 'the_emperor',
  'hierofant': 'the_hierophant',
  'kochankowie': 'the_lovers',
  'rydwan': 'the_chariot',
  'siła': 'strength',
  'sila': 'strength',
  'moc': 'strength',
  'pustelnik': 'the_hermit',
  'koło fortuny': 'wheel_of_fortune',
  'kolo fortuny': 'wheel_of_fortune',
  'sprawiedliwość': 'justice',
  'sprawiedliwosc': 'justice',
  'wisielec': 'the_hanged_man',
  'śmierć': 'death',
  'smierc': 'death',
  'umiarkowanie': 'temperance',
  'diabeł': 'the_devil',
  'diabel': 'the_devil',
  'wieża': 'the_tower',
  'wieza': 'the_tower',
  'gwiazda': 'the_star',
  'księżyc': 'the_moon',
  'ksiezyc': 'the_moon',
  'słońce': 'the_sun',
  'slonce': 'the_sun',
  'sąd': 'judgement',
  'sad': 'judgement',
  'świat': 'the_world',
  'swiat': 'the_world',
  // English names fallback
  'the fool': 'the_fool',
  'the magician': 'the_magician',
  'the high priestess': 'the_high_priestess',
  'the empress': 'the_empress',
  'the emperor': 'the_emperor',
  'the hierophant': 'the_hierophant',
  'the lovers': 'the_lovers',
  'the chariot': 'the_chariot',
  'strength': 'strength',
  'the hermit': 'the_hermit',
  'wheel of fortune': 'wheel_of_fortune',
  'justice': 'justice',
  'the hanged man': 'the_hanged_man',
  'death': 'death',
  'temperance': 'temperance',
  'the devil': 'the_devil',
  'the tower': 'the_tower',
  'the star': 'the_star',
  'the moon': 'the_moon',
  'the sun': 'the_sun',
  'judgement': 'judgement',
  'the world': 'the_world',
};

const numberMap: Record<string, string> = {
  'as': 'ace',
  'ace': 'ace',
  'dwójka': 'two',
  'dwojka': 'two',
  'two': 'two',
  'trójka': 'three',
  'trojka': 'three',
  'three': 'three',
  'czwórka': 'four',
  'czworka': 'four',
  'four': 'four',
  'piątka': 'five',
  'piatka': 'five',
  'five': 'five',
  'szóstka': 'six',
  'szostka': 'six',
  'six': 'six',
  'siódemka': 'seven',
  'siodemka': 'seven',
  'seven': 'seven',
  'ósemka': 'eight',
  'osemka': 'eight',
  'eight': 'eight',
  'dziewiątka': 'nine',
  'dziewiatka': 'nine',
  'nine': 'nine',
  'dziesiątka': 'ten',
  'dziesiatka': 'ten',
  'ten': 'ten',
  'paź': 'page',
  'paz': 'page',
  'page': 'page',
  'rycerz': 'knight',
  'knight': 'knight',
  'królowa': 'queen',
  'krolowa': 'queen',
  'queen': 'queen',
  'król': 'king',
  'krol': 'king',
  'king': 'king',
};

const suitMap: Record<string, string> = {
  'różdżki': 'wands',
  'rozdzki': 'wands',
  'buławy': 'wands',
  'bulawy': 'wands',
  'wands': 'wands',
  'kielichy': 'cups',
  'puchary': 'cups',
  'cups': 'cups',
  'miecze': 'swords',
  'swords': 'swords',
  'pentakle': 'pentacles',
  'monety': 'pentacles',
  'denary': 'pentacles',
  'pentacles': 'pentacles',
};

export interface ParsedCard {
  cardId: string;
  isReversed: boolean;
}

/**
 * Parse a Polish/English card name into cardId and isReversed
 * Handles formats like:
 * - "Głupiec (odwrócona)"
 * - "As Mieczy (prosta)"
 * - "Królowa Kielichów"
 * - "The Fool reversed"
 */
export function parseLegacyCardName(cardName: string): ParsedCard | null {
  if (!cardName) return null;
  
  // Check for reversed indicator
  const reversedPatterns = [
    /\(odwrócon[ay]\)/i,
    /\(odwrocon[ay]\)/i,
    /\breversed\b/i,
    /\bodwrócon[ay]\b/i,
    /\bodwrocon[ay]\b/i,
  ];
  
  const isReversed = reversedPatterns.some(pattern => pattern.test(cardName));
  
  // Clean the name - remove orientation indicators
  let cleanName = cardName
    .replace(/\s*\(prosta\)\s*/gi, '')
    .replace(/\s*\(odwrócon[ay]\)\s*/gi, '')
    .replace(/\s*\(odwrocon[ay]\)\s*/gi, '')
    .replace(/\s*reversed\s*/gi, '')
    .replace(/\s*upright\s*/gi, '')
    .trim()
    .toLowerCase();
  
  // Try Major Arcana first
  if (majorArcanaMap[cleanName]) {
    return { cardId: majorArcanaMap[cleanName], isReversed };
  }
  
  // Try Minor Arcana - parse "Number Suit" format
  // Examples: "As Mieczy", "Królowa Kielichów", "Dwójka Różdżek"
  
  // Handle genitive case (Polish) - "Mieczy" -> "Miecze", "Kielichów" -> "Kielichy"
  const genitiveToNominative: Record<string, string> = {
    'mieczy': 'miecze',
    'kielichów': 'kielichy',
    'kielichow': 'kielichy',
    'różdżek': 'różdżki',
    'rozdzek': 'rozdzki',
    'buław': 'buławy',
    'bulaw': 'bulawy',
    'pentakli': 'pentakle',
    'monet': 'monety',
    'denarów': 'denary',
    'denarow': 'denary',
  };
  
  // Normalize genitive case
  for (const [genitive, nominative] of Object.entries(genitiveToNominative)) {
    cleanName = cleanName.replace(genitive, nominative);
  }
  
  // Split into words
  const words = cleanName.split(/\s+/);
  
  if (words.length >= 2) {
    // Try to find number and suit
    let number: string | null = null;
    let suit: string | null = null;
    
    for (const word of words) {
      if (!number && numberMap[word]) {
        number = numberMap[word];
      }
      if (!suit && suitMap[word]) {
        suit = suitMap[word];
      }
    }
    
    if (number && suit) {
      return { cardId: `${number}_of_${suit}`, isReversed };
    }
  }
  
  // Try single word that might be Major Arcana with different casing/accents
  for (const [name, id] of Object.entries(majorArcanaMap)) {
    if (cleanName.includes(name) || name.includes(cleanName)) {
      return { cardId: id, isReversed };
    }
  }
  
  return null;
}

/**
 * Batch parse multiple card names
 */
export function parseLegacyCardNames(cardNames: string[]): ParsedCard[] {
  return cardNames
    .map(name => parseLegacyCardName(name))
    .filter((card): card is ParsedCard => card !== null);
}
