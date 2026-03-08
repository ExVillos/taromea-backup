import type { Language } from '@/contexts/LanguageContext';

export type MoonPhase = 
  | 'new_moon'
  | 'waxing_crescent'
  | 'first_quarter'
  | 'waxing_gibbous'
  | 'full_moon'
  | 'waning_gibbous'
  | 'last_quarter'
  | 'waning_crescent';

export interface MoonPhaseInfo {
  id: MoonPhase;
  name: Record<Language, string>;
  emoji: string;
  meaning: Record<Language, string>;
}

export const moonPhases: MoonPhaseInfo[] = [
  { 
    id: 'new_moon', 
    name: { 
      pl: 'Nów', 
      en: 'New Moon',
      de: 'Neumond',
      nl: 'Nieuwe Maan',
      ru: 'Новолуние',
      uk: 'Молодик',
      pt: 'Lua Nova',
      it: 'Luna Nuova',
      es: 'Luna Nueva',
      fr: 'Nouvelle Lune',
      sv: 'Nymåne',
      no: 'Nymåne'
    }, 
    emoji: '🌑',
    meaning: { 
      pl: 'Czas nowych początków. Idealny moment na wyznaczanie intencji i planowanie przyszłości.',
      en: 'Time for new beginnings. Perfect moment for setting intentions and planning ahead.',
      de: 'Zeit für Neuanfänge. Perfekter Moment, um Absichten zu setzen und vorauszuplanen.',
      nl: 'Tijd voor nieuwe beginnen. Perfect moment om intenties te stellen en vooruit te plannen.',
      ru: 'Время новых начинаний. Идеальный момент для постановки намерений и планирования будущего.',
      uk: 'Час нових починань. Ідеальний момент для встановлення намірів та планування майбутнього.',
      pt: 'Tempo para novos começos. Momento perfeito para definir intenções e planejar o futuro.',
      it: 'Tempo di nuovi inizi. Momento perfetto per stabilire intenzioni e pianificare il futuro.',
      es: 'Tiempo de nuevos comienzos. Momento perfecto para establecer intenciones y planificar el futuro.',
      fr: 'Temps des nouveaux départs. Moment parfait pour définir ses intentions et planifier l\'avenir.',
      sv: 'Tid för nya början. Perfekt ögonblick att sätta intentioner och planera framåt.',
      no: 'Tid for nye begynnelser. Perfekt øyeblikk for å sette intensjoner og planlegge fremover.'
    }
  },
  { 
    id: 'waxing_crescent', 
    name: { 
      pl: 'Przybywający sierp', 
      en: 'Waxing Crescent',
      de: 'Zunehmende Sichel',
      nl: 'Wassende Sikkel',
      ru: 'Растущий серп',
      uk: 'Молодий місяць',
      pt: 'Lua Crescente',
      it: 'Luna Crescente',
      es: 'Luna Creciente',
      fr: 'Premier Croissant',
      sv: 'Tilltagande Skära',
      no: 'Voksende Halvmåne'
    }, 
    emoji: '🌒',
    meaning: { 
      pl: 'Energia wzrostu. Czas na podejmowanie pierwszych kroków ku celom i budowanie fundamentów.',
      en: 'Growing energy. Time to take first steps towards your goals and build foundations.',
      de: 'Wachsende Energie. Zeit, erste Schritte auf Ihre Ziele zu machen und Fundamente zu bauen.',
      nl: 'Groeiende energie. Tijd om eerste stappen naar je doelen te zetten en fundamenten te bouwen.',
      ru: 'Растущая энергия. Время делать первые шаги к целям и закладывать основы.',
      uk: 'Зростаюча енергія. Час робити перші кроки до цілей і будувати фундаменти.',
      pt: 'Energia crescente. Hora de dar os primeiros passos em direção aos seus objetivos e construir bases.',
      it: 'Energia in crescita. Tempo di fare i primi passi verso i tuoi obiettivi e costruire le basi.',
      es: 'Energía creciente. Momento de dar los primeros pasos hacia tus metas y construir cimientos.',
      fr: 'Énergie croissante. Temps de faire les premiers pas vers vos objectifs et construire des fondations.',
      sv: 'Växande energi. Dags att ta första stegen mot dina mål och bygga grunder.',
      no: 'Voksende energi. På tide å ta de første skrittene mot målene dine og bygge grunnlag.'
    }
  },
  { 
    id: 'first_quarter', 
    name: { 
      pl: 'Pierwsza kwadra', 
      en: 'First Quarter',
      de: 'Erstes Viertel',
      nl: 'Eerste Kwartier',
      ru: 'Первая четверть',
      uk: 'Перша чверть',
      pt: 'Quarto Crescente',
      it: 'Primo Quarto',
      es: 'Cuarto Creciente',
      fr: 'Premier Quartier',
      sv: 'Första Kvarteret',
      no: 'Første Kvarter'
    }, 
    emoji: '🌓',
    meaning: { 
      pl: 'Czas decyzji i działania. Podejmuj wyzwania i przełamuj przeszkody na swojej drodze.',
      en: 'Time for decisions and action. Take on challenges and overcome obstacles on your path.',
      de: 'Zeit für Entscheidungen und Handeln. Stellen Sie sich Herausforderungen und überwinden Sie Hindernisse.',
      nl: 'Tijd voor beslissingen en actie. Neem uitdagingen aan en overwin obstakels op je pad.',
      ru: 'Время решений и действий. Принимай вызовы и преодолевай препятствия на своём пути.',
      uk: 'Час рішень і дій. Приймай виклики і долай перешкоди на своєму шляху.',
      pt: 'Hora de decisões e ação. Enfrente desafios e supere obstáculos em seu caminho.',
      it: 'Tempo di decisioni e azione. Affronta le sfide e supera gli ostacoli sul tuo cammino.',
      es: 'Tiempo de decisiones y acción. Acepta desafíos y supera obstáculos en tu camino.',
      fr: 'Temps des décisions et de l\'action. Relevez les défis et surmontez les obstacles sur votre chemin.',
      sv: 'Tid för beslut och handling. Ta dig an utmaningar och övervinn hinder på din väg.',
      no: 'Tid for beslutninger og handling. Ta på deg utfordringer og overvinn hindringer på din vei.'
    }
  },
  { 
    id: 'waxing_gibbous', 
    name: { 
      pl: 'Przybywający garb', 
      en: 'Waxing Gibbous',
      de: 'Zunehmender Mond',
      nl: 'Wassende Maan',
      ru: 'Прибывающая луна',
      uk: 'Зростаючий місяць',
      pt: 'Lua Gibosa Crescente',
      it: 'Gibbosa Crescente',
      es: 'Gibosa Creciente',
      fr: 'Gibbeuse Croissante',
      sv: 'Tilltagande Halvmåne',
      no: 'Voksende Halvmåne'
    }, 
    emoji: '🌔',
    meaning: { 
      pl: 'Doskonalenie i cierpliwość. Dopracowuj szczegóły przed nadchodzącą pełnią.',
      en: 'Refinement and patience. Perfect the details before the coming fullness.',
      de: 'Verfeinerung und Geduld. Perfektionieren Sie die Details vor der kommenden Fülle.',
      nl: 'Verfijning en geduld. Perfectioneer de details voor de komende volheid.',
      ru: 'Совершенствование и терпение. Доработай детали перед приближающимся полнолунием.',
      uk: 'Вдосконалення і терпіння. Допрацюй деталі перед майбутнім повнолунням.',
      pt: 'Refinamento e paciência. Aperfeiçoe os detalhes antes da plenitude que se aproxima.',
      it: 'Raffinamento e pazienza. Perfeziona i dettagli prima della pienezza imminente.',
      es: 'Refinamiento y paciencia. Perfecciona los detalles antes de la plenitud que se acerca.',
      fr: 'Raffinement et patience. Perfectionnez les détails avant la plénitude à venir.',
      sv: 'Förfining och tålamod. Fullända detaljerna inför den kommande fullheten.',
      no: 'Forfining og tålmodighet. Perfeksjonér detaljene før den kommende fullheten.'
    }
  },
  { 
    id: 'full_moon', 
    name: { 
      pl: 'Pełnia', 
      en: 'Full Moon',
      de: 'Vollmond',
      nl: 'Volle Maan',
      ru: 'Полнолуние',
      uk: 'Повня',
      pt: 'Lua Cheia',
      it: 'Luna Piena',
      es: 'Luna Llena',
      fr: 'Pleine Lune',
      sv: 'Fullmåne',
      no: 'Fullmåne'
    }, 
    emoji: '🌕',
    meaning: { 
      pl: 'Szczyt energii i manifestacji. Czas wdzięczności, celebracji i uwalniania tego, co Ci nie służy.',
      en: 'Peak energy and manifestation. Time for gratitude, celebration, and releasing what no longer serves you.',
      de: 'Höchste Energie und Manifestation. Zeit für Dankbarkeit, Feier und das Loslassen dessen, was Ihnen nicht mehr dient.',
      nl: 'Piek energie en manifestatie. Tijd voor dankbaarheid, viering en het loslaten van wat je niet langer dient.',
      ru: 'Пик энергии и проявления. Время благодарности, празднования и освобождения от того, что тебе больше не служит.',
      uk: 'Пік енергії та проявлення. Час вдячності, святкування і звільнення від того, що тобі більше не служить.',
      pt: 'Pico de energia e manifestação. Tempo de gratidão, celebração e liberação do que não te serve mais.',
      it: 'Picco di energia e manifestazione. Tempo di gratitudine, celebrazione e rilascio di ciò che non ti serve più.',
      es: 'Pico de energía y manifestación. Tiempo de gratitud, celebración y liberación de lo que ya no te sirve.',
      fr: 'Pic d\'énergie et de manifestation. Temps de gratitude, de célébration et de libération de ce qui ne vous sert plus.',
      sv: 'Toppenergi och manifestation. Tid för tacksamhet, firande och att släppa det som inte längre tjänar dig.',
      no: 'Toppenergi og manifestasjon. Tid for takknemlighet, feiring og å slippe det som ikke lenger tjener deg.'
    }
  },
  { 
    id: 'waning_gibbous', 
    name: { 
      pl: 'Ubywający garb', 
      en: 'Waning Gibbous',
      de: 'Abnehmender Mond',
      nl: 'Afnemende Maan',
      ru: 'Убывающая луна',
      uk: 'Спадаючий місяць',
      pt: 'Lua Gibosa Minguante',
      it: 'Gibbosa Calante',
      es: 'Gibosa Menguante',
      fr: 'Gibbeuse Décroissante',
      sv: 'Avtagande Halvmåne',
      no: 'Avtagende Halvmåne'
    }, 
    emoji: '🌖',
    meaning: { 
      pl: 'Czas dzielenia się i refleksji. Przekaż wiedzę innym i zastanów się nad lekcjami.',
      en: 'Time for sharing and reflection. Share knowledge with others and contemplate lessons learned.',
      de: 'Zeit zum Teilen und Reflektieren. Teilen Sie Wissen mit anderen und denken Sie über gelernte Lektionen nach.',
      nl: 'Tijd voor delen en reflectie. Deel kennis met anderen en overdenk geleerde lessen.',
      ru: 'Время делиться и размышлять. Поделись знаниями с другими и осмысли полученные уроки.',
      uk: 'Час ділитися і роздумувати. Поділись знаннями з іншими і осмисли отримані уроки.',
      pt: 'Tempo de compartilhar e refletir. Compartilhe conhecimento com outros e contemple as lições aprendidas.',
      it: 'Tempo di condivisione e riflessione. Condividi la conoscenza con gli altri e contempla le lezioni apprese.',
      es: 'Tiempo de compartir y reflexionar. Comparte conocimientos con otros y contempla las lecciones aprendidas.',
      fr: 'Temps de partage et de réflexion. Partagez vos connaissances avec les autres et méditez sur les leçons apprises.',
      sv: 'Tid för delande och reflektion. Dela kunskap med andra och begrunda lärdomar.',
      no: 'Tid for deling og refleksjon. Del kunnskap med andre og gruble over lærdom.'
    }
  },
  { 
    id: 'last_quarter', 
    name: { 
      pl: 'Ostatnia kwadra', 
      en: 'Last Quarter',
      de: 'Letztes Viertel',
      nl: 'Laatste Kwartier',
      ru: 'Последняя четверть',
      uk: 'Остання чверть',
      pt: 'Quarto Minguante',
      it: 'Ultimo Quarto',
      es: 'Cuarto Menguante',
      fr: 'Dernier Quartier',
      sv: 'Sista Kvarteret',
      no: 'Siste Kvarter'
    }, 
    emoji: '🌗',
    meaning: { 
      pl: 'Czas odpuszczania i przebaczenia. Uwolnij stare nawyki i przygotuj się na nowy cykl.',
      en: 'Time for letting go and forgiveness. Release old habits and prepare for a new cycle.',
      de: 'Zeit des Loslassens und der Vergebung. Lassen Sie alte Gewohnheiten los und bereiten Sie sich auf einen neuen Zyklus vor.',
      nl: 'Tijd voor loslaten en vergeving. Laat oude gewoontes los en bereid je voor op een nieuwe cyclus.',
      ru: 'Время отпускания и прощения. Освободись от старых привычек и подготовься к новому циклу.',
      uk: 'Час відпускання і прощення. Звільнись від старих звичок і підготуйся до нового циклу.',
      pt: 'Tempo de deixar ir e perdoar. Liberte velhos hábitos e prepare-se para um novo ciclo.',
      it: 'Tempo di lasciar andare e perdonare. Rilascia le vecchie abitudini e preparati per un nuovo ciclo.',
      es: 'Tiempo de soltar y perdonar. Libera viejos hábitos y prepárate para un nuevo ciclo.',
      fr: 'Temps de lâcher prise et de pardon. Libérez les vieilles habitudes et préparez-vous pour un nouveau cycle.',
      sv: 'Tid att släppa taget och förlåta. Släpp gamla vanor och förbered dig för en ny cykel.',
      no: 'Tid for å slippe taket og tilgi. Slipp gamle vaner og forbered deg på en ny syklus.'
    }
  },
  { 
    id: 'waning_crescent', 
    name: { 
      pl: 'Ubywający sierp', 
      en: 'Waning Crescent',
      de: 'Abnehmende Sichel',
      nl: 'Afnemende Sikkel',
      ru: 'Убывающий серп',
      uk: 'Старий місяць',
      pt: 'Lua Minguante',
      it: 'Luna Calante',
      es: 'Luna Menguante',
      fr: 'Dernier Croissant',
      sv: 'Avtagande Skära',
      no: 'Avtagende Halvmåne'
    }, 
    emoji: '🌘',
    meaning: { 
      pl: 'Odpoczynek i regeneracja. Skup się na wewnętrznej pracy i przygotuj na nowy początek.',
      en: 'Rest and regeneration. Focus on inner work and prepare for a new beginning.',
      de: 'Ruhe und Regeneration. Konzentrieren Sie sich auf die innere Arbeit und bereiten Sie sich auf einen neuen Anfang vor.',
      nl: 'Rust en regeneratie. Focus op innerlijk werk en bereid je voor op een nieuw begin.',
      ru: 'Отдых и восстановление. Сосредоточься на внутренней работе и подготовься к новому началу.',
      uk: 'Відпочинок і відновлення. Зосередься на внутрішній роботі і підготуйся до нового початку.',
      pt: 'Descanso e regeneração. Concentre-se no trabalho interior e prepare-se para um novo começo.',
      it: 'Riposo e rigenerazione. Concentrati sul lavoro interiore e preparati per un nuovo inizio.',
      es: 'Descanso y regeneración. Concéntrate en el trabajo interior y prepárate para un nuevo comienzo.',
      fr: 'Repos et régénération. Concentrez-vous sur le travail intérieur et préparez-vous pour un nouveau départ.',
      sv: 'Vila och återhämtning. Fokusera på inre arbete och förbered dig för en ny början.',
      no: 'Hvile og regenerering. Fokuser på indre arbeid og forbered deg på en ny begynnelse.'
    }
  }
];

/**
 * Calculate the current moon phase based on astronomical data.
 * Uses the known full moon date as reference point.
 */
export function getCurrentMoonPhase(): MoonPhaseInfo {
  const now = new Date();
  
  // Known new moon: January 6, 2000 at 18:14 UTC
  const knownNewMoon = new Date('2000-01-06T18:14:00Z');
  
  // Synodic month (lunar cycle) in days
  const lunarCycle = 29.53058867;
  
  // Calculate days since the known new moon
  const daysSinceKnown = (now.getTime() - knownNewMoon.getTime()) / (1000 * 60 * 60 * 24);
  
  // Get current position in the lunar cycle (0 to lunarCycle)
  const currentPhaseDay = ((daysSinceKnown % lunarCycle) + lunarCycle) % lunarCycle;
  
  // Map to 8 phases (each phase is ~3.69 days)
  // Offset by half a bin (lunarCycle/16) to center each phase around its astronomical midpoint
  const adjustedDay = (currentPhaseDay + lunarCycle / 16) % lunarCycle;
  const phaseIndex = Math.floor((adjustedDay / lunarCycle) * 8) % 8;
  
  const phaseOrder: MoonPhase[] = [
    'new_moon',
    'waxing_crescent',
    'first_quarter',
    'waxing_gibbous',
    'full_moon',
    'waning_gibbous',
    'last_quarter',
    'waning_crescent'
  ];
  
  return moonPhases.find(p => p.id === phaseOrder[phaseIndex])!;
}

/**
 * Get moon phase info by ID
 */
export function getMoonPhaseById(phaseId: MoonPhase): MoonPhaseInfo | undefined {
  return moonPhases.find(p => p.id === phaseId);
}

/**
 * Get moon phase for any given date
 */
export function getMoonPhaseForDate(date: Date): MoonPhaseInfo {
  const knownNewMoon = new Date('2000-01-06T18:14:00Z');
  const lunarCycle = 29.53058867;
  const daysSinceKnown = (date.getTime() - knownNewMoon.getTime()) / (1000 * 60 * 60 * 24);
  const currentPhaseDay = ((daysSinceKnown % lunarCycle) + lunarCycle) % lunarCycle;
  const adjustedDay = (currentPhaseDay + lunarCycle / 16) % lunarCycle;
  const phaseIndex = Math.floor((adjustedDay / lunarCycle) * 8) % 8;

  const phaseOrder: MoonPhase[] = [
    'new_moon', 'waxing_crescent', 'first_quarter', 'waxing_gibbous',
    'full_moon', 'waning_gibbous', 'last_quarter', 'waning_crescent'
  ];

  return moonPhases.find(p => p.id === phaseOrder[phaseIndex])!;
}

/**
 * Get the illumination percentage (approximate)
 */
/**
 * Get current position in the synodic cycle (0 to ~29.53 days)
 */
export function getMoonPhaseDay(): number {
  const now = new Date();
  const knownNewMoon = new Date('2000-01-06T18:14:00Z');
  const lunarCycle = 29.53058867;
  const daysSinceKnown = (now.getTime() - knownNewMoon.getTime()) / (1000 * 60 * 60 * 24);
  return ((daysSinceKnown % lunarCycle) + lunarCycle) % lunarCycle;
}

/**
 * Get the illumination percentage (approximate)
 */
export function getMoonIllumination(): number {
  const now = new Date();
  const knownNewMoon = new Date('2000-01-06T18:14:00Z');
  const lunarCycle = 29.53058867;
  
  const daysSinceKnown = (now.getTime() - knownNewMoon.getTime()) / (1000 * 60 * 60 * 24);
  const currentPhaseDay = ((daysSinceKnown % lunarCycle) + lunarCycle) % lunarCycle;
  
  // Illumination follows a cosine curve
  // New moon (day 0) = 0%, Full moon (day ~14.77) = 100%
  const illumination = (1 - Math.cos((currentPhaseDay / lunarCycle) * 2 * Math.PI)) / 2;
  
  return Math.round(illumination * 100);
}
