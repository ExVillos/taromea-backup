import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version',
};

const ZODIAC_ELEMENTS: Record<string, string> = {
  aries: 'fire', taurus: 'earth', gemini: 'air', cancer: 'water',
  leo: 'fire', virgo: 'earth', libra: 'air', scorpio: 'water',
  sagittarius: 'fire', capricorn: 'earth', aquarius: 'air', pisces: 'water',
};

const ZODIAC_MODALITIES: Record<string, string> = {
  aries: 'cardinal', taurus: 'fixed', gemini: 'mutable', cancer: 'cardinal',
  leo: 'fixed', virgo: 'mutable', libra: 'cardinal', scorpio: 'fixed',
  sagittarius: 'mutable', capricorn: 'cardinal', aquarius: 'fixed', pisces: 'mutable',
};

const ZODIAC_RULERS: Record<string, string> = {
  aries: 'Mars', taurus: 'Venus', gemini: 'Mercury', cancer: 'Moon',
  leo: 'Sun', virgo: 'Mercury', libra: 'Venus', scorpio: 'Pluto/Mars',
  sagittarius: 'Jupiter', capricorn: 'Saturn', aquarius: 'Uranus/Saturn', pisces: 'Neptune/Jupiter',
};

const LANGUAGE_INSTRUCTIONS: Record<string, string> = {
  pl: 'Odpowiedz w języku polskim. Użyj poetyckiego, astrologicznego tonu.',
  en: 'Respond in English. Use a poetic, astrological tone.',
  de: 'Antworte auf Deutsch. Verwende einen poetischen, astrologischen Ton.',
  nl: 'Antwoord in het Nederlands. Gebruik een poëtische, astrologische toon.',
  ru: 'Ответь на русском языке. Используй поэтический, астрологический тон.',
  uk: 'Відповідай українською мовою. Використовуй поетичний, астрологічний тон.',
  pt: 'Responda em português. Use um tom poético e astrológico.',
  it: 'Rispondi in italiano. Usa un tono poetico e astrologico.',
  es: 'Responde en español. Usa un tono poético y astrológico.',
  fr: 'Réponds en français. Utilise un ton poétique et astrologique.',
  sv: 'Svara på svenska. Använd en poetisk, astrologisk ton.',
  no: 'Svar på norsk. Bruk en poetisk, astrologisk tone.',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const authHeader = req.headers.get('Authorization');
    if (!authHeader) {
      return new Response(JSON.stringify({ error: 'Unauthorized' }), {
        status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_ANON_KEY') ?? '',
      { global: { headers: { Authorization: authHeader } } }
    );

    const { data: { user }, error: userError } = await supabase.auth.getUser();
    if (userError || !user) {
      return new Response(JSON.stringify({ error: 'Unauthorized' }), {
        status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const body = await req.json();
    const { sign1, sign2, language = 'en' } = body;

    if (!sign1 || !sign2) {
      return new Response(JSON.stringify({ error: 'Two zodiac signs required' }), {
        status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const s1 = sign1.toLowerCase();
    const s2 = sign2.toLowerCase();

    if (!ZODIAC_ELEMENTS[s1] || !ZODIAC_ELEMENTS[s2]) {
      return new Response(JSON.stringify({ error: 'Invalid zodiac sign' }), {
        status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // Check energy
    const { data: energyCost } = await supabase
      .from('energy_costs')
      .select('cost')
      .eq('feature_key', 'love_match')
      .eq('is_active', true)
      .single();

    if (energyCost) {
      const { data: sub } = await supabase
        .from('user_subscriptions')
        .select('plan_type')
        .eq('user_id', user.id)
        .single();

      const isPremium = sub?.plan_type === 'premium' || sub?.plan_type === 'yearly';

      if (!isPremium) {
        const { data: balance } = await supabase
          .from('energy_transactions')
          .select('balance_after')
          .eq('user_id', user.id)
          .order('created_at', { ascending: false })
          .limit(1)
          .single();

        const currentBalance = balance?.balance_after ?? 0;
        if (currentBalance < energyCost.cost) {
          return new Response(JSON.stringify({ error: 'Insufficient energy' }), {
            status: 402, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          });
        }

        const newBalance = currentBalance - energyCost.cost;
        await supabase.from('energy_transactions').insert({
          user_id: user.id,
          type: 'usage',
          feature_key: 'love_match',
          points_change: -energyCost.cost,
          balance_after: newBalance,
        });
      }
    }

    const element1 = ZODIAC_ELEMENTS[s1];
    const element2 = ZODIAC_ELEMENTS[s2];
    const modality1 = ZODIAC_MODALITIES[s1];
    const modality2 = ZODIAC_MODALITIES[s2];
    const ruler1 = ZODIAC_RULERS[s1];
    const ruler2 = ZODIAC_RULERS[s2];

    const langInstruction = LANGUAGE_INSTRUCTIONS[language] || LANGUAGE_INSTRUCTIONS.en;

    const systemPrompt = `You are a master astrologer specializing in synastry and relationship astrology.
${langInstruction}

Analyze the astrological compatibility between two zodiac signs using deep astrological knowledge.

Sign 1: ${s1.charAt(0).toUpperCase() + s1.slice(1)}
- Element: ${element1} | Modality: ${modality1} | Ruler: ${ruler1}

Sign 2: ${s2.charAt(0).toUpperCase() + s2.slice(1)}
- Element: ${element2} | Modality: ${modality2} | Ruler: ${ruler2}

Create a comprehensive synastry report with these sections (use ## headers):

1. **## 🔮 Element Dynamics** - How their elements (${element1} + ${element2}) interact. Do they fuel, ground, inspire, or challenge each other?

2. **## 💫 Planetary Rulers** - How ${ruler1} and ${ruler2} dance together. What energy dynamic does this create?

3. **## ❤️ Emotional Compatibility** - Emotional needs, attachment styles, how they nurture each other

4. **## 🗣️ Communication Style** - How they express, listen, argue, and resolve conflicts

5. **## 🔥 Passion & Attraction** - Physical chemistry, magnetic pull, sensuality

6. **## ⚡ Growth & Challenges** - What each partner teaches the other. Key friction points and growth opportunities

7. **## 🌙 Best Days for Connection** - Based on Moon phases and planetary transits, suggest general timing advice (e.g., "New Moon periods favor deep talks", "Venus days (Fridays) amplify romance")

8. **## 💎 Synastry Score** - Give an overall compatibility score (percentage) and brief summary

Use rich astrological language but keep it accessible. Be balanced - every pairing has strengths and challenges.
IMPORTANT: This is for entertainment and self-reflection purposes only. Subtly note this at the end.`;

    const OPENAI_API_KEY = Deno.env.get('OPENAI_API_KEY');
    if (!OPENAI_API_KEY) throw new Error('OPENAI_API_KEY not configured');

    const aiResponse = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${OPENAI_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'gpt-5.2',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: `Create a detailed synastry report for ${s1} and ${s2}.` },
        ],
        stream: true,
      }),
    });

    if (!aiResponse.ok) {
      if (aiResponse.status === 429) {
        return new Response(JSON.stringify({ error: 'Rate limit exceeded' }), {
          status: 429, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }
      if (aiResponse.status === 402) {
        return new Response(JSON.stringify({ error: 'Payment required' }), {
          status: 402, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }
      const errText = await aiResponse.text();
      console.error('AI gateway error:', aiResponse.status, errText);
      throw new Error('AI gateway error');
    }

    return new Response(aiResponse.body, {
      headers: { ...corsHeaders, 'Content-Type': 'text/event-stream' },
    });

  } catch (e) {
    console.error('synastry error:', e);
    return new Response(JSON.stringify({ error: e instanceof Error ? e.message : 'Unknown error' }), {
      status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
