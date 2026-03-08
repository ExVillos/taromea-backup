export type Language = 'pl' | 'en' | 'de' | 'uk' | 'es' | 'fr' | 'it' | 'pt' | 'nl' | 'sv' | 'no' | 'ru';

export interface GuideSpecialization {
  id: string;
  icon: string;
  labels: Record<Language, string>;
}

export const GUIDE_SPECIALIZATIONS: GuideSpecialization[] = [
  { 
    id: 'love', 
    icon: '❤️',
    labels: {
      pl: 'Miłość i relacje',
      en: 'Love & Relationships',
      de: 'Liebe & Beziehungen',
      uk: 'Кохання та стосунки',
      es: 'Amor y relaciones',
      fr: 'Amour et relations',
      it: 'Amore e relazioni',
      pt: 'Amor e relacionamentos',
      nl: 'Liefde & relaties',
      sv: 'Kärlek & relationer',
      no: 'Kjærlighet & forhold',
      ru: 'Любовь и отношения'
    }
  },
  { 
    id: 'career', 
    icon: '💼',
    labels: {
      pl: 'Kariera i praca',
      en: 'Career & Work',
      de: 'Karriere & Arbeit',
      uk: 'Кар\'єра та робота',
      es: 'Carrera y trabajo',
      fr: 'Carrière et travail',
      it: 'Carriera e lavoro',
      pt: 'Carreira e trabalho',
      nl: 'Carrière & werk',
      sv: 'Karriär & arbete',
      no: 'Karriere & arbeid',
      ru: 'Карьера и работа'
    }
  },
  { 
    id: 'spiritual', 
    icon: '🧘',
    labels: {
      pl: 'Rozwój duchowy',
      en: 'Spiritual Growth',
      de: 'Spirituelles Wachstum',
      uk: 'Духовний розвиток',
      es: 'Crecimiento espiritual',
      fr: 'Croissance spirituelle',
      it: 'Crescita spirituale',
      pt: 'Crescimento espiritual',
      nl: 'Spirituele groei',
      sv: 'Andlig tillväxt',
      no: 'Åndelig vekst',
      ru: 'Духовный рост'
    }
  },
  { 
    id: 'health', 
    icon: '💚',
    labels: {
      pl: 'Zdrowie i energia',
      en: 'Health & Energy',
      de: 'Gesundheit & Energie',
      uk: 'Здоров\'я та енергія',
      es: 'Salud y energía',
      fr: 'Santé et énergie',
      it: 'Salute ed energia',
      pt: 'Saúde e energia',
      nl: 'Gezondheid & energie',
      sv: 'Hälsa & energi',
      no: 'Helse & energi',
      ru: 'Здоровье и энергия'
    }
  },
  { 
    id: 'finances', 
    icon: '💰',
    labels: {
      pl: 'Finanse',
      en: 'Finances',
      de: 'Finanzen',
      uk: 'Фінанси',
      es: 'Finanzas',
      fr: 'Finances',
      it: 'Finanze',
      pt: 'Finanças',
      nl: 'Financiën',
      sv: 'Ekonomi',
      no: 'Økonomi',
      ru: 'Финансы'
    }
  },
  { 
    id: 'family', 
    icon: '👨‍👩‍👧',
    labels: {
      pl: 'Rodzina',
      en: 'Family',
      de: 'Familie',
      uk: 'Сім\'я',
      es: 'Familia',
      fr: 'Famille',
      it: 'Famiglia',
      pt: 'Família',
      nl: 'Familie',
      sv: 'Familj',
      no: 'Familie',
      ru: 'Семья'
    }
  },
  { 
    id: 'creativity', 
    icon: '🎨',
    labels: {
      pl: 'Kreatywność',
      en: 'Creativity',
      de: 'Kreativität',
      uk: 'Креативність',
      es: 'Creatividad',
      fr: 'Créativité',
      it: 'Creatività',
      pt: 'Criatividade',
      nl: 'Creativiteit',
      sv: 'Kreativitet',
      no: 'Kreativitet',
      ru: 'Креативность'
    }
  },
  { 
    id: 'decisions', 
    icon: '🎯',
    labels: {
      pl: 'Podejmowanie decyzji',
      en: 'Decision Making',
      de: 'Entscheidungsfindung',
      uk: 'Прийняття рішень',
      es: 'Toma de decisiones',
      fr: 'Prise de décision',
      it: 'Processo decisionale',
      pt: 'Tomada de decisões',
      nl: 'Besluitvorming',
      sv: 'Beslutsfattande',
      no: 'Beslutningstaking',
      ru: 'Принятие решений'
    }
  },
  { 
    id: 'mental-health', 
    icon: '🧠',
    labels: {
      pl: 'Zdrowie psychiczne',
      en: 'Mental Health',
      de: 'Psychische Gesundheit',
      uk: 'Психічне здоров\'я',
      es: 'Salud mental',
      fr: 'Santé mentale',
      it: 'Salute mentale',
      pt: 'Saúde mental',
      nl: 'Geestelijke gezondheid',
      sv: 'Psykisk hälsa',
      no: 'Psykisk helse',
      ru: 'Психическое здоровье'
    }
  },
  { 
    id: 'self-discovery', 
    icon: '🔍',
    labels: {
      pl: 'Samopoznanie',
      en: 'Self-Discovery',
      de: 'Selbstfindung',
      uk: 'Самопізнання',
      es: 'Autodescubrimiento',
      fr: 'Découverte de soi',
      it: 'Scoperta di sé',
      pt: 'Autoconhecimento',
      nl: 'Zelfontdekking',
      sv: 'Självupptäckt',
      no: 'Selvoppdagelse',
      ru: 'Самопознание'
    }
  },
  { 
    id: 'spiritual-growth', 
    icon: '🌱',
    labels: {
      pl: 'Wzrost duchowy',
      en: 'Spiritual Growth',
      de: 'Spirituelles Wachstum',
      uk: 'Духовне зростання',
      es: 'Crecimiento espiritual',
      fr: 'Croissance spirituelle',
      it: 'Crescita spirituale',
      pt: 'Crescimento espiritual',
      nl: 'Spirituele groei',
      sv: 'Andlig tillväxt',
      no: 'Åndelig vekst',
      ru: 'Духовный рост'
    }
  },
];

export interface GuideLanguage {
  id: string;
  flag: string;
  nativeLabel: string;
  labels: Record<Language, string>;
}

export const GUIDE_LANGUAGES: GuideLanguage[] = [
  { 
    id: 'pl', 
    flag: '🇵🇱', 
    nativeLabel: 'Polski',
    labels: {
      pl: 'Polski', en: 'Polish', de: 'Polnisch', uk: 'Польська',
      es: 'Polaco', fr: 'Polonais', it: 'Polacco', pt: 'Polonês',
      nl: 'Pools', sv: 'Polska', no: 'Polsk', ru: 'Польский'
    }
  },
  { 
    id: 'en', 
    flag: '🇬🇧', 
    nativeLabel: 'English',
    labels: {
      pl: 'Angielski', en: 'English', de: 'Englisch', uk: 'Англійська',
      es: 'Inglés', fr: 'Anglais', it: 'Inglese', pt: 'Inglês',
      nl: 'Engels', sv: 'Engelska', no: 'Engelsk', ru: 'Английский'
    }
  },
  { 
    id: 'de', 
    flag: '🇩🇪', 
    nativeLabel: 'Deutsch',
    labels: {
      pl: 'Niemiecki', en: 'German', de: 'Deutsch', uk: 'Німецька',
      es: 'Alemán', fr: 'Allemand', it: 'Tedesco', pt: 'Alemão',
      nl: 'Duits', sv: 'Tyska', no: 'Tysk', ru: 'Немецкий'
    }
  },
  { 
    id: 'uk', 
    flag: '🇺🇦', 
    nativeLabel: 'Українська',
    labels: {
      pl: 'Ukraiński', en: 'Ukrainian', de: 'Ukrainisch', uk: 'Українська',
      es: 'Ucraniano', fr: 'Ukrainien', it: 'Ucraino', pt: 'Ucraniano',
      nl: 'Oekraïens', sv: 'Ukrainska', no: 'Ukrainsk', ru: 'Украинский'
    }
  },
  { 
    id: 'es', 
    flag: '🇪🇸', 
    nativeLabel: 'Español',
    labels: {
      pl: 'Hiszpański', en: 'Spanish', de: 'Spanisch', uk: 'Іспанська',
      es: 'Español', fr: 'Espagnol', it: 'Spagnolo', pt: 'Espanhol',
      nl: 'Spaans', sv: 'Spanska', no: 'Spansk', ru: 'Испанский'
    }
  },
  { 
    id: 'fr', 
    flag: '🇫🇷', 
    nativeLabel: 'Français',
    labels: {
      pl: 'Francuski', en: 'French', de: 'Französisch', uk: 'Французька',
      es: 'Francés', fr: 'Français', it: 'Francese', pt: 'Francês',
      nl: 'Frans', sv: 'Franska', no: 'Fransk', ru: 'Французский'
    }
  },
  { 
    id: 'it', 
    flag: '🇮🇹', 
    nativeLabel: 'Italiano',
    labels: {
      pl: 'Włoski', en: 'Italian', de: 'Italienisch', uk: 'Італійська',
      es: 'Italiano', fr: 'Italien', it: 'Italiano', pt: 'Italiano',
      nl: 'Italiaans', sv: 'Italienska', no: 'Italiensk', ru: 'Итальянский'
    }
  },
  { 
    id: 'pt', 
    flag: '🇵🇹', 
    nativeLabel: 'Português',
    labels: {
      pl: 'Portugalski', en: 'Portuguese', de: 'Portugiesisch', uk: 'Португальська',
      es: 'Portugués', fr: 'Portugais', it: 'Portoghese', pt: 'Português',
      nl: 'Portugees', sv: 'Portugisiska', no: 'Portugisisk', ru: 'Португальский'
    }
  },
  { 
    id: 'nl', 
    flag: '🇳🇱', 
    nativeLabel: 'Nederlands',
    labels: {
      pl: 'Niderlandzki', en: 'Dutch', de: 'Niederländisch', uk: 'Нідерландська',
      es: 'Neerlandés', fr: 'Néerlandais', it: 'Olandese', pt: 'Holandês',
      nl: 'Nederlands', sv: 'Nederländska', no: 'Nederlandsk', ru: 'Нидерландский'
    }
  },
  { 
    id: 'sv', 
    flag: '🇸🇪', 
    nativeLabel: 'Svenska',
    labels: {
      pl: 'Szwedzki', en: 'Swedish', de: 'Schwedisch', uk: 'Шведська',
      es: 'Sueco', fr: 'Suédois', it: 'Svedese', pt: 'Sueco',
      nl: 'Zweeds', sv: 'Svenska', no: 'Svensk', ru: 'Шведский'
    }
  },
  { 
    id: 'no', 
    flag: '🇳🇴', 
    nativeLabel: 'Norsk',
    labels: {
      pl: 'Norweski', en: 'Norwegian', de: 'Norwegisch', uk: 'Норвезька',
      es: 'Noruego', fr: 'Norvégien', it: 'Norvegese', pt: 'Norueguês',
      nl: 'Noors', sv: 'Norska', no: 'Norsk', ru: 'Норвежский'
    }
  },
  { 
    id: 'ru', 
    flag: '🇷🇺', 
    nativeLabel: 'Русский',
    labels: {
      pl: 'Rosyjski', en: 'Russian', de: 'Russisch', uk: 'Російська',
      es: 'Ruso', fr: 'Russe', it: 'Russo', pt: 'Russo',
      nl: 'Russisch', sv: 'Ryska', no: 'Russisk', ru: 'Русский'
    }
  },
];

export const getSpecializationById = (id: string): GuideSpecialization | undefined => {
  return GUIDE_SPECIALIZATIONS.find(s => s.id === id);
};

export const getSpecializationLabel = (id: string, lang: Language = 'pl'): string => {
  const spec = getSpecializationById(id);
  if (!spec) return id;
  return spec.labels[lang] || spec.labels.en || spec.labels.pl;
};

export const getLanguageLabel = (id: string, displayLang: Language = 'en'): string => {
  const lang = GUIDE_LANGUAGES.find(l => l.id === id);
  if (!lang) return id;
  const label = lang.labels[displayLang] || lang.labels.en || lang.nativeLabel;
  return `${lang.flag} ${label}`;
};
