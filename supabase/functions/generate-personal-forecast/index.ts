import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version',
};

function getCacheDate(mode: string): string {
  const now = new Date();
  if (mode === 'daily') return now.toISOString().split('T')[0];
  if (mode === 'weekly') {
    const day = now.getDay();
    const diff = now.getDate() - day + (day === 0 ? -6 : 1);
    const monday = new Date(now);
    monday.setDate(diff);
    return monday.toISOString().split('T')[0];
  }
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-01`;
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { birthDate, birthTime, birthPlace, zodiacSign, language = 'en', mode = 'daily' } = await req.json();

    if (!birthDate || !zodiacSign) {
      return new Response(
        JSON.stringify({ error: 'Birth date and zodiac sign are required' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const authHeader = req.headers.get('Authorization');
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const supabase = createClient(supabaseUrl, supabaseKey);

    let userId: string | null = null;
    if (authHeader) {
      const token = authHeader.replace('Bearer ', '');
      const anonKey = Deno.env.get('SUPABASE_ANON_KEY')!;
      const userClient = createClient(supabaseUrl, anonKey, {
        global: { headers: { Authorization: `Bearer ${token}` } }
      });
      const { data: { user } } = await userClient.auth.getUser();
      userId = user?.id || null;
    }

    const cacheDate = getCacheDate(mode);

    // Check cache
    if (userId) {
      const { data: cached } = await supabase
        .from('personal_forecast_cache')
        .select('forecast_data')
        .eq('user_id', userId)
        .eq('language', language)
        .eq('mode', mode)
        .eq('cache_date', cacheDate)
        .maybeSingle();

      if (cached?.forecast_data) {
        return new Response(
          JSON.stringify({ forecastData: cached.forecast_data }),
          { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
    }

    const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY');
    if (!LOVABLE_API_KEY) throw new Error('LOVABLE_API_KEY is not configured');

    const languageNames: Record<string, string> = {
      pl: 'Polish', en: 'English', de: 'German', nl: 'Dutch', ru: 'Russian', uk: 'Ukrainian',
      pt: 'Portuguese', it: 'Italian', es: 'Spanish', fr: 'French', sv: 'Swedish', no: 'Norwegian'
    };
    const langName = languageNames[language] || 'English';

    const today = new Date();
    const birthDateObj = new Date(birthDate);
    const age = today.getFullYear() - birthDateObj.getFullYear();

    // Calculate approximate Saturn cycle position
    const saturnCycleYears = 29.5;
    const saturnPhase = (age % saturnCycleYears) / saturnCycleYears;
    let saturnContext = '';
    if (saturnPhase < 0.25) saturnContext = 'Early Saturn cycle - building foundations';
    else if (saturnPhase < 0.5) saturnContext = 'Saturn waxing square - testing structures';
    else if (saturnPhase < 0.75) saturnContext = 'Saturn opposition - harvest and review';
    else saturnContext = 'Saturn waning - releasing and preparing for new cycle';

    // Jupiter cycle
    const jupiterCycleYears = 12;
    const jupiterPhase = (age % jupiterCycleYears) / jupiterCycleYears;
    let jupiterContext = '';
    if (jupiterPhase < 0.25) jupiterContext = 'Jupiter expansion phase - new growth';
    else if (jupiterPhase < 0.5) jupiterContext = 'Jupiter building phase - developing opportunities';
    else if (jupiterPhase < 0.75) jupiterContext = 'Jupiter harvest phase - reaping rewards';
    else jupiterContext = 'Jupiter completion phase - wisdom integration';

    const modeLabels: Record<string, string> = {
      daily: 'today',
      weekly: 'this week',
      monthly: 'this month',
    };
    const timeframe = modeLabels[mode] || 'today';

    const systemPrompt = `You are a personal astrologer creating individualized forecasts based on birth data and current transits.
Your style is warm, insightful, and action-oriented. You describe energy patterns, NOT predictions.
CRITICAL: Write your ENTIRE response in ${langName}. Not a single word in any other language.
Use the person's birth data and current planetary cycles to create deeply personal guidance.`;

    const userPrompt = `Create a personal astrological forecast for ${timeframe} based on:
Birth date: ${birthDate}
Birth time: ${birthTime || 'unknown'}
Birth place: ${birthPlace || 'unknown'}
Sun sign: ${zodiacSign}
Age: ${age}
Current Saturn cycle: ${saturnContext}
Current Jupiter cycle: ${jupiterContext}
Current date: ${today.toISOString().split('T')[0]}

Write EVERYTHING in ${langName}.

Return a JSON object:
{
  "forecast": "3-4 sentences - personalized forecast for ${timeframe} based on their specific birth chart and current transits",
  "activeTransits": ["transit 1 and its personal meaning", "transit 2", "transit 3"],
  "developmentCycles": ["current cycle 1 and what it means for them", "cycle 2"],
  "lessonsAndChallenges": "2-3 sentences about what this period is teaching them specifically",
  "dailyGuidance": "1-2 sentences - practical, actionable guidance for ${timeframe}",
  "tarotSuggestion": "1 sentence - what specific question to ask tarot based on their current transits",
  "energyLevel": "1 sentence describing their energy level and quality ${timeframe}",
  "bestTimeOfDay": "1 sentence - when their energy peaks ${timeframe} and what to do then"
}

Rules:
- Be deeply personal, reference their specific placements
- Use words like "activates", "supports", "invites" - never "will happen"
- Relate current transits to their natal chart
- Everything in ${langName}
Return ONLY the JSON object.`;

    let retryCount = 0;
    const maxRetries = 3;

    while (retryCount < maxRetries) {
      try {
        const response = await fetch('https://ai.gateway.lovable.dev/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${LOVABLE_API_KEY}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            model: 'google/gemini-2.5-flash',
            messages: [
              { role: 'system', content: systemPrompt },
              { role: 'user', content: userPrompt }
            ],
            temperature: 0.8,
          }),
        });

        if (!response.ok) {
          if (response.status === 429) {
            return new Response(
              JSON.stringify({ error: 'Rate limit exceeded.' }),
              { status: 429, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
            );
          }
          if (response.status === 402) {
            return new Response(
              JSON.stringify({ error: 'Payment required.' }),
              { status: 402, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
            );
          }
          throw new Error(`AI API error: ${response.status}`);
        }

        const aiResponse = await response.json();
        const content = aiResponse.choices?.[0]?.message?.content;
        if (!content) throw new Error('No content in AI response');

        const jsonMatch = content.match(/\{[\s\S]*\}/);
        if (!jsonMatch) throw new Error('No JSON found in response');

        const forecastData = JSON.parse(jsonMatch[0]);

        // Cache
        if (userId) {
          await supabase.from('personal_forecast_cache').upsert({
            user_id: userId,
            zodiac_sign: zodiacSign,
            language,
            mode,
            cache_date: cacheDate,
            forecast_data: forecastData,
          }, { onConflict: 'user_id,language,mode,cache_date' });
        }

        return new Response(
          JSON.stringify({ forecastData }),
          { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      } catch (err) {
        retryCount++;
        console.error(`Personal forecast attempt ${retryCount} failed:`, err);
        if (retryCount < maxRetries) {
          await new Promise(r => setTimeout(r, 1000 * retryCount));
        }
      }
    }

    return new Response(
      JSON.stringify({ error: 'Failed to generate personal forecast after retries' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    console.error('Error in generate-personal-forecast:', error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : 'Unknown error' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
