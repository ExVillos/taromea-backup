import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version',
};

type SupportedLanguage = 'pl' | 'en' | 'de' | 'nl' | 'ru' | 'uk' | 'pt' | 'it' | 'es' | 'fr' | 'sv' | 'no';
type ZodiacSign = 'aries' | 'taurus' | 'gemini' | 'cancer' | 'leo' | 'virgo' | 'libra' | 'scorpio' | 'sagittarius' | 'capricorn' | 'aquarius' | 'pisces';
type HoroscopeMode = 'daily' | 'tomorrow' | 'weekly' | 'monthly' | 'yearly';
type ThematicFocus = 'general' | 'love' | 'career' | 'emotions' | 'growth';

const zodiacDescriptions: Record<ZodiacSign, Record<SupportedLanguage, string>> = {
  aries: { pl: 'Baran - znak ognia, lider, odważny i pełen energii', en: 'Aries - fire sign, leader, brave and full of energy', de: 'Widder - Feuerzeichen, Anführer, mutig und voller Energie', nl: 'Ram - vuurteken, leider, moedig en vol energie', ru: 'Овен - знак огня, лидер, смелый и полный энергии', uk: 'Овен - знак вогню, лідер, сміливий і повний енергії', pt: 'Áries - signo de fogo, líder, corajoso e cheio de energia', it: 'Ariete - segno di fuoco, leader, coraggioso e pieno di energia', es: 'Aries - signo de fuego, líder, valiente y lleno de energía', fr: 'Bélier - signe de feu, leader, courageux et plein d\'énergie', sv: 'Väduren - eldtecken, ledare, modig och full av energi', no: 'Væren - ildtegn, leder, modig og full av energi' },
  taurus: { pl: 'Byk - znak ziemi, praktyczny, lojalny i wytrwały', en: 'Taurus - earth sign, practical, loyal and persistent', de: 'Stier - Erdzeichen, praktisch, loyal und beharrlich', nl: 'Stier - aardeteken, praktisch, loyaal en volhardend', ru: 'Телец - знак земли, практичный, верный и настойчивый', uk: 'Телець - знак землі, практичний, вірний і наполегливий', pt: 'Touro - signo de terra, prático, leal e persistente', it: 'Toro - segno di terra, pratico, leale e persistente', es: 'Tauro - signo de tierra, práctico, leal y persistente', fr: 'Taureau - signe de terre, pratique, loyal et persistant', sv: 'Oxen - jordtecken, praktisk, lojal och uthållig', no: 'Oksen - jordtegn, praktisk, lojal og utholdende' },
  gemini: { pl: 'Bliźnięta - znak powietrza, komunikatywny, ciekawy świata', en: 'Gemini - air sign, communicative, curious', de: 'Zwillinge - Luftzeichen, kommunikativ, neugierig', nl: 'Tweelingen - luchtteken, communicatief, nieuwsgierig', ru: 'Близнецы - знак воздуха, общительный, любознательный', uk: 'Близнюки - знак повітря, комунікабельний, допитливий', pt: 'Gêmeos - signo de ar, comunicativo, curioso', it: 'Gemelli - segno d\'aria, comunicativo, curioso', es: 'Géminis - signo de aire, comunicativo, curioso', fr: 'Gémeaux - signe d\'air, communicatif, curieux', sv: 'Tvillingarna - lufttecken, kommunikativ, nyfiken', no: 'Tvillingene - lufttegn, kommunikativ, nysgjerrig' },
  cancer: { pl: 'Rak - znak wody, opiekuńczy, intuicyjny i emocjonalny', en: 'Cancer - water sign, caring, intuitive and emotional', de: 'Krebs - Wasserzeichen, fürsorglich, intuitiv und emotional', nl: 'Kreeft - waterteken, zorgzaam, intuïtief en emotioneel', ru: 'Рак - знак воды, заботливый, интуитивный и эмоциональный', uk: 'Рак - знак води, турботливий, інтуїтивний та емоційний', pt: 'Câncer - signo de água, carinhoso, intuitivo e emocional', it: 'Cancro - segno d\'acqua, premuroso, intuitivo ed emotivo', es: 'Cáncer - signo de agua, cariñoso, intuitivo y emocional', fr: 'Cancer - signe d\'eau, attentionné, intuitif et émotionnel', sv: 'Kräftan - vattentecken, omtänksam, intuitiv och emotionell', no: 'Krepsen - vanntegn, omsorgsfull, intuitiv og emosjonell' },
  leo: { pl: 'Lew - znak ognia, charyzmatyczny, kreatywny i pewny siebie', en: 'Leo - fire sign, charismatic, creative and confident', de: 'Löwe - Feuerzeichen, charismatisch, kreativ und selbstbewusst', nl: 'Leeuw - vuurteken, charismatisch, creatief en zelfverzekerd', ru: 'Лев - знак огня, харизматичный, творческий и уверенный', uk: 'Лев - знак вогню, харизматичний, творчий і впевнений', pt: 'Leão - signo de fogo, carismático, criativo e confiante', it: 'Leone - segno di fuoco, carismatico, creativo e sicuro di sé', es: 'Leo - signo de fuego, carismático, creativo y seguro de sí', fr: 'Lion - signe de feu, charismatique, créatif et confiant', sv: 'Lejonet - eldtecken, karismatisk, kreativ och självsäker', no: 'Løven - ildtegn, karismatisk, kreativ og selvsikker' },
  virgo: { pl: 'Panna - znak ziemi, analityczny, pomocny i dokładny', en: 'Virgo - earth sign, analytical, helpful and precise', de: 'Jungfrau - Erdzeichen, analytisch, hilfsbereit und präzise', nl: 'Maagd - aardeteken, analytisch, behulpzaam en precies', ru: 'Дева - знак земли, аналитичный, полезный и точный', uk: 'Діва - знак землі, аналітичний, корисний і точний', pt: 'Virgem - signo de terra, analítico, prestativo e preciso', it: 'Vergine - segno di terra, analitico, disponibile e preciso', es: 'Virgo - signo de tierra, analítico, servicial y preciso', fr: 'Vierge - signe de terre, analytique, serviable et précis', sv: 'Jungfrun - jordtecken, analytisk, hjälpsam och noggrann', no: 'Jomfruen - jordtegn, analytisk, hjelpsom og presis' },
  libra: { pl: 'Waga - znak powietrza, dyplomatyczny, harmonijny i sprawiedliwy', en: 'Libra - air sign, diplomatic, harmonious and fair', de: 'Waage - Luftzeichen, diplomatisch, harmonisch und fair', nl: 'Weegschaal - luchtteken, diplomatiek, harmonieus en eerlijk', ru: 'Весы - знак воздуха, дипломатичный, гармоничный и справедливый', uk: 'Терези - знак повітря, дипломатичний, гармонійний і справедливий', pt: 'Libra - signo de ar, diplomático, harmonioso e justo', it: 'Bilancia - segno d\'aria, diplomatico, armonioso e giusto', es: 'Libra - signo de aire, diplomático, armonioso y justo', fr: 'Balance - signe d\'air, diplomatique, harmonieux et juste', sv: 'Vågen - lufttecken, diplomatisk, harmonisk och rättvis', no: 'Vekten - lufttegn, diplomatisk, harmonisk og rettferdig' },
  scorpio: { pl: 'Skorpion - znak wody, intensywny, tajemniczy i transformacyjny', en: 'Scorpio - water sign, intense, mysterious and transformative', de: 'Skorpion - Wasserzeichen, intensiv, geheimnisvoll und transformativ', nl: 'Schorpioen - waterteken, intens, mysterieus en transformerend', ru: 'Скорпион - знак воды, интенсивный, загадочный и трансформирующий', uk: 'Скорпіон - знак води, інтенсивний, загадковий і трансформаційний', pt: 'Escorpião - signo de água, intenso, misterioso e transformador', it: 'Scorpione - segno d\'acqua, intenso, misterioso e trasformativo', es: 'Escorpio - signo de agua, intenso, misterioso y transformador', fr: 'Scorpion - signe d\'eau, intense, mystérieux et transformateur', sv: 'Skorpionen - vattentecken, intensiv, mystisk och transformerande', no: 'Skorpionen - vanntegn, intens, mystisk og transformerende' },
  sagittarius: { pl: 'Strzelec - znak ognia, optymistyczny, filozoficzny i wolny', en: 'Sagittarius - fire sign, optimistic, philosophical and free', de: 'Schütze - Feuerzeichen, optimistisch, philosophisch und frei', nl: 'Boogschutter - vuurteken, optimistisch, filosofisch en vrij', ru: 'Стрелец - знак огня, оптимистичный, философский и свободный', uk: 'Стрілець - знак вогню, оптимістичний, філософський і вільний', pt: 'Sagitário - signo de fogo, otimista, filosófico e livre', it: 'Sagittario - segno di fuoco, ottimista, filosofico e libero', es: 'Sagitario - signo de fuego, optimista, filosófico y libre', fr: 'Sagittaire - signe de feu, optimiste, philosophique et libre', sv: 'Skytten - eldtecken, optimistisk, filosofisk och fri', no: 'Skytten - ildtegn, optimistisk, filosofisk og fri' },
  capricorn: { pl: 'Koziorożec - znak ziemi, ambitny, odpowiedzialny i cierpliwy', en: 'Capricorn - earth sign, ambitious, responsible and patient', de: 'Steinbock - Erdzeichen, ehrgeizig, verantwortungsbewusst und geduldig', nl: 'Steenbok - aardeteken, ambitieus, verantwoordelijk en geduldig', ru: 'Козерог - знак земли, амбициозный, ответственный и терпеливый', uk: 'Козеріг - знак землі, амбітний, відповідальний і терплячий', pt: 'Capricórnio - signo de terra, ambicioso, responsável e paciente', it: 'Capricorno - segno di terra, ambizioso, responsabile e paziente', es: 'Capricornio - signo de tierra, ambicioso, responsable y paciente', fr: 'Capricorne - signe de terre, ambitieux, responsable et patient', sv: 'Stenbocken - jordtecken, ambitiös, ansvarsfull och tålmodig', no: 'Steinbukken - jordtegn, ambisiøs, ansvarsfull og tålmodig' },
  aquarius: { pl: 'Wodnik - znak powietrza, innowacyjny, niezależny i humanitarny', en: 'Aquarius - air sign, innovative, independent and humanitarian', de: 'Wassermann - Luftzeichen, innovativ, unabhängig und humanitär', nl: 'Waterman - luchtteken, innovatief, onafhankelijk en humanitair', ru: 'Водолей - знак воздуха, инновационный, независимый и гуманный', uk: 'Водолій - знак повітря, інноваційний, незалежний і гуманний', pt: 'Aquário - signo de ar, inovador, independente e humanitário', it: 'Acquario - segno d\'aria, innovativo, indipendente e umanitario', es: 'Acuario - signo de aire, innovador, independiente y humanitario', fr: 'Verseau - signe d\'air, innovant, indépendant et humanitaire', sv: 'Vattumannen - lufttecken, innovativ, oberoende och humanitär', no: 'Vannmannen - lufttegn, innovativ, uavhengig og humanitær' },
  pisces: { pl: 'Ryby - znak wody, intuicyjny, empatyczny i duchowy', en: 'Pisces - water sign, intuitive, empathetic and spiritual', de: 'Fische - Wasserzeichen, intuitiv, empathisch und spirituell', nl: 'Vissen - waterteken, intuïtief, empathisch en spiritueel', ru: 'Рыбы - знак воды, интуитивный, эмпатичный и духовный', uk: 'Риби - знак води, інтуїтивний, емпатичний і духовний', pt: 'Peixes - signo de água, intuitivo, empático e espiritual', it: 'Pesci - segno d\'acqua, intuitivo, empatico e spirituale', es: 'Piscis - signo de agua, intuitivo, empático y espiritual', fr: 'Poissons - signe d\'eau, intuitif, empathique et spirituel', sv: 'Fiskarna - vattentecken, intuitiv, empatisk och andlig', no: 'Fiskene - vanntegn, intuitiv, empatisk og åndelig' }
};

const zodiacNames: Record<ZodiacSign, Record<SupportedLanguage, string>> = {
  aries: { pl: 'Baran', en: 'Aries', de: 'Widder', nl: 'Ram', ru: 'Овен', uk: 'Овен', pt: 'Áries', it: 'Ariete', es: 'Aries', fr: 'Bélier', sv: 'Väduren', no: 'Væren' },
  taurus: { pl: 'Byk', en: 'Taurus', de: 'Stier', nl: 'Stier', ru: 'Телец', uk: 'Телець', pt: 'Touro', it: 'Toro', es: 'Tauro', fr: 'Taureau', sv: 'Oxen', no: 'Oksen' },
  gemini: { pl: 'Bliźnięta', en: 'Gemini', de: 'Zwillinge', nl: 'Tweelingen', ru: 'Близнецы', uk: 'Близнюки', pt: 'Gêmeos', it: 'Gemelli', es: 'Géminis', fr: 'Gémeaux', sv: 'Tvillingarna', no: 'Tvillingene' },
  cancer: { pl: 'Rak', en: 'Cancer', de: 'Krebs', nl: 'Kreeft', ru: 'Рак', uk: 'Рак', pt: 'Câncer', it: 'Cancro', es: 'Cáncer', fr: 'Cancer', sv: 'Kräftan', no: 'Krepsen' },
  leo: { pl: 'Lew', en: 'Leo', de: 'Löwe', nl: 'Leeuw', ru: 'Лев', uk: 'Лев', pt: 'Leão', it: 'Leone', es: 'Leo', fr: 'Lion', sv: 'Lejonet', no: 'Løven' },
  virgo: { pl: 'Panna', en: 'Virgo', de: 'Jungfrau', nl: 'Maagd', ru: 'Дева', uk: 'Діва', pt: 'Virgem', it: 'Vergine', es: 'Virgo', fr: 'Vierge', sv: 'Jungfrun', no: 'Jomfruen' },
  libra: { pl: 'Waga', en: 'Libra', de: 'Waage', nl: 'Weegschaal', ru: 'Весы', uk: 'Терези', pt: 'Libra', it: 'Bilancia', es: 'Libra', fr: 'Balance', sv: 'Vågen', no: 'Vekten' },
  scorpio: { pl: 'Skorpion', en: 'Scorpio', de: 'Skorpion', nl: 'Schorpioen', ru: 'Скорпион', uk: 'Скорпіон', pt: 'Escorpião', it: 'Scorpione', es: 'Escorpio', fr: 'Scorpion', sv: 'Skorpionen', no: 'Skorpionen' },
  sagittarius: { pl: 'Strzelec', en: 'Sagittarius', de: 'Schütze', nl: 'Boogschutter', ru: 'Стрелец', uk: 'Стрілець', pt: 'Sagitário', it: 'Sagittario', es: 'Sagitario', fr: 'Sagittaire', sv: 'Skytten', no: 'Skytten' },
  capricorn: { pl: 'Koziorożec', en: 'Capricorn', de: 'Steinbock', nl: 'Steenbok', ru: 'Козерог', uk: 'Козеріг', pt: 'Capricórnio', it: 'Capricorno', es: 'Capricornio', fr: 'Capricorne', sv: 'Stenbocken', no: 'Steinbukken' },
  aquarius: { pl: 'Wodnik', en: 'Aquarius', de: 'Wassermann', nl: 'Waterman', ru: 'Водолей', uk: 'Водолій', pt: 'Aquário', it: 'Acquario', es: 'Acuario', fr: 'Verseau', sv: 'Vattumannen', no: 'Vannmannen' },
  pisces: { pl: 'Ryby', en: 'Pisces', de: 'Fische', nl: 'Vissen', ru: 'Рыбы', uk: 'Риби', pt: 'Peixes', it: 'Pesci', es: 'Piscis', fr: 'Poissons', sv: 'Fiskarna', no: 'Fiskene' }
};

const compatibilityMap: Record<ZodiacSign, ZodiacSign> = {
  aries: 'sagittarius', taurus: 'virgo', gemini: 'aquarius', cancer: 'pisces',
  leo: 'sagittarius', virgo: 'taurus', libra: 'gemini', scorpio: 'cancer',
  sagittarius: 'aries', capricorn: 'virgo', aquarius: 'gemini', pisces: 'cancer'
};

const languageNames: Record<SupportedLanguage, string> = {
  pl: 'Polish', en: 'English', de: 'German', nl: 'Dutch', ru: 'Russian', uk: 'Ukrainian',
  pt: 'Portuguese', it: 'Italian', es: 'Spanish', fr: 'French', sv: 'Swedish', no: 'Norwegian'
};

function getLocaleString(lang: SupportedLanguage): string {
  const map: Record<SupportedLanguage, string> = {
    pl: 'pl-PL', en: 'en-US', de: 'de-DE', nl: 'nl-NL', ru: 'ru-RU', uk: 'uk-UA',
    pt: 'pt-BR', it: 'it-IT', es: 'es-ES', fr: 'fr-FR', sv: 'sv-SE', no: 'nb-NO'
  };
  return map[lang] || 'en-US';
}

function getCacheDate(mode: HoroscopeMode): string {
  const now = new Date();
  if (mode === 'daily') {
    return now.toISOString().split('T')[0];
  }
  if (mode === 'tomorrow') {
    const tomorrow = new Date(now);
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  }
  if (mode === 'weekly') {
    const day = now.getDay();
    const diff = now.getDate() - day + (day === 0 ? -6 : 1);
    const monday = new Date(now);
    monday.setDate(diff);
    return monday.toISOString().split('T')[0];
  }
  if (mode === 'yearly') {
    return `${now.getFullYear()}-01-01`;
  }
  // monthly
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-01`;
}

function getThematicInstruction(focus: ThematicFocus, lang: SupportedLanguage): string {
  if (focus === 'general') return '';
  const instructions: Record<Exclude<ThematicFocus, 'general'>, string> = {
    love: `THEMATIC FOCUS: Love, relationships, partnership, emotions, intimacy, connection.
Focus all your guidance on romantic and interpersonal relationships.
Describe in detail: which aspects of relationships are currently active and energized, what questions are worth asking tarot cards about love, what to look for in card interpretations regarding relationships.
Consider BOTH people in relationships AND singles — provide relevant guidance for each.
Describe how current planetary energy affects emotional connections, attraction, communication with partners, and openness to new relationships.`,
    career: `THEMATIC FOCUS: Career, finances, work, business, professional growth, money matters.
Focus all your guidance on professional life and material success.
Describe in detail: which career decisions are currently supported by planetary energy, how this energy affects finances and material stability, what concrete steps are worth taking regarding career development.
Address both employed people and entrepreneurs — cover negotiations, leadership, creativity at work, and financial planning.`,
    emotions: `THEMATIC FOCUS: Emotional well-being, mental health, inner balance, self-care, psychological comfort.
Focus all your guidance on emotional state and mental wellness.
Describe in detail: which emotions dominate right now, how to understand and process them constructively, what self-care rituals are recommended for this period.
Address both inner emotional landscape and interpersonal emotional dynamics — cover stress management, emotional boundaries, and intuitive awareness.`,
    growth: `THEMATIC FOCUS: Personal development, spiritual growth, self-improvement, learning, transformation.
Focus all your guidance on growth and evolution.
Describe in detail: which life lessons are currently active and demanding attention, what habits are worth developing, how tarot cards can support personal development process.
Address both practical self-improvement and deeper spiritual growth — cover mindfulness, learning opportunities, breaking old patterns, and embracing transformation.`,
  };
  return `\n\n${instructions[focus]}`;
}

function buildPrompt(mode: HoroscopeMode, sign: ZodiacSign, lang: SupportedLanguage, thematicFocus: ThematicFocus): { system: string; user: string } {
  const zodiacDesc = zodiacDescriptions[sign][lang];
  const languageName = languageNames[lang];
  const dayOfWeek = new Date().toLocaleDateString(getLocaleString(lang), { weekday: 'long' });
  const thematicExtra = getThematicInstruction(thematicFocus, lang);

  const systemBase = `You are a practical astrologer creating personalized guidance for a tarot application.
Your style is warm, empathetic, and action-oriented. You describe energy and climate, NOT fate or predictions.
CRITICAL LANGUAGE RULES:
- NEVER use words like "will happen", "you will meet", "awaits you"
- USE words like "favors", "activates", "this is a good moment for", "energy supports"
- You describe WHERE to look and WITH WHAT ENERGY to work with tarot cards
- Horoscope = area + climate. Tarot = answers.
CRITICAL: Write your ENTIRE response in ${languageName}. Not a single word in any other language.${thematicExtra}`;

  if (mode === 'daily' || mode === 'tomorrow') {
    const timeContext = mode === 'tomorrow' ? 'tomorrow' : `today (${dayOfWeek})`;
    return {
      system: systemBase,
      user: `Create a structured daily horoscope for ${timeContext} for: ${zodiacDesc}.

Write EVERYTHING in ${languageName}.

Return a JSON object:
{
  "horoscope": "3-4 practical sentences (minimum 200 characters) about ${timeContext}'s energy. Describe in detail the energy of the day, dominant planetary influences, how they affect daily matters, communication, decisions, and emotional climate. Active voice.",
  "theme": "1-3 words - main theme of the day",
  "mood": "1 word - emotional tone",
  "watch": "2 sentences - what to be cautious about and WHY, with specific reasoning based on current energy",
  "action": "2 sentences - specific practical thing to do and WHY it matters today, with concrete justification",
  "focusArea": "1-3 words - area in focus (e.g. relationships, decisions, creativity)",
  "tarotSuggestion": "2-3 sentences. A specific question to ask tarot cards + context explaining WHY this particular question is important for this sign today, considering current planetary energy and thematic focus",
  "energyPoints": ["detailed description of what activates today (15-20 words)", "detailed description of where to be careful and why (15-20 words)", "detailed description of what's worth doing and how (15-20 words)"],
  "luckyNumber": 7,
  "luckyColor": "color name in ${languageName}"
}

Rules:
- Active voice, practical language, no fortune-telling
- energyPoints: exactly 3 items, 15-20 words each, descriptive and detailed
- horoscope MUST be at least 200 characters long
- tarotSuggestion must include a concrete question AND reasoning
- Everything in ${languageName}
Return ONLY the JSON object.`
    };
  }

  if (mode === 'weekly') {
    return {
      system: systemBase,
      user: `Create a structured weekly horoscope for this week for: ${zodiacDesc}.

Write EVERYTHING in ${languageName}.

Return a JSON object:
{
  "horoscope": "5-7 sentences (minimum 400 characters) about this week's energy flow. Describe day-by-day dominant energies — what activates at the beginning, how the rhythm shifts mid-week, and what energy closes the week. Describe how planetary influences shape each part of the week.",
  "weekTheme": "2-3 sentences - the guiding theme of this week with deeper context about what lessons or opportunities it brings",
  "keyAreas": ["detailed area 1 with context", "detailed area 2 with context", "detailed area 3 with context"],
  "bestActionDays": "2 sentences - which days this week favor action and decisions, WITH reasoning explaining why these days carry stronger energy for initiative",
  "reflectionDays": "2 sentences - which days favor reflection and rest, WITH reasoning explaining why slowing down on these days is beneficial",
  "readingGuidance": "2 sentences - how to approach tarot readings this week and what to pay special attention to in card interpretations"
}

Rules:
- NO specific dates or events. Only rhythm and energy flow.
- Use words like "favors", "activates", "supports"
- horoscope MUST be at least 400 characters long
- Everything in ${languageName}
Return ONLY the JSON object.`
    };
  }

  if (mode === 'yearly') {
    const year = new Date().getFullYear();
    return {
      system: systemBase,
      user: `Create a structured yearly horoscope for ${year} for: ${zodiacDesc}.

Write EVERYTHING in ${languageName}.

Return a JSON object:
{
  "horoscope": "8-10 sentences (minimum 600 characters) about the overall energy and learning arc of ${year}. Describe quarter by quarter what cycles dominate, where growth happens, how planetary transits shape the year. Cover personal development, relationships, career, and spiritual growth throughout the year.",
  "yearTheme": "2-3 sentences - the guiding theme of ${year} with deeper context about what this year teaches and how it transforms",
  "yearChallenges": "4-5 sentences - main challenges and areas requiring attention this year. Describe specific periods when challenges intensify, what patterns to watch for, and how to navigate difficult moments constructively",
  "yearOpportunities": "4-5 sentences - main opportunities and areas of growth this year. Describe when windows of opportunity open, what areas of life benefit most, and how to maximize positive energy throughout the year",
  "yearKeyMonths": "4-5 sentences - which months are most significant and why, covering at least 4-5 key months with specific energy descriptions (e.g. 'March activates career energy and favors bold decisions, July deepens relationships and invites emotional vulnerability')",
  "tarotQuestions": ["deep and specific question 1 to ask tarot about the year", "question 2 focusing on personal growth", "question 3 about relationships or career"],
  "readingGuidance": "2-3 sentences - how to approach tarot readings throughout ${year}, what patterns to track in readings, and how interpretations may shift across seasons"
}

Rules:
- Focus on cycles, long-term energy arcs, and deep patterns
- Use words like "teaches", "activates", "invites", "supports"
- horoscope MUST be at least 600 characters long
- Everything in ${languageName}
Return ONLY the JSON object.`
    };
  }

  // monthly
  return {
    system: systemBase,
    user: `Create a structured monthly horoscope for this month for: ${zodiacDesc}.

Write EVERYTHING in ${languageName}.

Return a JSON object:
{
  "horoscope": "6-8 sentences (minimum 500 characters) about this month's deeper energy and learning theme. Describe week by week how energy shifts — what the first week activates, how mid-month transitions, and what the final week brings to completion. Cover emotional, relational, and practical dimensions.",
  "monthTheme": "2-3 sentences - the main teaching/theme of this month with deeper context about how it manifests in daily life",
  "closingTheme": "2-3 sentences - what is completing/closing this month, what old patterns or cycles are ending, and how to release them gracefully",
  "openingTheme": "2-3 sentences - what is opening/beginning this month, what new possibilities emerge, and how to embrace them",
  "tarotQuestions": ["specific and deep question 1 to ask tarot about this month", "question 2 about personal challenges", "question 3 about opportunities"],
  "readingGuidance": "2 sentences - how cards speak differently this month and what symbolic patterns to watch for in readings"
}

Rules:
- Focus on cycles, completion, and opening. Deep context.
- Use words like "teaches", "activates", "invites"
- horoscope MUST be at least 500 characters long
- Everything in ${languageName}
Return ONLY the JSON object.`
  };
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { zodiacSign, language = 'pl', mode = 'daily', thematicFocus = 'general' } = await req.json();
    const lang = (zodiacDescriptions[zodiacSign as ZodiacSign]?.[language as SupportedLanguage] ? language : 'en') as SupportedLanguage;
    const validModes: HoroscopeMode[] = ['daily', 'tomorrow', 'weekly', 'monthly', 'yearly'];
    const horoscopeMode = (validModes.includes(mode) ? mode : 'daily') as HoroscopeMode;
    const validFocuses: ThematicFocus[] = ['general', 'love', 'career', 'emotions', 'growth'];
    const focus = (validFocuses.includes(thematicFocus) ? thematicFocus : 'general') as ThematicFocus;

    if (!zodiacSign || !zodiacDescriptions[zodiacSign as ZodiacSign]) {
      return new Response(
        JSON.stringify({ error: 'Invalid zodiac sign' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const sign = zodiacSign as ZodiacSign;
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const supabase = createClient(supabaseUrl, supabaseKey);

    const cacheDate = getCacheDate(horoscopeMode);
    const compatibleSign = compatibilityMap[sign];
    const compatibleName = zodiacNames[compatibleSign][lang];

    // Check cache
    const { data: cached } = await supabase
      .from('horoscope_cache')
      .select('*')
      .eq('zodiac_sign', sign)
      .eq('language', lang)
      .eq('cache_date', cacheDate)
      .eq('mode', horoscopeMode)
      .eq('thematic_focus', focus)
      .maybeSingle();

    if (cached) {
      const response: Record<string, unknown> = {
        horoscope: cached.horoscope_text,
        theme: cached.theme,
        mood: cached.mood,
        watch: cached.watch,
        action: cached.action,
        luckyNumber: cached.lucky_number,
        luckyColor: cached.lucky_color,
        compatibility: cached.compatibility,
        focusArea: cached.focus_area,
        tarotSuggestion: cached.tarot_suggestion,
        energyPoints: cached.energy_points,
        mode: horoscopeMode,
      };
      if (horoscopeMode === 'weekly') {
        response.weekTheme = cached.week_theme;
        response.keyAreas = cached.key_areas;
        response.bestActionDays = cached.best_action_days;
        response.reflectionDays = cached.reflection_days;
        response.readingGuidance = cached.reading_guidance;
      }
      if (horoscopeMode === 'monthly') {
        response.monthTheme = cached.month_theme;
        response.closingTheme = cached.closing_theme;
        response.openingTheme = cached.opening_theme;
        response.tarotQuestions = cached.tarot_questions;
        response.readingGuidance = cached.reading_guidance;
      }
      if (horoscopeMode === 'yearly') {
        response.yearTheme = cached.year_theme;
        response.yearChallenges = cached.year_challenges;
        response.yearOpportunities = cached.year_opportunities;
        response.yearKeyMonths = cached.year_key_months;
        response.tarotQuestions = cached.tarot_questions;
        response.readingGuidance = cached.reading_guidance;
      }
      return new Response(JSON.stringify(response), { headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
    }

    // Generate with streaming
    const OPENAI_API_KEY = Deno.env.get('OPENAI_API_KEY');
    if (!OPENAI_API_KEY) throw new Error('OPENAI_API_KEY is not configured');

    const { system, user } = buildPrompt(horoscopeMode, sign, lang, focus);

    const fallbackHoroscopes: Record<SupportedLanguage, string> = {
      pl: 'Dziś energia gwiazd sprzyja Twoim planom. Bądź otwarty na nowe możliwości.',
      en: 'Today the energy of the stars favors your plans. Be open to new possibilities.',
      de: 'Heute begünstigt die Energie der Sterne Ihre Pläne. Seien Sie offen für neue Möglichkeiten.',
      nl: 'Vandaag begunstigt de energie van de sterren je plannen. Sta open voor nieuwe mogelijkheden.',
      ru: 'Сегодня энергия звёзд благоприятствует вашим планам. Будьте открыты новым возможностям.',
      uk: 'Сьогодні енергія зірок сприяє вашим планам. Будьте відкриті новим можливостям.',
      pt: 'Hoje a energia das estrelas favorece seus planos. Esteja aberto a novas possibilidades.',
      it: 'Oggi l\'energia delle stelle favorisce i tuoi piani. Sii aperto a nuove possibilità.',
      es: 'Hoy la energía de las estrellas favorece tus planes. Sé abierto a nuevas posibilidades.',
      fr: 'Aujourd\'hui l\'énergie des étoiles favorise vos plans. Soyez ouvert aux nouvelles possibilités.',
      sv: 'Idag gynnar stjärnornas energi dina planer. Var öppen för nya möjligheter.',
      no: 'I dag favoriserer stjernenes energi planene dine. Vær åpen for nye muligheter.'
    };

    const buildFallbackResponse = () => ({
      horoscope: fallbackHoroscopes[lang],
      luckyNumber: Math.floor(Math.random() * 99) + 1,
      luckyColor: lang === 'pl' ? 'złoty' : 'gold',
      compatibility: compatibleName,
      theme: lang === 'pl' ? 'Równowaga' : 'Balance',
      watch: '',
      action: lang === 'pl' ? 'Poświęć chwilę na refleksję.' : 'Take a moment to reflect.',
      mood: '',
      mode: horoscopeMode,
    });

    const buildCacheRecord = (data: Record<string, unknown>) => {
      const rec: Record<string, unknown> = {
        zodiac_sign: sign, language: lang, cache_date: cacheDate,
        mode: horoscopeMode, thematic_focus: focus,
        horoscope_text: data.horoscope, theme: data.theme || '',
        mood: data.mood || '', watch: data.watch || '',
        action: data.action || '',
        lucky_number: data.luckyNumber || Math.floor(Math.random() * 99) + 1,
        lucky_color: data.luckyColor || '', compatibility: compatibleName,
        focus_area: data.focusArea || null,
        tarot_suggestion: data.tarotSuggestion || null,
        energy_points: data.energyPoints || null,
      };
      if (horoscopeMode === 'weekly') {
        rec.week_theme = data.weekTheme || null;
        rec.key_areas = data.keyAreas || null;
        rec.best_action_days = data.bestActionDays || null;
        rec.reflection_days = data.reflectionDays || null;
        rec.reading_guidance = data.readingGuidance || null;
      }
      if (horoscopeMode === 'monthly') {
        rec.month_theme = data.monthTheme || null;
        rec.closing_theme = data.closingTheme || null;
        rec.opening_theme = data.openingTheme || null;
        rec.tarot_questions = data.tarotQuestions ? JSON.stringify(data.tarotQuestions) : null;
        rec.reading_guidance = data.readingGuidance || null;
      }
      if (horoscopeMode === 'yearly') {
        rec.year_theme = data.yearTheme || null;
        rec.year_challenges = data.yearChallenges || null;
        rec.year_opportunities = data.yearOpportunities || null;
        rec.year_key_months = data.yearKeyMonths || null;
        rec.tarot_questions = data.tarotQuestions ? JSON.stringify(data.tarotQuestions) : null;
        rec.reading_guidance = data.readingGuidance || null;
      }
      return rec;
    };

    const buildApiResponse = (data: Record<string, unknown>) => {
      const resp: Record<string, unknown> = {
        horoscope: data.horoscope, theme: data.theme, mood: data.mood,
        watch: data.watch, action: data.action,
        luckyNumber: data.luckyNumber, luckyColor: data.luckyColor,
        compatibility: compatibleName, focusArea: data.focusArea,
        tarotSuggestion: data.tarotSuggestion, energyPoints: data.energyPoints,
        mode: horoscopeMode,
      };
      if (horoscopeMode === 'weekly') {
        resp.weekTheme = data.weekTheme; resp.keyAreas = data.keyAreas;
        resp.bestActionDays = data.bestActionDays; resp.reflectionDays = data.reflectionDays;
        resp.readingGuidance = data.readingGuidance;
      }
      if (horoscopeMode === 'monthly') {
        resp.monthTheme = data.monthTheme; resp.closingTheme = data.closingTheme;
        resp.openingTheme = data.openingTheme; resp.tarotQuestions = data.tarotQuestions;
        resp.readingGuidance = data.readingGuidance;
      }
      if (horoscopeMode === 'yearly') {
        resp.yearTheme = data.yearTheme; resp.yearChallenges = data.yearChallenges;
        resp.yearOpportunities = data.yearOpportunities; resp.yearKeyMonths = data.yearKeyMonths;
        resp.tarotQuestions = data.tarotQuestions; resp.readingGuidance = data.readingGuidance;
      }
      return resp;
    };

    // Try streaming from OpenAI
    try {
      const aiResponse = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${OPENAI_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'gpt-5-mini',
          messages: [
            { role: 'system', content: system },
            { role: 'user', content: user }
          ],
          temperature: 0.8,
          stream: true,
        }),
      });

      if (!aiResponse.ok) {
        const errorText = await aiResponse.text();
        console.error('OpenAI API error:', aiResponse.status, errorText);
        return new Response(JSON.stringify(buildFallbackResponse()), {
          headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        });
      }

      let accumulated = '';
      const encoder = new TextEncoder();
      const decoder = new TextDecoder();

      const readable = new ReadableStream({
        async start(controller) {
          const reader = aiResponse.body!.getReader();
          let textBuffer = '';

          try {
            while (true) {
              const { done, value } = await reader.read();
              if (done) break;
              textBuffer += decoder.decode(value, { stream: true });

              let newlineIdx: number;
              while ((newlineIdx = textBuffer.indexOf('\n')) !== -1) {
                let line = textBuffer.slice(0, newlineIdx);
                textBuffer = textBuffer.slice(newlineIdx + 1);
                if (line.endsWith('\r')) line = line.slice(0, -1);
                if (!line.startsWith('data: ')) continue;
                const payload = line.slice(6).trim();
                if (payload === '[DONE]') continue;

                try {
                  const parsed = JSON.parse(payload);
                  const content = parsed.choices?.[0]?.delta?.content;
                  if (content) {
                    accumulated += content;
                    controller.enqueue(encoder.encode(`data: ${JSON.stringify({ delta: content })}\n\n`));
                  }
                } catch { /* partial JSON, skip */ }
              }
            }

            // Parse accumulated JSON and cache
            let data: Record<string, unknown> | null = null;
            try {
              const jsonMatch = accumulated.match(/\{[\s\S]*\}/);
              if (jsonMatch) data = JSON.parse(jsonMatch[0]);
            } catch (e) {
              console.error('Failed to parse accumulated JSON:', e);
            }

            if (data && data.horoscope) {
              try {
                await supabase.from('horoscope_cache').insert(buildCacheRecord(data));
              } catch (e) {
                console.error('Cache insert error:', e);
              }
              controller.enqueue(encoder.encode(`data: ${JSON.stringify({ complete: buildApiResponse(data) })}\n\n`));
            } else {
              controller.enqueue(encoder.encode(`data: ${JSON.stringify({ complete: buildFallbackResponse() })}\n\n`));
            }

            controller.enqueue(encoder.encode('data: [DONE]\n\n'));
            controller.close();
          } catch (err) {
            console.error('Stream processing error:', err);
            try {
              controller.enqueue(encoder.encode(`data: ${JSON.stringify({ complete: buildFallbackResponse() })}\n\n`));
              controller.enqueue(encoder.encode('data: [DONE]\n\n'));
              controller.close();
            } catch { /* controller already closed */ }
          }
        }
      });

      return new Response(readable, {
        headers: { ...corsHeaders, 'Content-Type': 'text/event-stream' },
      });
    } catch (err) {
      console.error('Streaming failed, returning fallback:', err);
      return new Response(JSON.stringify(buildFallbackResponse()), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }
  } catch (error) {
    console.error('Error in generate-horoscope:', error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : 'Unknown error' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
