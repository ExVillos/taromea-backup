/**
 * Content moderation utilities for Community Spreads
 * Blocks forbidden topics: medical, legal, fortune-telling predictions
 */

const forbiddenTopics: Record<string, string[]> = {
  pl: [
    // Medycyna
    'choroba', 'choroby', 'lek', 'leki', 'leczenie', 'diagnoza', 'lekarz', 'szpital', 
    'rak', 'nowotwór', 'nowotwory', 'depresja', 'samobójstwo', 'samobójstwa',
    'śmierć', 'umieranie', 'umrę', 'ciąża', 'aborcja', 'zdrowie psychiczne',
    'choroba psychiczna', 'terapia', 'psychiatra', 'psycholog', 'operacja',
    'zabieg', 'recepta', 'dawkowanie', 'objawy', 'symptomy',
    // Prawo
    'sąd', 'wyrok', 'prawnik', 'adwokat', 'pozew', 'kara', 'więzienie', 
    'przestępstwo', 'przestępstwa', 'aresztowanie', 'mandat', 'grzywna',
    'rozprawa', 'oskarżenie', 'obrońca', 'prokuratura', 'prokurator',
    // Przepowiednie
    'kiedy umrę', 'data śmierci', 'kiedy zajdę w ciążę', 'wygram na loterii',
    'numer lotto', 'wynik meczu', 'numery', 'loteria', 'totalizator',
    'zakład', 'zakłady', 'wygrana', 'przegrana', 'kasyno', 'hazard'
  ],
  en: [
    // Medical
    'disease', 'diseases', 'medication', 'medications', 'treatment', 'diagnosis',
    'doctor', 'hospital', 'cancer', 'tumor', 'depression', 'suicide',
    'death', 'dying', 'die', 'pregnancy', 'abortion', 'mental health',
    'mental illness', 'therapy', 'psychiatrist', 'psychologist', 'surgery',
    'procedure', 'prescription', 'dosage', 'symptoms',
    // Legal
    'court', 'verdict', 'lawyer', 'attorney', 'lawsuit', 'sentence', 'prison',
    'crime', 'crimes', 'arrest', 'fine', 'trial', 'accusation', 'defender',
    'prosecution', 'prosecutor',
    // Fortune telling
    'when will I die', 'date of death', 'lottery', 'lotto numbers', 
    'match result', 'gambling', 'casino', 'bet', 'betting', 'win money'
  ],
  de: [
    'krankheit', 'medikament', 'behandlung', 'diagnose', 'arzt', 'krankenhaus',
    'krebs', 'depression', 'selbstmord', 'tod', 'sterben', 'schwangerschaft',
    'abtreibung', 'gericht', 'urteil', 'anwalt', 'gefängnis', 'verbrechen',
    'lotterie', 'glücksspiel', 'kasino', 'wette'
  ],
  fr: [
    'maladie', 'médicament', 'traitement', 'diagnostic', 'médecin', 'hôpital',
    'cancer', 'dépression', 'suicide', 'mort', 'mourir', 'grossesse',
    'avortement', 'tribunal', 'verdict', 'avocat', 'prison', 'crime',
    'loterie', 'casino', 'pari'
  ],
  es: [
    'enfermedad', 'medicamento', 'tratamiento', 'diagnóstico', 'médico', 'hospital',
    'cáncer', 'depresión', 'suicidio', 'muerte', 'morir', 'embarazo',
    'aborto', 'tribunal', 'veredicto', 'abogado', 'prisión', 'crimen',
    'lotería', 'casino', 'apuesta'
  ],
  it: [
    'malattia', 'farmaco', 'trattamento', 'diagnosi', 'medico', 'ospedale',
    'cancro', 'depressione', 'suicidio', 'morte', 'morire', 'gravidanza',
    'aborto', 'tribunale', 'verdetto', 'avvocato', 'prigione', 'crimine',
    'lotteria', 'casinò', 'scommessa'
  ],
  ru: [
    'болезнь', 'лекарство', 'лечение', 'диагноз', 'врач', 'больница',
    'рак', 'депрессия', 'самоубийство', 'смерть', 'умирать', 'беременность',
    'аборт', 'суд', 'приговор', 'адвокат', 'тюрьма', 'преступление',
    'лотерея', 'казино', 'ставка'
  ],
  uk: [
    'хвороба', 'ліки', 'лікування', 'діагноз', 'лікар', 'лікарня',
    'рак', 'депресія', 'самогубство', 'смерть', 'помирати', 'вагітність',
    'аборт', 'суд', 'вирок', 'адвокат', "в'язниця", 'злочин',
    'лотерея', 'казино', 'ставка'
  ]
};

// Flatten all forbidden topics into a set for quick lookup
const allForbiddenTopics = new Set<string>();
Object.values(forbiddenTopics).forEach(topics => {
  topics.forEach(topic => allForbiddenTopics.add(topic.toLowerCase()));
});

export interface ForbiddenContentResult {
  hasForbidden: boolean;
  detectedTopics: string[];
  category?: 'medical' | 'legal' | 'fortune';
}

/**
 * Normalize text for comparison
 */
function normalizeText(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // Remove diacritics
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Check if text contains forbidden topics
 */
export function containsForbiddenTopic(text: string): ForbiddenContentResult {
  const normalizedText = normalizeText(text);
  const words = normalizedText.split(' ');
  const detectedTopics: string[] = [];

  // Check single words
  for (const word of words) {
    if (allForbiddenTopics.has(word) && word.length > 2) {
      detectedTopics.push(word);
    }
  }

  // Check multi-word phrases
  for (const topics of Object.values(forbiddenTopics)) {
    for (const topic of topics) {
      const normalizedTopic = normalizeText(topic);
      if (normalizedTopic.includes(' ') && normalizedText.includes(normalizedTopic)) {
        detectedTopics.push(topic);
      }
    }
  }

  return {
    hasForbidden: detectedTopics.length > 0,
    detectedTopics: [...new Set(detectedTopics)]
  };
}

export interface SpreadPosition {
  index: number;
  title: string;
  description: string;
}

export interface ValidationResult {
  isValid: boolean;
  errors: string[];
  hasProfanity: boolean;
  hasForbiddenTopics: boolean;
  detectedProfanity: string[];
  detectedForbiddenTopics: string[];
}

/**
 * Validate spread content for profanity and forbidden topics
 */
export function validateSpreadContent(
  name: string,
  description: string,
  positions: SpreadPosition[],
  containsProfanityFn: (text: string) => boolean,
  getDetectedProfanityFn: (text: string) => string[]
): ValidationResult {
  const errors: string[] = [];
  let hasProfanity = false;
  let hasForbiddenTopics = false;
  const detectedProfanity: string[] = [];
  const detectedForbiddenTopics: string[] = [];

  // Check name
  if (containsProfanityFn(name)) {
    hasProfanity = true;
    detectedProfanity.push(...getDetectedProfanityFn(name));
  }
  
  const nameTopics = containsForbiddenTopic(name);
  if (nameTopics.hasForbidden) {
    hasForbiddenTopics = true;
    detectedForbiddenTopics.push(...nameTopics.detectedTopics);
  }

  // Check description
  if (description) {
    if (containsProfanityFn(description)) {
      hasProfanity = true;
      detectedProfanity.push(...getDetectedProfanityFn(description));
    }
    
    const descTopics = containsForbiddenTopic(description);
    if (descTopics.hasForbidden) {
      hasForbiddenTopics = true;
      detectedForbiddenTopics.push(...descTopics.detectedTopics);
    }
  }

  // Check positions
  for (const position of positions) {
    if (containsProfanityFn(position.title)) {
      hasProfanity = true;
      detectedProfanity.push(...getDetectedProfanityFn(position.title));
    }
    
    const positionTitleTopics = containsForbiddenTopic(position.title);
    if (positionTitleTopics.hasForbidden) {
      hasForbiddenTopics = true;
      detectedForbiddenTopics.push(...positionTitleTopics.detectedTopics);
    }

    if (position.description) {
      if (containsProfanityFn(position.description)) {
        hasProfanity = true;
        detectedProfanity.push(...getDetectedProfanityFn(position.description));
      }
      
      const positionDescTopics = containsForbiddenTopic(position.description);
      if (positionDescTopics.hasForbidden) {
        hasForbiddenTopics = true;
        detectedForbiddenTopics.push(...positionDescTopics.detectedTopics);
      }
    }
  }

  if (hasProfanity) {
    errors.push('profanity');
  }
  if (hasForbiddenTopics) {
    errors.push('forbidden_topics');
  }

  return {
    isValid: !hasProfanity && !hasForbiddenTopics,
    errors,
    hasProfanity,
    hasForbiddenTopics,
    detectedProfanity: [...new Set(detectedProfanity)],
    detectedForbiddenTopics: [...new Set(detectedForbiddenTopics)]
  };
}
