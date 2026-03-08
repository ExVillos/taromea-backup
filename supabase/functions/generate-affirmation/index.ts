import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

type SupportedLanguage = 'pl' | 'en' | 'de' | 'nl' | 'ru' | 'uk' | 'pt' | 'it' | 'es' | 'fr' | 'sv' | 'no';

const themes: Record<SupportedLanguage, string[]> = {
  pl: [
    'siła wewnętrzna', 'wdzięczność', 'spokój', 'odwaga', 'miłość własna',
    'kreatywność', 'intuicja', 'harmonia', 'obfitość', 'wolność',
    'mądrość', 'cierpliwość', 'radość', 'zaufanie', 'transformacja'
  ],
  en: [
    'inner strength', 'gratitude', 'peace', 'courage', 'self-love',
    'creativity', 'intuition', 'harmony', 'abundance', 'freedom',
    'wisdom', 'patience', 'joy', 'trust', 'transformation'
  ],
  de: [
    'innere Stärke', 'Dankbarkeit', 'Frieden', 'Mut', 'Selbstliebe',
    'Kreativität', 'Intuition', 'Harmonie', 'Fülle', 'Freiheit',
    'Weisheit', 'Geduld', 'Freude', 'Vertrauen', 'Transformation'
  ],
  nl: [
    'innerlijke kracht', 'dankbaarheid', 'vrede', 'moed', 'zelfliefde',
    'creativiteit', 'intuïtie', 'harmonie', 'overvloed', 'vrijheid',
    'wijsheid', 'geduld', 'vreugde', 'vertrouwen', 'transformatie'
  ],
  ru: [
    'внутренняя сила', 'благодарность', 'покой', 'смелость', 'любовь к себе',
    'творчество', 'интуиция', 'гармония', 'изобилие', 'свобода',
    'мудрость', 'терпение', 'радость', 'доверие', 'трансформация'
  ],
  uk: [
    'внутрішня сила', 'вдячність', 'спокій', 'сміливість', 'любов до себе',
    'творчість', 'інтуїція', 'гармонія', 'достаток', 'свобода',
    'мудрість', 'терпіння', 'радість', 'довіра', 'трансформація'
  ],
  pt: [
    'força interior', 'gratidão', 'paz', 'coragem', 'amor próprio',
    'criatividade', 'intuição', 'harmonia', 'abundância', 'liberdade',
    'sabedoria', 'paciência', 'alegria', 'confiança', 'transformação'
  ],
  it: [
    'forza interiore', 'gratitudine', 'pace', 'coraggio', 'amore per sé',
    'creatività', 'intuizione', 'armonia', 'abbondanza', 'libertà',
    'saggezza', 'pazienza', 'gioia', 'fiducia', 'trasformazione'
  ],
  es: [
    'fuerza interior', 'gratitud', 'paz', 'valentía', 'amor propio',
    'creatividad', 'intuición', 'armonía', 'abundancia', 'libertad',
    'sabiduría', 'paciencia', 'alegría', 'confianza', 'transformación'
  ],
  fr: [
    'force intérieure', 'gratitude', 'paix', 'courage', 'amour de soi',
    'créativité', 'intuition', 'harmonie', 'abondance', 'liberté',
    'sagesse', 'patience', 'joie', 'confiance', 'transformation'
  ],
  sv: [
    'inre styrka', 'tacksamhet', 'frid', 'mod', 'självkärlek',
    'kreativitet', 'intuition', 'harmoni', 'överflöd', 'frihet',
    'visdom', 'tålamod', 'glädje', 'tillit', 'transformation'
  ],
  no: [
    'indre styrke', 'takknemlighet', 'fred', 'mot', 'selvkjærlighet',
    'kreativitet', 'intuisjon', 'harmoni', 'overflod', 'frihet',
    'visdom', 'tålmodighet', 'glede', 'tillit', 'transformasjon'
  ]
};

// Theme index mapping - use same index across all languages to get consistent theme selection
const themeIndex = Math.floor(new Date().getDate() % 15); // 15 themes, rotates daily

const languageNames: Record<SupportedLanguage, string> = {
  pl: 'Polish',
  en: 'English',
  de: 'German',
  nl: 'Dutch',
  ru: 'Russian',
  uk: 'Ukrainian',
  pt: 'Portuguese',
  it: 'Italian',
  es: 'Spanish',
  fr: 'French',
  sv: 'Swedish',
  no: 'Norwegian'
};

const fallbackAffirmations: Record<SupportedLanguage, string> = {
  pl: 'Jestem pełen/pełna siły i determinacji. Każdy dzień przynosi nowe możliwości.',
  en: 'I am full of strength and determination. Every day brings new possibilities.',
  de: 'Ich bin voller Kraft und Entschlossenheit. Jeder Tag bringt neue Möglichkeiten.',
  nl: 'Ik ben vol kracht en vastberadenheid. Elke dag brengt nieuwe mogelijkheden.',
  ru: 'Я полон/полна силы и решимости. Каждый день приносит новые возможности.',
  uk: 'Я сповнений/сповнена сили та рішучості. Кожен день приносить нові можливості.',
  pt: 'Estou cheio/cheia de força e determinação. Cada dia traz novas possibilidades.',
  it: 'Sono pieno/piena di forza e determinazione. Ogni giorno porta nuove possibilità.',
  es: 'Estoy lleno/llena de fuerza y determinación. Cada día trae nuevas posibilidades.',
  fr: 'Je suis plein(e) de force et de détermination. Chaque jour apporte de nouvelles possibilités.',
  sv: 'Jag är full av styrka och beslutsamhet. Varje dag ger nya möjligheter.',
  no: 'Jeg er full av styrke og besluttsomhet. Hver dag bringer nye muligheter.'
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { language = 'pl' } = await req.json();
    const lang = (themes[language as SupportedLanguage] ? language : 'en') as SupportedLanguage;

    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const supabase = createClient(supabaseUrl, supabaseKey);

    // Check cache first
    const today = new Date().toISOString().split('T')[0];
    
    const { data: cached } = await supabase
      .from('daily_affirmation_cache')
      .select('*')
      .eq('language', lang)
      .eq('cache_date', today)
      .maybeSingle();

    if (cached) {
      return new Response(
        JSON.stringify({
          affirmation: cached.affirmation,
          theme: cached.theme
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Generate new affirmation using OpenAI
    const OPENAI_API_KEY = Deno.env.get('OPENAI_API_KEY');
    if (!OPENAI_API_KEY) {
      throw new Error('OPENAI_API_KEY is not configured');
    }

    // Select theme for today - use day of month for consistent theme per day
    const langThemes = themes[lang];
    const dayOfMonth = new Date().getDate();
    const themeIdx = dayOfMonth % langThemes.length;
    const selectedTheme = langThemes[themeIdx];
    const languageName = languageNames[lang];

    // Language-specific examples to force correct language output
    const exampleAffirmations: Record<SupportedLanguage, string> = {
      pl: 'Jestem pełen/pełna siły i odwagi. Każdy dzień przynosi mi nowe możliwości rozwoju.',
      en: 'I am full of strength and courage. Every day brings me new opportunities for growth.',
      de: 'Ich bin voller Kraft und Mut. Jeder Tag bringt mir neue Möglichkeiten zur Entwicklung.',
      nl: 'Ik ben vol kracht en moed. Elke dag brengt mij nieuwe kansen voor groei.',
      ru: 'Я полон/полна силы и смелости. Каждый день приносит мне новые возможности для роста.',
      uk: 'Я сповнений/сповнена сили та сміливості. Кожен день приносить мені нові можливості для зростання.',
      pt: 'Estou cheio/cheia de força e coragem. Cada dia me traz novas oportunidades de crescimento.',
      it: 'Sono pieno/piena di forza e coraggio. Ogni giorno mi porta nuove opportunità di crescita.',
      es: 'Estoy lleno/llena de fuerza y valentía. Cada día me trae nuevas oportunidades de crecimiento.',
      fr: 'Je suis plein(e) de force et de courage. Chaque jour m\'apporte de nouvelles opportunités de croissance.',
      sv: 'Jag är full av styrka och mod. Varje dag ger mig nya möjligheter att växa.',
      no: 'Jeg er full av styrke og mot. Hver dag gir meg nye muligheter for vekst.'
    };

    const systemPrompt = `You are a spiritual guide creating daily affirmations.
Your style is warm, supportive, and uplifting.
CRITICAL: You MUST write your response ENTIRELY in ${languageName}. Not a single word in English or any other language.
The affirmation text MUST be in ${languageName}.`;

    const userPrompt = `Create a unique, powerful affirmation for today about: "${selectedTheme}".

IMPORTANT LANGUAGE REQUIREMENT:
- Write the affirmation ONLY in ${languageName}
- Do NOT use English words
- Use first person (I am, I have, I attract... in ${languageName})

Example of correct response format in ${languageName}:
{
  "affirmation": "${exampleAffirmations[lang]}"
}

Requirements for the affirmation:
- First person perspective
- Positive and empowering
- 1-2 sentences
- Universal (for everyone)

Now create a NEW, DIFFERENT affirmation (not the example) in ${languageName} about "${selectedTheme}":`;

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${OPENAI_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'gpt-5-nano',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt }
        ],
        temperature: 0.9,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('AI API error:', response.status, errorText);
      
      if (response.status === 429 || response.status === 402) {
        // Fallback to static affirmation on rate limit or payment required
        console.log('AI unavailable, using fallback affirmation');
        const fallback = fallbackAffirmations[lang];
        await supabase.from('daily_affirmation_cache').insert({
          language: lang, cache_date: today, affirmation: fallback, theme: selectedTheme
        });
        return new Response(
          JSON.stringify({ affirmation: fallback, theme: selectedTheme }),
          { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
      
      throw new Error(`AI API error: ${response.status}`);
    }

    const aiResponse = await response.json();
    const content = aiResponse.choices?.[0]?.message?.content;

    if (!content) {
      throw new Error('No content in AI response');
    }

    // Parse JSON from response
    let affirmationData;
    try {
      const jsonMatch = content.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        affirmationData = JSON.parse(jsonMatch[0]);
      } else {
        throw new Error('No JSON found in response');
      }
    } catch {
      console.error('Failed to parse AI response:', content);
      // Fallback
      affirmationData = {
        affirmation: fallbackAffirmations[lang]
      };
    }

    // Save to cache
    await supabase.from('daily_affirmation_cache').insert({
      language: lang,
      cache_date: today,
      affirmation: affirmationData.affirmation,
      theme: selectedTheme
    });

    return new Response(
      JSON.stringify({
        affirmation: affirmationData.affirmation,
        theme: selectedTheme
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error('Error in generate-affirmation:', error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : 'Unknown error' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
