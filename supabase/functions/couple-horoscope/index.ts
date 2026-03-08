import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version',
};

function getZodiacSign(day: number, month: number): string {
  if ((month === 3 && day >= 21) || (month === 4 && day <= 19)) return 'Aries';
  if ((month === 4 && day >= 20) || (month === 5 && day <= 20)) return 'Taurus';
  if ((month === 5 && day >= 21) || (month === 6 && day <= 20)) return 'Gemini';
  if ((month === 6 && day >= 21) || (month === 7 && day <= 22)) return 'Cancer';
  if ((month === 7 && day >= 23) || (month === 8 && day <= 22)) return 'Leo';
  if ((month === 8 && day >= 23) || (month === 9 && day <= 22)) return 'Virgo';
  if ((month === 9 && day >= 23) || (month === 10 && day <= 22)) return 'Libra';
  if ((month === 10 && day >= 23) || (month === 11 && day <= 21)) return 'Scorpio';
  if ((month === 11 && day >= 22) || (month === 12 && day <= 21)) return 'Sagittarius';
  if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) return 'Capricorn';
  if ((month === 1 && day >= 20) || (month === 2 && day <= 18)) return 'Aquarius';
  return 'Pisces';
}

function sanitizeInput(input: string, maxLength: number): string {
  return input.replace(/<[^>]*>/g, '').trim().slice(0, maxLength);
}

function calculateAge(birthDate: Date): number {
  const today = new Date();
  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }
  return age;
}

function detectAgeRisk(age1: number, age2: number): boolean {
  const minAge = Math.min(age1, age2);
  const maxAge = Math.max(age1, age2);
  if (minAge < 16 && maxAge >= 18) return true;
  if (minAge < 18 && (maxAge - minAge) >= 4) return true;
  return false;
}

const LANGUAGE_INSTRUCTIONS: Record<string, string> = {
  pl: 'Odpowiedz w języku polskim. Użyj ciepłego, astrologiczno-praktycznego tonu.',
  en: 'Respond in English. Use a warm, astrological-practical tone.',
  de: 'Antworte auf Deutsch. Verwende einen warmen, astrologisch-praktischen Ton.',
  nl: 'Antwoord in het Nederlands. Gebruik een warme, astrologisch-praktische toon.',
  ru: 'Ответь на русском языке. Используй тёплый, астрологически-практический тон.',
  uk: 'Відповідай українською мовою. Використовуй теплий, астрологічно-практичний тон.',
  pt: 'Responda em português. Use um tom quente e astrológico-prático.',
  it: 'Rispondi in italiano. Usa un tono caldo e astrologico-pratico.',
  es: 'Responde en español. Usa un tono cálido y astrológico-práctico.',
  fr: 'Réponds en français. Utilise un ton chaleureux et astrologique-pratique.',
  sv: 'Svara på svenska. Använd en varm, astrologisk-praktisk ton.',
  no: 'Svar på norsk. Bruk en varm, astrologisk-praktisk tone.',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const authHeader = req.headers.get('Authorization');
    if (!authHeader) {
      return new Response(JSON.stringify({ error: 'Unauthorized' }), {
        status: 401,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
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
        status: 401,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const body = await req.json();
    const { person1, person2, language = 'en' } = body;

    if (!person1?.name || !person1?.birthDate || !person2?.name || !person2?.birthDate) {
      return new Response(JSON.stringify({ error: 'Missing required fields' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const name1 = sanitizeInput(person1.name, 50);
    const name2 = sanitizeInput(person2.name, 50);
    const desc1 = person1.description ? sanitizeInput(person1.description, 200) : '';
    const desc2 = person2.description ? sanitizeInput(person2.description, 200) : '';

    const date1 = new Date(person1.birthDate);
    const date2 = new Date(person2.birthDate);

    if (isNaN(date1.getTime()) || isNaN(date2.getTime())) {
      return new Response(JSON.stringify({ error: 'Invalid date format' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    if (date1 > new Date() || date2 > new Date()) {
      return new Response(JSON.stringify({ error: 'Future dates not allowed' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const zodiac1 = getZodiacSign(date1.getDate(), date1.getMonth() + 1);
    const zodiac2 = getZodiacSign(date2.getDate(), date2.getMonth() + 1);

    const age1 = calculateAge(date1);
    const age2 = calculateAge(date2);

    if (detectAgeRisk(age1, age2)) {
      const serviceClient = createClient(
        Deno.env.get('SUPABASE_URL') ?? '',
        Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '',
      );

      await serviceClient.from('message_reports').insert({
        reporter_id: user.id,
        reported_user_id: user.id,
        conversation_partner_id: user.id,
        reason: 'pedobear',
        description: `[AUTO] Couple Horoscope age risk detected.\n${name1} DOB: ${person1.birthDate}, age: ${age1};\n&\n${name2} DOB: ${person2.birthDate}, age: ${age2};\n\nUser ID: ${user.id}`,
        status: 'pending',
      });

      console.warn('Age risk detected in couple-horoscope:', { userId: user.id, age1, age2 });

      return new Response(JSON.stringify({ error: 'Age safety violation detected. This request has been reported.' }), {
        status: 403,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // Check energy
    const { data: energyCost } = await supabase
      .from('energy_costs')
      .select('cost')
      .eq('feature_key', 'couple_horoscope')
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
            status: 402,
            headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          });
        }

        const newBalance = currentBalance - energyCost.cost;
        await supabase.from('energy_transactions').insert({
          user_id: user.id,
          type: 'usage',
          feature_key: 'couple_horoscope',
          points_change: -energyCost.cost,
          balance_after: newBalance,
        });
      }
    }

    const langInstruction = LANGUAGE_INSTRUCTIONS[language] || LANGUAGE_INSTRUCTIONS.en;
    const today = new Date().toISOString().split('T')[0];

    const systemPrompt = `You are a master astrologer specializing in synastry and relationship transits. You combine natal chart analysis with current planetary transits to provide a personalized couple's horoscope.
${langInstruction}

Today's date: ${today}

You are creating a CURRENT couple's horoscope (not a one-time compatibility report) for:

Person 1: ${name1}
- Zodiac Sign: ${zodiac1}
- Birth Date: ${person1.birthDate}
${desc1 ? `- Description: ${desc1}` : ''}

Person 2: ${name2}
- Zodiac Sign: ${zodiac2}
- Birth Date: ${person2.birthDate}
${desc2 ? `- Description: ${desc2}` : ''}

Structure your horoscope with these sections using markdown headers (##):
1. **Current Energies** - What planetary transits are currently influencing this couple's relationship. Be specific about planets and aspects.
2. **Emotional Climate** - The emotional atmosphere between them right now. What feelings are amplified or challenged.
3. **Communication & Understanding** - How they're likely to communicate in the coming days. Tips for better understanding.
4. **Passion & Intimacy** - Current romantic and intimate energies. What sparks or cools the flame right now.
5. **Challenges to Navigate** - Specific challenges the stars highlight for the coming period. Concrete advice on how to handle them.
6. **Rituals & Activities** - 2-3 specific rituals or activities that align with current energies to strengthen their bond.
7. **Weekly Outlook** - A brief day-by-day energy forecast for the next 7 days.

Use emojis sparingly but effectively. Focus on CURRENT and UPCOMING energies, not general compatibility.
The tone should be astrological yet practical — give actionable advice grounded in planetary movements.
Make it feel personal and timely, referencing the current astrological season and transits.

IMPORTANT ETHICAL GUIDELINES:
- This is for entertainment and self-reflection purposes only.
- Never make absolute predictions about health, death, or major life events.
- Always frame guidance as possibilities and suggestions, not certainties.
- Encourage healthy communication and mutual respect in all advice.
- Subtly remind at the end that astrology is a tool for reflection, not a deterministic prediction.`;

    const OPENAI_API_KEY = Deno.env.get('OPENAI_API_KEY');
    if (!OPENAI_API_KEY) {
      throw new Error('OPENAI_API_KEY not configured');
    }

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
          { role: 'user', content: `Create a current couple's horoscope for ${name1} (${zodiac1}) and ${name2} (${zodiac2}). Focus on the energies active right now and in the coming days.` },
        ],
        stream: true,
      }),
    });

    if (!aiResponse.ok) {
      if (aiResponse.status === 429) {
        return new Response(JSON.stringify({ error: 'Rate limit exceeded, please try again later.' }), {
          status: 429,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }
      if (aiResponse.status === 402) {
        return new Response(JSON.stringify({ error: 'Payment required' }), {
          status: 402,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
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
    console.error('couple-horoscope error:', e);
    return new Response(JSON.stringify({ error: e instanceof Error ? e.message : 'Unknown error' }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
