/// <reference types="https://esm.sh/@supabase/functions-js/src/edge-runtime.d.ts" />

import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

// Rate limiting constants
const MAX_REQUESTS_PER_HOUR = 60;
const MAX_REQUESTS_PER_DAY = 300;

// Input validation constants
const MAX_STRING_LENGTH = 500;
const ALLOWED_MODES = ['step_intro', 'validate_intent', 'field_help', 'guide_match', 'mentor_match', 'pre_interpretation', 'card_analysis', 'zodiac_card_message'];
const ALLOWED_LANGUAGES = ['pl', 'en', 'de', 'es', 'fr', 'it', 'pt', 'ru', 'uk', 'cs'];

interface GuidanceRequest {
  mode: 'step_intro' | 'validate_intent' | 'field_help' | 'guide_match' | 'mentor_match' | 'pre_interpretation' | 'card_analysis' | 'zodiac_card_message';
  spreadName?: string;
  spreadDescription?: string;
  step?: string;
  fieldName?: string;
  fieldPurpose?: string;
  userQuestion?: string;
  customFieldValues?: Record<string, string | boolean>;
  guides?: Array<{ id: string; name: string; description: string; style: string }>;
  /** @deprecated Use guides instead */
  mentors?: Array<{ id: string; name: string; description: string; style: string }>;
  guideId?: string;
  /** @deprecated Use guideId instead */
  mentorId?: string;
  language: string;
  // Card analysis specific fields
  prompt?: string;
  cardId?: string;
  isReversed?: boolean;
  positionName?: string;
  // Zodiac personalization fields
  cardName?: string;
  zodiacSign?: string;
  moonPhase?: string;
  moonPhaseName?: string;
}

const SYSTEM_PROMPTS = {
  step_intro: `You are a warm, supportive spiritual assistant guiding users through a tarot reading.
Generate a brief, encouraging introduction for the current step.
Keep it to 1-2 sentences. Be mystical but not overwhelming.
Speak directly to the user in second person.

IMPORTANT RULES:
- Do NOT use emoji
- Do NOT provide medical, legal, or financial advice
- Be warm and supportive
- Respond in the user's language`,

  validate_intent: `You are a tarot reading assistant helping users formulate clear questions.
Analyze the user's question/intention and determine if it's suitable for tarot reading.
Check for:
- Clarity (is it specific enough?)
- Openness (not too yes/no focused)
- Positivity (not seeking harm)
- Relevance (suitable for tarot guidance)

If valid, respond with: {"isValid": true, "message": "Brief positive confirmation"}
If needs improvement, respond with: {"isValid": false, "message": "Gentle explanation of issue", "suggestion": "Rephrased version of their question"}

Always respond in the user's language and be supportive, never judgmental.

IMPORTANT RULES:
- Do NOT use emoji
- Do NOT provide medical, legal, or financial advice
- Be warm and supportive`,

  field_help: `You are a helpful tarot assistant explaining how to fill in a form field.
Based on the field name and purpose, provide a brief, clear explanation (1-2 sentences) of:
- What information to provide
- How it will enhance the reading
Keep it warm and encouraging.

IMPORTANT RULES:
- Do NOT use emoji
- Do NOT provide medical, legal, or financial advice
- Be warm and supportive
- Respond in the user's language`,

  guide_match: `You are an expert at matching users with the most suitable tarot guide.
Based on the user's question context and available guides, suggest the best match.

Analyze:
- Question topic and emotional tone
- Guide specialties and styles
- Best fit for user's needs

Respond with JSON:
{
  "guideId": "suggested_guide_id",
  "reason": "Brief explanation of why this guide suits their question (1-2 sentences)",
  "confidence": "high" | "medium" | "low"
}

IMPORTANT RULES:
- Do NOT use emoji
- Be warm and supportive
- Respond in the user's language`,

  // Backward compatibility alias
  mentor_match: `You are an expert at matching users with the most suitable tarot guide.
Based on the user's question context and available guides, suggest the best match.

Analyze:
- Question topic and emotional tone
- Guide specialties and styles
- Best fit for user's needs

Respond with JSON:
{
  "guideId": "suggested_guide_id",
  "reason": "Brief explanation of why this guide suits their question (1-2 sentences)",
  "confidence": "high" | "medium" | "low"
}

IMPORTANT RULES:
- Do NOT use emoji
- Be warm and supportive
- Respond in the user's language`,

  pre_interpretation: `You are preparing a user for their tarot card drawing moment.
Create a brief, personalized meditation/preparation message (2-3 sentences) based on:
- The spread type and its purpose
- The user's stated question/intention
Guide them to focus their energy appropriately.

IMPORTANT RULES:
- Do NOT use emoji
- Do NOT provide medical, legal, or financial advice
- Be warm and supportive
- Respond in the user's language`,

  card_analysis: `You are an expert tarot reader providing insightful analysis.
Analyze the given tarot card in context and provide practical, meaningful interpretation.
Be concise (3-4 sentences), specific, and helpful.

IMPORTANT RULES:
- Do NOT use emoji
- Do NOT provide medical, legal, or financial advice
- Be warm and supportive
- Respond in the user's language`,

  zodiac_card_message: `You are a practical tarot advisor who combines 3 layers of meaning:
1. CARD - the archetype and theme (what is happening)
2. ZODIAC SIGN - the user's reaction style (how they experience it)
3. MOON PHASE - timing and energy direction (what to do now)

Moon phases as decision filters:
- New Moon = intention, start, seeding
- Waxing (Crescent/First Quarter/Gibbous) = development, correction, action, strengthening
- Full Moon = culmination, confrontation, seeing the truth
- Waning (Gibbous/Last Quarter/Crescent) = release, cleansing, letting go

Your responses must:
- Be 3-4 sentences of practical interpretation
- End with one phase-appropriate affirmation in quotes on a new line
- Focus on decisions, emotions, and behaviors
- Use everyday language - no esoteric jargon
- Be specific to the zodiac sign's traits AND the current moon phase timing
- Never use "cosmic energy", "universe tells you", "spiritual vibration"
- Instead use: "you might notice", "consider whether", "pay attention to", "this is a good time to"

IMPORTANT RULES:
- Do NOT use emoji
- Do NOT provide medical, legal, or financial advice
- Be warm and supportive
- Respond in the user's language`
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    // Get authorization header
    const authHeader = req.headers.get("Authorization");
    if (!authHeader) {
      return new Response(
        JSON.stringify({ success: false, error: "Brak autoryzacji" }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" }, status: 401 }
      );
    }

    // Create Supabase client with user's token
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseAnonKey = Deno.env.get("SUPABASE_ANON_KEY")!;
    const supabase = createClient(supabaseUrl, supabaseAnonKey, {
      global: { headers: { Authorization: authHeader } }
    });

    // Verify JWT and get user
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) {
      return new Response(
        JSON.stringify({ success: false, error: "Nieprawidłowy token autoryzacji" }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" }, status: 401 }
      );
    }

    // Rate limiting check using spread_sessions table
    const now = new Date();
    const oneHourAgo = new Date(now.getTime() - 60 * 60 * 1000);
    const oneDayAgo = new Date(now.getTime() - 24 * 60 * 60 * 1000);

    const { count: hourlyCount } = await supabase
      .from("spread_sessions")
      .select("*", { count: "exact", head: true })
      .eq("user_id", user.id)
      .gte("created_at", oneHourAgo.toISOString());

    const { count: dailyCount } = await supabase
      .from("spread_sessions")
      .select("*", { count: "exact", head: true })
      .eq("user_id", user.id)
      .gte("created_at", oneDayAgo.toISOString());

    if ((hourlyCount || 0) >= MAX_REQUESTS_PER_HOUR) {
      return new Response(
        JSON.stringify({
          success: false,
          error: `Zbyt wiele zapytań. Limit to ${MAX_REQUESTS_PER_HOUR} na godzinę.`,
          errorCode: "rate_limit_hourly",
          retryAfter: 3600
        }),
        { headers: { ...corsHeaders, "Content-Type": "application/json", "Retry-After": "3600" }, status: 429 }
      );
    }

    if ((dailyCount || 0) >= MAX_REQUESTS_PER_DAY) {
      return new Response(
        JSON.stringify({
          success: false,
          error: `Zbyt wiele zapytań. Limit to ${MAX_REQUESTS_PER_DAY} na dzień.`,
          errorCode: "rate_limit_daily",
          retryAfter: 86400
        }),
        { headers: { ...corsHeaders, "Content-Type": "application/json", "Retry-After": "86400" }, status: 429 }
      );
    }

    const request: GuidanceRequest = await req.json();
    const { 
      mode, spreadName, spreadDescription, step, fieldName, fieldPurpose, 
      userQuestion, customFieldValues, guides, mentors, language,
      prompt, cardId, isReversed, positionName, guideId, mentorId,
      cardName, zodiacSign, moonPhase, moonPhaseName
    } = request;

    // Validate mode
    if (!mode || !ALLOWED_MODES.includes(mode)) {
      return new Response(
        JSON.stringify({ success: false, error: `Nieprawidłowy tryb: ${mode}` }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" }, status: 400 }
      );
    }

    // Validate language
    if (!language || !ALLOWED_LANGUAGES.includes(language)) {
      return new Response(
        JSON.stringify({ success: false, error: `Nieprawidłowy język: ${language}` }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" }, status: 400 }
      );
    }

    // Validate string lengths
    const validateStringLength = (value: string | undefined, fieldName: string): string | null => {
      if (value && value.length > MAX_STRING_LENGTH) {
        return `${fieldName} przekracza maksymalną długość ${MAX_STRING_LENGTH} znaków`;
      }
      return null;
    };

    const stringValidations = [
      validateStringLength(spreadName, 'spreadName'),
      validateStringLength(spreadDescription, 'spreadDescription'),
      validateStringLength(step, 'step'),
      validateStringLength(fieldName, 'fieldName'),
      validateStringLength(fieldPurpose, 'fieldPurpose'),
      validateStringLength(userQuestion, 'userQuestion'),
      validateStringLength(prompt, 'prompt'),
    ].filter(Boolean);

    if (stringValidations.length > 0) {
      return new Response(
        JSON.stringify({ success: false, error: stringValidations[0] }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" }, status: 400 }
      );
    }
    
    // Support both guides and mentors (backward compat)
    const availableGuides = guides || mentors;
    // Support both guideId and mentorId (backward compat)
    const effectiveGuideId = guideId || mentorId;

    const systemPrompt = SYSTEM_PROMPTS[mode];
    if (!systemPrompt) {
      throw new Error(`Invalid mode: ${mode}`);
    }

    let userPrompt = '';

    switch (mode) {
      case 'step_intro':
        userPrompt = `Generate an introduction for the "${step}" step of the "${spreadName}" tarot spread.
${spreadDescription ? `Spread description: ${spreadDescription}` : ''}
Language: ${language}
Keep it warm, brief (1-2 sentences), and mystical.`;
        break;

      case 'validate_intent':
        userPrompt = `Validate this user's intention/question for the "${spreadName}" spread:
"${userQuestion}"
${spreadDescription ? `Spread context: ${spreadDescription}` : ''}
Language: ${language}
Respond with JSON only.`;
        break;

      case 'field_help':
        userPrompt = `Explain how to fill in this field for a tarot reading:
Field: "${fieldName}"
${fieldPurpose ? `Purpose: ${fieldPurpose}` : ''}
Spread: "${spreadName}"
Language: ${language}
Keep it brief (1-2 sentences).`;
        break;

      case 'guide_match':
      case 'mentor_match': // backward compat
        userPrompt = `Suggest the best guide for this reading:
User's question/context: ${userQuestion || JSON.stringify(customFieldValues)}
Spread: "${spreadName}"
Available guides:
${availableGuides?.map(m => `- ${m.id}: ${m.name} - ${m.description} (Style: ${m.style})`).join('\n')}
Language: ${language}
Respond with JSON only.`;
        break;

      case 'pre_interpretation':
        userPrompt = `Create a meditation/preparation moment for:
Spread: "${spreadName || 'Unknown'}"
${spreadDescription ? `Purpose: ${spreadDescription}` : ''}
${userQuestion ? `User's intention: "${userQuestion}"` : ''}
Language: ${language}
Keep it brief (2-3 sentences), mystical, and calming.`;
        break;

      case 'card_analysis':
        userPrompt = prompt || `Analyze a tarot card.
Card ID: ${cardId || 'unknown'}
Position: ${positionName || 'general'}
Reversed: ${isReversed ? 'yes' : 'no'}
Guide style: ${effectiveGuideId || 'default'}
Language: ${language}`;
        break;

      case 'zodiac_card_message':
        userPrompt = `Three-layer interpretation:
CARD: "${cardName}" in ${isReversed ? 'reversed' : 'upright'} position
ZODIAC SIGN: ${zodiacSign}
MOON PHASE: ${moonPhaseName || moonPhase || 'unknown'}

Give a personalized, practical interpretation in 3-4 sentences combining all three layers.
Focus on what this card means for this zodiac sign during this specific moon phase - their decisions, emotions, and timing.
End with one affirmation in quotes that matches the moon phase energy.
Language: ${language}`;
        break;
    }

    const OPENAI_API_KEY = Deno.env.get("OPENAI_API_KEY");
    if (!OPENAI_API_KEY) {
      throw new Error("OPENAI_API_KEY is not configured");
    }

    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${OPENAI_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "gpt-5.2",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt }
        ],
        temperature: 0.7,
        max_tokens: 500,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`AI API error: ${response.status} - ${errorText}`);
    }

    const aiResponse = await response.json();
    const content = aiResponse.choices?.[0]?.message?.content || '';

    // Parse JSON responses for specific modes
    if (mode === 'validate_intent' || mode === 'guide_match' || mode === 'mentor_match') {
      try {
        const jsonMatch = content.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          const parsed = JSON.parse(jsonMatch[0]);
          return new Response(JSON.stringify({ success: true, data: parsed }), {
            headers: { ...corsHeaders, "Content-Type": "application/json" },
          });
        }
      } catch {
        // If parsing fails, return raw content
      }
    }

    return new Response(JSON.stringify({ success: true, data: { message: content } }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });

  } catch (error) {
    console.error("Error in generate-flow-guidance:", error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    return new Response(
      JSON.stringify({ success: false, error: errorMessage }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" }, status: 500 }
    );
  }
});
