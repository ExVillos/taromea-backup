import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { birthDate, birthTime, birthPlace, language = 'en' } = await req.json();

    if (!birthDate) {
      return new Response(
        JSON.stringify({ error: 'Birth date is required' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Get user from auth header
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

    // Check cache
    if (userId) {
      const { data: cached } = await supabase
        .from('natal_chart_cache')
        .select('chart_data')
        .eq('user_id', userId)
        .eq('language', language)
        .maybeSingle();

      if (cached?.chart_data) {
        return new Response(
          JSON.stringify({ chartData: cached.chart_data }),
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

    const birthContext = [
      `Birth date: ${birthDate}`,
      birthTime ? `Birth time: ${birthTime}` : 'Birth time: unknown (use solar noon approximation)',
      birthPlace ? `Birth place: ${birthPlace}` : 'Birth place: unknown',
    ].join('\n');

    const systemPrompt = `You are an expert astrologer creating natal chart interpretations for a tarot application.
Your style is warm, insightful, and empowering. You focus on self-understanding and growth potential.
CRITICAL: Write your ENTIRE response in ${langName}. Not a single word in any other language.
Use astrological knowledge to approximate planetary positions based on the birth data provided.
If birth time is unknown, focus on Sun sign, estimated Moon sign range, and general patterns.`;

    const userPrompt = `Create a natal chart interpretation based on:
${birthContext}

Write EVERYTHING in ${langName}.

Return a JSON object:
{
  "sunSign": "zodiac sign name",
  "moonSign": "estimated zodiac sign (or range if time unknown)",
  "ascendant": "estimated rising sign (or 'unknown' if no birth time)",
  "dominantElement": "Fire/Earth/Air/Water",
  "sunDescription": "2-3 sentences about their Sun sign energy and core identity",
  "moonDescription": "2-3 sentences about their Moon sign emotional nature",
  "ascendantDescription": "2-3 sentences about their Ascendant and how others see them",
  "elementDescription": "1-2 sentences about their dominant element influence",
  "keyAspects": ["important aspect 1", "aspect 2", "aspect 3"],
  "personalitySnapshot": "3-4 sentences - holistic personality overview combining all placements",
  "strengths": ["strength 1", "strength 2", "strength 3", "strength 4"],
  "challenges": ["challenge 1", "challenge 2", "challenge 3"],
  "lifeTheme": "2-3 sentences about their overarching life theme and soul purpose"
}

Rules:
- Be specific and personal, not generic
- Focus on empowerment and self-understanding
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
            temperature: 0.7,
          }),
        });

        if (!response.ok) {
          if (response.status === 429) {
            return new Response(
              JSON.stringify({ error: 'Rate limit exceeded. Please try again later.' }),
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

        const chartData = JSON.parse(jsonMatch[0]);

        // Cache the result
        if (userId) {
          await supabase.from('natal_chart_cache').upsert({
            user_id: userId,
            birth_date: birthDate,
            birth_time: birthTime || null,
            birth_place: birthPlace || null,
            language,
            chart_data: chartData,
          }, { onConflict: 'user_id,language' });
        }

        return new Response(
          JSON.stringify({ chartData }),
          { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      } catch (err) {
        retryCount++;
        console.error(`Natal chart attempt ${retryCount} failed:`, err);
        if (retryCount < maxRetries) {
          await new Promise(r => setTimeout(r, 1000 * retryCount));
        }
      }
    }

    return new Response(
      JSON.stringify({ error: 'Failed to generate natal chart after retries' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    console.error('Error in generate-natal-chart:', error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : 'Unknown error' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
