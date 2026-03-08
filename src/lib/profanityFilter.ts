// Multilingual profanity filter with bypass detection
// Supports: Polish, English, German, French, Spanish, Italian, Russian, Ukrainian, Czech, Slovak, Hungarian, Dutch

// Character substitution map for bypass detection
const charSubstitutions: Record<string, string[]> = {
  'a': ['@', '4', 'а'],
  'e': ['3', 'е', 'ę'],
  'i': ['1', '!', '|', 'і'],
  'o': ['0', 'о'],
  's': ['$', '5', 'ś'],
  'u': ['ü', 'ú', 'ù'],
  'c': ['ć', 'č'],
  'n': ['ń'],
  'z': ['ź', 'ż'],
  'l': ['ł', '1'],
  'b': ['8'],
  'g': ['9'],
  't': ['7'],
};

const profanityLists: Record<string, string[]> = {
  pl: [
    'kurwa', 'kurwy', 'kurwe', 'kurwo', 'kurwą', 'kurwie',
    'chuj', 'chuja', 'chuje', 'chujek', 'chujowy', 'chujowa', 'chujowe',
    'pierdol', 'pierdolić', 'pierdolę', 'pierdoli', 'pierdolony', 'pierdolona',
    'jebać', 'jebany', 'jebana', 'jebane', 'jebię', 'jebie',
    'skurwysyn', 'skurwiel', 'skurwysyny',
    'dziwka', 'dziwki', 'dziwko',
    'cipa', 'cipy', 'cipka',
    'dupa', 'dupek', 'dupka',
    'kutas', 'kutasy',
    'gówno', 'gówna', 'gówniany',
    'srać', 'sraj', 'sranie',
    'zasraniec', 'zasrany',
    'cholera', 'cholerny',
    'wkurwiony', 'wkurwiona', 'wkurwiać',
    'zajebisty', 'zajebista', 'zajebiste', 'zajebiście',
    'pojeb', 'pojebany', 'pojebana',
    'debil', 'debilny', 'debilka',
    'idiota', 'idiotka', 'idioci',
    'kretyn', 'kretynka',
    'ciul', 'ciule', 'ciulu',
    'suka', 'suki', 'suko',
    'pizda', 'pizdą', 'pizdę'
  ],
  en: [
    'fuck', 'fucker', 'fucking', 'fucked', 'fucks',
    'shit', 'shitty', 'bullshit', 'shitting',
    'ass', 'asshole', 'arse', 'arsehole',
    'bitch', 'bitches', 'bitchy',
    'damn', 'damned', 'goddamn',
    'cunt', 'cunts',
    'dick', 'dicks', 'dickhead',
    'cock', 'cocks', 'cocksucker',
    'pussy', 'pussies',
    'whore', 'whores',
    'slut', 'sluts', 'slutty',
    'bastard', 'bastards',
    'motherfucker', 'motherfucking',
    'wanker', 'wankers',
    'twat', 'twats',
    'prick', 'pricks',
    'nigger', 'nigga',
    'faggot', 'fag', 'fags',
    'retard', 'retarded'
  ],
  de: [
    'scheiße', 'scheisse', 'scheiss',
    'fick', 'ficken', 'gefickt', 'ficker',
    'arsch', 'arschloch',
    'hurensohn', 'hure', 'nutte',
    'wichser', 'wichsen',
    'fotze', 'fotzen',
    'schwanz', 'schwänze',
    'kacke', 'kacken',
    'vollidiot', 'idiot',
    'schlampe', 'schlampen',
    'bastard', 'bastarde',
    'drecksau', 'sau', 'schwein',
    'verfickt', 'beschissen',
    'miststück', 'mistkerl'
  ],
  fr: [
    'merde', 'merder', 'merdique',
    'putain', 'pute', 'putes',
    'connard', 'connasse', 'con',
    'enculer', 'enculé', 'enculée',
    'baiser', 'baisé', 'baisée',
    'foutre', 'foutue', 'foutu',
    'salope', 'salopes', 'salaud',
    'bordel', 'bordels',
    'chier', 'chié', 'chiée',
    'bite', 'bites',
    'couille', 'couilles',
    'nique', 'niquer', 'niqué',
    'branleur', 'branler',
    'gueule', 'ta gueule'
  ],
  es: [
    'mierda', 'mierdas',
    'puta', 'putas', 'puto', 'putos',
    'joder', 'jodido', 'jodida',
    'coño', 'coños',
    'culo', 'culos',
    'cabrón', 'cabrona', 'cabrones',
    'maricón', 'marica',
    'pendejo', 'pendeja',
    'chingar', 'chingada', 'chingado',
    'verga', 'vergas',
    'polla', 'pollas',
    'cojones', 'cojonudo',
    'hostia', 'hostias',
    'gilipollas', 'gilipolla'
  ],
  it: [
    'cazzo', 'cazzi',
    'merda', 'merde',
    'stronzo', 'stronza', 'stronzi',
    'puttana', 'puttane',
    'coglione', 'coglioni',
    'minchia', 'minchione',
    'fottere', 'fottuto', 'fottuta',
    'vaffanculo', 'fanculo',
    'porco', 'porca',
    'bastardo', 'bastarda',
    'cretino', 'cretina',
    'idiota', 'idioti'
  ],
  ru: [
    'блядь', 'бля', 'блять',
    'хуй', 'хуя', 'хуи', 'хуёвый',
    'пизда', 'пизды', 'пиздец',
    'ебать', 'ебаный', 'ебаная', 'ёб',
    'сука', 'суки', 'сучка',
    'мудак', 'мудаки',
    'говно', 'говна',
    'жопа', 'жопы',
    'залупа',
    'дерьмо',
    'ублюдок', 'ублюдки'
  ],
  uk: [
    'блядь', 'бля',
    'хуй', 'хуя',
    'пизда', 'пізда',
    'їбати', 'єбать',
    'сука', 'суко',
    'курва',
    'дупа',
    'лайно',
    'мудак'
  ],
  cs: [
    'kurva', 'kurvy', 'kurvo',
    'hovno', 'hovado', 'hovadina',
    'prdel', 'prdele',
    'kokot', 'kokoti',
    'debil', 'debile',
    'kretén', 'kreténi',
    'zmrd', 'zmrdi',
    'píča', 'piča',
    'vole', 'vůl',
    'hajzl', 'hajzle',
    'sráč', 'srát',
    'čurák', 'čuráci',
    'blbec', 'blbče',
    'idiot', 'idiote',
    'kunda', 'kundy'
  ],
  sk: [
    'kurva', 'kurvy',
    'hovno', 'hovado',
    'hajzel', 'hajzle',
    'debil', 'debile',
    'kokot', 'kokoti',
    'píča', 'piča',
    'prdel', 'prdele',
    'svina', 'sviňa',
    'zmrd', 'zmrdi',
    'kretén', 'kreténi',
    'idiot', 'idiote',
    'čurak', 'čuráci',
    'sráč', 'srať',
    'blbec', 'blbče'
  ],
  hu: [
    'kurva', 'kurvák',
    'fasz', 'faszom', 'faszfej',
    'szar', 'szaros', 'szart',
    'baszik', 'baszd', 'baszni',
    'segg', 'seggfej', 'segge',
    'köcsög', 'köcsögök',
    'geci', 'gecis',
    'buzi', 'buzik',
    'picsába', 'picsa', 'pina',
    'rohadék', 'rohadj',
    'fasszopó', 'nyald',
    'basszameg', 'bassza',
    'kibaszott', 'kibaszni'
  ],
  nl: [
    'kut', 'kutwijf', 'kutten',
    'lul', 'lullig', 'lullen',
    'klootzak', 'klootzakken',
    'godverdomme', 'godver',
    'tering', 'teringlijer',
    'kanker', 'kankerlijer',
    'hoer', 'hoeren',
    'schijt', 'schijten',
    'eikel', 'eikels',
    'rukker', 'rukken',
    'tyfus', 'tyfuslijer',
    'mongool', 'mongolen',
    'debiel', 'debielen',
    'klere', 'klerezooi',
    'trut', 'trutten'
  ]
};

// Flatten all profanity words into a single set for faster lookup
const allProfanityWords = new Set<string>(
  Object.values(profanityLists).flat().map(word => word.toLowerCase())
);

// Generate bypass variants for detection
function generateBypassPatterns(word: string): RegExp[] {
  const patterns: RegExp[] = [];
  
  // Original word with word boundaries
  patterns.push(new RegExp(`\\b${escapeRegex(word)}\\b`, 'gi'));
  
  // Word with spaces between letters (k u r w a)
  if (word.length >= 3) {
    const spacedPattern = word.split('').join('[\\s.\\-_]*');
    patterns.push(new RegExp(`\\b${spacedPattern}\\b`, 'gi'));
  }
  
  // Word with asterisks replacing characters (k*rwa, f*ck)
  const asteriskPattern = word.split('').map(char => {
    if (/[aeiouąęó]/i.test(char)) {
      return '[aeiouąęó*@0-9]?';
    }
    return escapeRegex(char);
  }).join('');
  patterns.push(new RegExp(`\\b${asteriskPattern}\\b`, 'gi'));
  
  return patterns;
}

// Normalize text by removing special characters and substitutions
function normalizeText(text: string): string {
  let normalized = text.toLowerCase();
  
  // Replace character substitutions
  for (const [char, subs] of Object.entries(charSubstitutions)) {
    for (const sub of subs) {
      normalized = normalized.replace(new RegExp(escapeRegex(sub), 'gi'), char);
    }
  }
  
  return normalized;
}

/**
 * Escape special regex characters in a string
 */
function escapeRegex(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Check if a text contains any profanity
 * @param text - The text to check
 * @returns true if profanity is found, false otherwise
 */
export function containsProfanity(text: string): boolean {
  if (!text || text.trim().length === 0) return false;
  
  const normalizedText = normalizeText(text);
  
  // Check each profanity word with bypass patterns
  for (const word of allProfanityWords) {
    // Direct word match with word boundaries
    const regex = new RegExp(`\\b${escapeRegex(word)}\\b`, 'i');
    if (regex.test(normalizedText)) {
      return true;
    }
    
    // Check for substring match (catches variations) - only for longer words
    if (word.length >= 4 && normalizedText.includes(word)) {
      return true;
    }
  }
  
  // Check with bypass patterns for common words
  const commonBypassWords = ['kurwa', 'fuck', 'shit', 'chuj', 'pizda', 'хуй', 'блядь'];
  for (const word of commonBypassWords) {
    const patterns = generateBypassPatterns(word);
    for (const pattern of patterns) {
      if (pattern.test(normalizedText)) {
        return true;
      }
    }
  }
  
  return false;
}

/**
 * Get a list of detected profanity words in the text
 * @param text - The text to check
 * @returns Array of detected profanity words
 */
export function getDetectedProfanity(text: string): string[] {
  if (!text || text.trim().length === 0) return [];
  
  const normalizedText = normalizeText(text);
  const detected: string[] = [];
  
  for (const word of allProfanityWords) {
    const regex = new RegExp(`\\b${escapeRegex(word)}\\b`, 'i');
    if (regex.test(normalizedText) || (word.length >= 4 && normalizedText.includes(word))) {
      detected.push(word);
    }
  }
  
  return [...new Set(detected)];
}

/**
 * Censor profanity in text by replacing detected words with asterisks
 * @param text - The text to censor
 * @returns Censored text with profanity replaced by ****
 */
export function censorProfanity(text: string): string {
  if (!text || text.trim().length === 0) return text;
  
  let censoredText = text;
  const normalizedForCheck = normalizeText(text);
  
  // Sort words by length (longest first) to avoid partial replacements
  const sortedWords = Array.from(allProfanityWords).sort((a, b) => b.length - a.length);
  
  for (const word of sortedWords) {
    // Check if word exists in normalized text
    const checkRegex = new RegExp(`\\b${escapeRegex(word)}\\b`, 'i');
    if (checkRegex.test(normalizedForCheck) || (word.length >= 4 && normalizedForCheck.includes(word))) {
      // Replace in original text (case-insensitive)
      const replaceRegex = new RegExp(`\\b${escapeRegex(word)}\\b`, 'gi');
      censoredText = censoredText.replace(replaceRegex, '****');
    }
  }
  
  // Also check for bypass patterns and censor them
  const commonBypassWords = ['kurwa', 'fuck', 'shit', 'chuj', 'pizda'];
  for (const word of commonBypassWords) {
    // Spaced variant (k u r w a)
    if (word.length >= 3) {
      const spacedPattern = word.split('').join('[\\s.\\-_]+');
      const spacedRegex = new RegExp(spacedPattern, 'gi');
      censoredText = censoredText.replace(spacedRegex, '****');
    }
    
    // Asterisk variant (k*rwa)
    const asteriskPattern = word.split('').map((char, i) => {
      if (i > 0 && i < word.length - 1 && /[aeiouąęó]/i.test(char)) {
        return '[*]';
      }
      return escapeRegex(char);
    }).join('');
    const asteriskRegex = new RegExp(`\\b${asteriskPattern}\\b`, 'gi');
    censoredText = censoredText.replace(asteriskRegex, '****');
  }
  
  return censoredText;
}

/**
 * Validate display name
 * @param name - The display name to validate
 * @returns Object with isValid boolean and error message if invalid
 */
export function validateDisplayName(name: string): { isValid: boolean; error?: string } {
  if (!name || name.trim().length === 0) {
    return { isValid: true }; // Empty name is allowed (will use email/default)
  }
  
  if (name.length > 30) {
    return { isValid: false, error: 'Nazwa może mieć maksymalnie 30 znaków' };
  }
  
  if (containsProfanity(name)) {
    return { isValid: false, error: 'Nazwa zawiera niedozwolone słowa' };
  }
  
  return { isValid: true };
}
