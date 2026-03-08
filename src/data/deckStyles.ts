// Tarot deck visual styles for each mentor
// Original artistic styles inspired by different art movements and aesthetics

export interface DeckStyle {
  id: string;
  name: string;
  shortName: string;
  // Card back styling
  backPrimaryColor: string;
  backSecondaryColor: string;
  backAccentColor: string;
  backPattern: 'geometric' | 'organic' | 'minimal' | 'mystical' | 'nature' | 'cosmic' | 'modern';
  backSymbol: string;
  // Card front styling
  frontBorderColor: string;
  frontBgGradient: string;
  textColor: string;
  accentColor: string;
  // Overall aesthetic
  aesthetic: string;
  // Detailed description for display
  description: string;
}

export const deckStyles: Record<string, DeckStyle> = {
  'classic-golden': {
    id: 'classic-golden',
    name: 'Złota Klasyka',
    shortName: 'Klasyczna',
    // Classic deck: deep blue background with gold/yellow accents, red roses pattern
    backPrimaryColor: '220 55% 22%', // Deep royal blue
    backSecondaryColor: '45 85% 55%', // Bright gold
    backAccentColor: '0 70% 50%', // Rose red accents
    backPattern: 'geometric',
    backSymbol: '✡', // Hexagram - classic symbol
    frontBorderColor: '45 80% 50%', // Golden border
    frontBgGradient: 'linear-gradient(180deg, hsl(48 30% 95%) 0%, hsl(45 40% 88%) 100%)', // Cream/parchment
    textColor: '220 50% 25%', // Deep blue text
    accentColor: '0 65% 45%', // Red accent
    aesthetic: 'Klasyczna, tradycyjna, pełna symboliki',
    description: 'Styl inspirowany złotą erą tarota - średniowieczne postaci w tradycyjnych szatach. Żywe, jasne kolory ze złotym niebem i kremowym tłem pergaminu. Art Nouveau ramki z organicznymi wzorami winorośli.'
  },
  'soft-renaissance': {
    id: 'soft-renaissance',
    name: 'Miękki Renesans',
    shortName: 'Renesans',
    // Softer, warmer version with pastel tones
    backPrimaryColor: '270 35% 28%', // Soft purple
    backSecondaryColor: '42 65% 60%', // Soft gold
    backAccentColor: '200 45% 70%', // Soft blue
    backPattern: 'mystical',
    backSymbol: '☀', // Sun - warmth symbol
    frontBorderColor: '42 60% 55%', // Warm gold
    frontBgGradient: 'linear-gradient(180deg, hsl(40 35% 94%) 0%, hsl(35 45% 88%) 100%)', // Warm cream
    textColor: '270 40% 35%', // Soft purple text
    accentColor: '42 70% 55%', // Warm gold
    aesthetic: 'Ciepła, łagodna, pastelowa',
    description: 'Delikatna akwarelowa estetyka z ciepłymi pastelami. Miękkie fiolety, miodowe złota i delikatne błękity. Romantyczny styl Pre-Raphaelitów z płynnymi tkaninami i naturalnym światłem.'
  },
  'cosmic-esoteric': {
    id: 'cosmic-esoteric',
    name: 'Kosmiczna Ezoteryka',
    shortName: 'Kosmiczna',
    // Cosmic deck: psychedelic, Egyptian, cosmic with vibrant colors
    backPrimaryColor: '275 65% 18%', // Deep cosmic purple
    backSecondaryColor: '50 100% 50%', // Intense gold
    backAccentColor: '175 90% 45%', // Turquoise/teal
    backPattern: 'cosmic',
    backSymbol: '𓂀', // Eye symbol - Egyptian
    frontBorderColor: '50 95% 50%', // Bright gold
    frontBgGradient: 'linear-gradient(180deg, hsl(275 55% 12%) 0%, hsl(260 60% 8%) 100%)', // Deep purple-black
    textColor: '50 100% 55%', // Bright gold text
    accentColor: '175 85% 50%', // Turquoise
    aesthetic: 'Ezoteryczna, kosmiczna, psychodeliczna',
    description: 'Mistyka egipska spotyka Art Deco lat 20. Intensywne kolory - kosmiczne fiolety, elektryczne turkusy, szkarłat. Geometria święta i tła pełne gwiazd i mgławic.'
  },
  'urban-mystic': {
    id: 'urban-mystic',
    name: 'Miejska Mistyka',
    shortName: 'Miejska',
    // Contemporary, diverse, pink/coral tones with modern lifestyle
    backPrimaryColor: '340 50% 22%', // Deep magenta/berry
    backSecondaryColor: '350 75% 60%', // Coral pink
    backAccentColor: '45 95% 70%', // Warm yellow
    backPattern: 'modern',
    backSymbol: '☾', // Crescent moon - witchy symbol
    frontBorderColor: '350 65% 55%', // Coral
    frontBgGradient: 'linear-gradient(180deg, hsl(340 25% 95%) 0%, hsl(350 35% 90%) 100%)', // Soft pink
    textColor: '340 60% 35%', // Deep berry text
    accentColor: '350 80% 60%', // Vibrant coral
    aesthetic: 'Nowoczesna, feministyczna, inkluzywna',
    description: 'Współczesny styl miejski z różnorodną reprezentacją. Czysta estetyka graphic novel - koral, brzoskwinia, turkus. Nowoczesne ubrania, smartfony i miejskie scenerie.'
  },
  'ethereal-watercolor': {
    id: 'ethereal-watercolor',
    name: 'Eteryczna Akwarela',
    shortName: 'Eteryczna',
    // Watercolor, ethereal, warm oranges and teals
    backPrimaryColor: '200 45% 28%', // Teal-blue
    backSecondaryColor: '35 85% 60%', // Warm orange-gold
    backAccentColor: '25 90% 65%', // Orange-peach
    backPattern: 'organic',
    backSymbol: '✧', // Sparkle - light symbol
    frontBorderColor: '35 75% 55%', // Warm gold-orange
    frontBgGradient: 'linear-gradient(180deg, hsl(35 40% 95%) 0%, hsl(30 50% 90%) 100%)', // Warm cream
    textColor: '200 50% 35%', // Teal text
    accentColor: '35 85% 55%', // Warm orange
    aesthetic: 'Intuicyjna, akwarelowa, duchowa',
    description: 'Eteryczne portrety duchowe z miękkim, rozlanym tłem akwareli. Ciepłe pomarańcze i złota kontrastują z chłodnymi turkusami. Postacie z wewnętrznym światłem i aurą.'
  },
  'modern-minimal': {
    id: 'modern-minimal',
    name: 'Nowoczesny Minimalizm',
    shortName: 'Minimal',
    // Minimalist, clean, black/white/gold
    backPrimaryColor: '0 0% 12%', // Near black
    backSecondaryColor: '45 60% 55%', // Muted gold
    backAccentColor: '0 0% 60%', // Medium gray
    backPattern: 'minimal',
    backSymbol: '◇', // Diamond - simple geometric
    frontBorderColor: '45 50% 50%', // Subtle gold
    frontBgGradient: 'linear-gradient(180deg, hsl(0 0% 98%) 0%, hsl(0 0% 93%) 100%)', // Clean white
    textColor: '0 0% 15%', // Near black text
    accentColor: '45 55% 50%', // Muted gold
    aesthetic: 'Minimalistyczna, praktyczna, elegancka',
    description: 'Skandynawski minimalizm - czyste linie, czerń, biel i stonowane złoto. Dużo przestrzeni negatywnej. Proste ikony zamiast szczegółowych ilustracji. Elegancja w prostocie.'
  },
  'nature-spirit': {
    id: 'nature-spirit',
    name: 'Duch Natury',
    shortName: 'Natura',
    // Nature-based, black/white with pops of color, animal imagery
    backPrimaryColor: '0 0% 4%', // Pure black
    backSecondaryColor: '0 0% 92%', // Off-white
    backAccentColor: '0 75% 50%', // Blood red accent
    backPattern: 'nature',
    backSymbol: '◈', // Diamond with lines - geometric nature
    frontBorderColor: '0 0% 85%', // Light gray
    frontBgGradient: 'linear-gradient(180deg, hsl(0 0% 6%) 0%, hsl(0 0% 2%) 100%)', // Deep black
    textColor: '0 0% 90%', // Off-white text
    accentColor: '0 70% 45%', // Deep red
    aesthetic: 'Dzika, naturalna, monochromatyczna',
    description: 'Czarno-biała natura z rzadkimi akcentami koloru - czerwień, złoto, zieleń. Zwierzęta i las - wilki, węże, ptaki, ćmy. Geometryczne promienie tworzące mistyczną atmosferę.'
  }
};

// Map guide IDs to deck style IDs
export const guideDeckMap: Record<string, string> = {
  'concise': 'classic-golden',           // Helena - klasyczna
  'wise_warm': 'soft-renaissance',        // Kazimierz - ciepła
  'mystical_sage': 'cosmic-esoteric',     // Aureliusz - ezoteryczna
  'empathic_reader': 'urban-mystic',      // Magdalena - nowoczesna
  'psychologist': 'ethereal-watercolor',  // Aleksander - intuicyjna
  'practical': 'modern-minimal',          // Tomasz - praktyczna
  'analyst': 'classic-golden',            // Wiktor - klasyczna
  'mystic_woman': 'nature-spirit',        // Izabela - dzika
  'modern_oracle': 'ethereal-watercolor'  // Natalia - intuicyjna
};

export const getDeckStyleForGuide = (guideId: string): DeckStyle => {
  const deckId = guideDeckMap[guideId] || 'classic-golden';
  return deckStyles[deckId];
};

// Backward compatibility aliases
export const mentorDeckMap = guideDeckMap;
export const getDeckStyleForMentor = getDeckStyleForGuide;
