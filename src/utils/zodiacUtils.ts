import type { Language } from '@/contexts/LanguageContext';

export type ZodiacSign = 
  | 'aries' | 'taurus' | 'gemini' | 'cancer' 
  | 'leo' | 'virgo' | 'libra' | 'scorpio' 
  | 'sagittarius' | 'capricorn' | 'aquarius' | 'pisces';

export type ZodiacElement = 'fire' | 'earth' | 'air' | 'water';

export interface ZodiacInfo {
  id: ZodiacSign;
  name: Record<Language, string>;
  symbol: string;
  element: ZodiacElement;
  dateRange: { 
    start: { month: number; day: number }; 
    end: { month: number; day: number } 
  };
}

export const zodiacSigns: ZodiacInfo[] = [
  { 
    id: 'aries', 
    name: { 
      pl: 'Baran', 
      en: 'Aries',
      de: 'Widder',
      nl: 'Ram',
      ru: 'Овен',
      uk: 'Овен',
      pt: 'Áries',
      it: 'Ariete',
      es: 'Aries',
      fr: 'Bélier',
      sv: 'Väduren',
      no: 'Væren'
    }, 
    symbol: '♈', 
    element: 'fire',
    dateRange: { start: { month: 3, day: 21 }, end: { month: 4, day: 19 } }
  },
  { 
    id: 'taurus', 
    name: { 
      pl: 'Byk', 
      en: 'Taurus',
      de: 'Stier',
      nl: 'Stier',
      ru: 'Телец',
      uk: 'Телець',
      pt: 'Touro',
      it: 'Toro',
      es: 'Tauro',
      fr: 'Taureau',
      sv: 'Oxen',
      no: 'Tyren'
    }, 
    symbol: '♉', 
    element: 'earth',
    dateRange: { start: { month: 4, day: 20 }, end: { month: 5, day: 20 } }
  },
  { 
    id: 'gemini', 
    name: { 
      pl: 'Bliźnięta', 
      en: 'Gemini',
      de: 'Zwillinge',
      nl: 'Tweelingen',
      ru: 'Близнецы',
      uk: 'Близнюки',
      pt: 'Gêmeos',
      it: 'Gemelli',
      es: 'Géminis',
      fr: 'Gémeaux',
      sv: 'Tvillingarna',
      no: 'Tvillingene'
    }, 
    symbol: '♊', 
    element: 'air',
    dateRange: { start: { month: 5, day: 21 }, end: { month: 6, day: 20 } }
  },
  { 
    id: 'cancer', 
    name: { 
      pl: 'Rak', 
      en: 'Cancer',
      de: 'Krebs',
      nl: 'Kreeft',
      ru: 'Рак',
      uk: 'Рак',
      pt: 'Câncer',
      it: 'Cancro',
      es: 'Cáncer',
      fr: 'Cancer',
      sv: 'Kräftan',
      no: 'Krepsen'
    }, 
    symbol: '♋', 
    element: 'water',
    dateRange: { start: { month: 6, day: 21 }, end: { month: 7, day: 22 } }
  },
  { 
    id: 'leo', 
    name: { 
      pl: 'Lew', 
      en: 'Leo',
      de: 'Löwe',
      nl: 'Leeuw',
      ru: 'Лев',
      uk: 'Лев',
      pt: 'Leão',
      it: 'Leone',
      es: 'Leo',
      fr: 'Lion',
      sv: 'Lejonet',
      no: 'Løven'
    }, 
    symbol: '♌', 
    element: 'fire',
    dateRange: { start: { month: 7, day: 23 }, end: { month: 8, day: 22 } }
  },
  { 
    id: 'virgo', 
    name: { 
      pl: 'Panna', 
      en: 'Virgo',
      de: 'Jungfrau',
      nl: 'Maagd',
      ru: 'Дева',
      uk: 'Діва',
      pt: 'Virgem',
      it: 'Vergine',
      es: 'Virgo',
      fr: 'Vierge',
      sv: 'Jungfrun',
      no: 'Jomfruen'
    }, 
    symbol: '♍', 
    element: 'earth',
    dateRange: { start: { month: 8, day: 23 }, end: { month: 9, day: 22 } }
  },
  { 
    id: 'libra', 
    name: { 
      pl: 'Waga', 
      en: 'Libra',
      de: 'Waage',
      nl: 'Weegschaal',
      ru: 'Весы',
      uk: 'Терези',
      pt: 'Libra',
      it: 'Bilancia',
      es: 'Libra',
      fr: 'Balance',
      sv: 'Vågen',
      no: 'Vekten'
    }, 
    symbol: '♎', 
    element: 'air',
    dateRange: { start: { month: 9, day: 23 }, end: { month: 10, day: 22 } }
  },
  { 
    id: 'scorpio', 
    name: { 
      pl: 'Skorpion', 
      en: 'Scorpio',
      de: 'Skorpion',
      nl: 'Schorpioen',
      ru: 'Скорпион',
      uk: 'Скорпіон',
      pt: 'Escorpião',
      it: 'Scorpione',
      es: 'Escorpio',
      fr: 'Scorpion',
      sv: 'Skorpionen',
      no: 'Skorpionen'
    }, 
    symbol: '♏', 
    element: 'water',
    dateRange: { start: { month: 10, day: 23 }, end: { month: 11, day: 21 } }
  },
  { 
    id: 'sagittarius', 
    name: { 
      pl: 'Strzelec', 
      en: 'Sagittarius',
      de: 'Schütze',
      nl: 'Boogschutter',
      ru: 'Стрелец',
      uk: 'Стрілець',
      pt: 'Sagitário',
      it: 'Sagittario',
      es: 'Sagitario',
      fr: 'Sagittaire',
      sv: 'Skytten',
      no: 'Skytten'
    }, 
    symbol: '♐', 
    element: 'fire',
    dateRange: { start: { month: 11, day: 22 }, end: { month: 12, day: 21 } }
  },
  { 
    id: 'capricorn', 
    name: { 
      pl: 'Koziorożec', 
      en: 'Capricorn',
      de: 'Steinbock',
      nl: 'Steenbok',
      ru: 'Козерог',
      uk: 'Козеріг',
      pt: 'Capricórnio',
      it: 'Capricorno',
      es: 'Capricornio',
      fr: 'Capricorne',
      sv: 'Stenbocken',
      no: 'Steinbukken'
    }, 
    symbol: '♑', 
    element: 'earth',
    dateRange: { start: { month: 12, day: 22 }, end: { month: 1, day: 19 } }
  },
  { 
    id: 'aquarius', 
    name: { 
      pl: 'Wodnik', 
      en: 'Aquarius',
      de: 'Wassermann',
      nl: 'Waterman',
      ru: 'Водолей',
      uk: 'Водолій',
      pt: 'Aquário',
      it: 'Acquario',
      es: 'Acuario',
      fr: 'Verseau',
      sv: 'Vattumannen',
      no: 'Vannmannen'
    }, 
    symbol: '♒', 
    element: 'air',
    dateRange: { start: { month: 1, day: 20 }, end: { month: 2, day: 18 } }
  },
  { 
    id: 'pisces', 
    name: { 
      pl: 'Ryby', 
      en: 'Pisces',
      de: 'Fische',
      nl: 'Vissen',
      ru: 'Рыбы',
      uk: 'Риби',
      pt: 'Peixes',
      it: 'Pesci',
      es: 'Piscis',
      fr: 'Poissons',
      sv: 'Fiskarna',
      no: 'Fiskene'
    }, 
    symbol: '♓', 
    element: 'water',
    dateRange: { start: { month: 2, day: 19 }, end: { month: 3, day: 20 } }
  }
];

export function getZodiacSign(birthDate: string): ZodiacInfo | null {
  const date = new Date(birthDate);
  if (isNaN(date.getTime())) return null;
  
  const month = date.getMonth() + 1; // 1-12
  const day = date.getDate();
  
  return zodiacSigns.find(sign => {
    const { start, end } = sign.dateRange;
    
    // Handle signs that cross year boundary (Capricorn: Dec 22 - Jan 19)
    if (start.month > end.month) {
      return (month === start.month && day >= start.day) || 
             (month === end.month && day <= end.day);
    }
    
    // Normal case: sign within same year
    if (month === start.month) {
      return day >= start.day;
    }
    if (month === end.month) {
      return day <= end.day;
    }
    
    return month > start.month && month < end.month;
  }) || null;
}

export function getZodiacSignById(signId: ZodiacSign): ZodiacInfo | undefined {
  return zodiacSigns.find(sign => sign.id === signId);
}

export function getCompatibleSign(signId: ZodiacSign): ZodiacInfo {
  const compatibilityMap: Record<ZodiacSign, ZodiacSign> = {
    aries: 'sagittarius',
    taurus: 'virgo',
    gemini: 'aquarius',
    cancer: 'pisces',
    leo: 'sagittarius',
    virgo: 'taurus',
    libra: 'gemini',
    scorpio: 'cancer',
    sagittarius: 'aries',
    capricorn: 'virgo',
    aquarius: 'gemini',
    pisces: 'cancer'
  };
  
  return zodiacSigns.find(s => s.id === compatibilityMap[signId])!;
}
