import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

const OPENAI_API_KEY = Deno.env.get("OPENAI_API_KEY");
const GATEWAY_URL = "https://api.openai.com/v1/chat/completions";

const SUPPORTED_LANGUAGES = ['pl', 'en', 'de', 'nl', 'ru', 'uk', 'pt', 'it', 'es', 'fr', 'sv', 'no'];

const LANGUAGE_NAMES: Record<string, string> = {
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

const TRANSLATION_SYSTEM_PROMPT = `You are an expert translator specializing in tarot and esoteric terminology.

RULES:
1. Preserve the context and specific tarot terminology
2. Translations must be culturally appropriate for each language
3. Names of archetypes and symbols should be localized (not translated literally)
4. Maintain consistent style across all languages
5. For terms without a good equivalent, use a descriptive translation
6. Keep the mystical and spiritual tone of the original text
7. The translations should feel natural in each target language

You MUST respond with valid JSON only. No markdown, no explanations, just the JSON object.`;

interface PositionTranslation {
  title: string;
  description: string;
}

interface CustomFieldInput {
  id: string;
  label: string;
  placeholder?: string;
}

interface TranslationRequest {
  name?: string;
  description?: string;
  positions?: Array<{ index: number; title: string; description: string }>;
  customFields?: CustomFieldInput[];
  sourceLanguage?: string;
  targetLanguages?: string[];
  onlyMissing?: boolean;
  existingTranslations?: Record<string, { name?: string; description?: string }>;
}

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    if (!OPENAI_API_KEY) {
      console.error("OPENAI_API_KEY is not configured");
      return new Response(
        JSON.stringify({ error: "AI translation service is not configured" }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const { 
      name, 
      description,
      positions,
      customFields,
      sourceLanguage = 'pl',
      targetLanguages,
      onlyMissing = false,
      existingTranslations = {}
    }: TranslationRequest = await req.json();

    const hasPositions = positions && positions.length > 0;
    const hasCustomFields = customFields && customFields.length > 0;

    if (!name && !description && !hasPositions && !hasCustomFields) {
      return new Response(
        JSON.stringify({ error: "At least name, description, positions, or customFields is required" }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Check request type
    const isPositionsOnly = hasPositions && !name && !description && !hasCustomFields;
    const isCustomFieldsOnly = hasCustomFields && !name && !description && !hasPositions;

    // Determine which languages to translate to
    let languagesToTranslate = targetLanguages || SUPPORTED_LANGUAGES;
    
    // Filter out source language
    languagesToTranslate = languagesToTranslate.filter(lang => lang !== sourceLanguage);

    // If only missing, filter out languages that already have translations
    if (onlyMissing && existingTranslations) {
      languagesToTranslate = languagesToTranslate.filter(lang => {
        const existing = existingTranslations[lang];
        if (!existing) return true;
        // Check if we need name translation
        if (name && !existing.name) return true;
        // Check if we need description translation
        if (description && !existing.description) return true;
        return false;
      });
    }

    if (languagesToTranslate.length === 0) {
      return new Response(
        JSON.stringify({ 
          translations: existingTranslations,
          message: "No translations needed" 
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    console.log(`Translating from ${sourceLanguage} to: ${languagesToTranslate.join(', ')}`);

    // Build the user prompt
    const targetLangsFormatted = languagesToTranslate
      .map(lang => `"${lang}" (${LANGUAGE_NAMES[lang]})`)
      .join(', ');

    let userPrompt: string;

    if (isPositionsOnly) {
      // Positions-only translation
      const positionsContent = positions!.map(p => 
        `Position ${p.index}: Title: "${p.title}", Description: "${p.description}"`
      ).join('\n');

      userPrompt = `Translate the following tarot spread card positions from ${LANGUAGE_NAMES[sourceLanguage]} to these languages: ${targetLangsFormatted}

Source positions:
${positionsContent}

Respond with a JSON object with this exact structure:
{
  "positions": {
    ${languagesToTranslate.map(lang => `"${lang}": [
      ${positions!.map(p => `{ "index": ${p.index}, "title": "translated title", "description": "translated description" }`).join(',\n      ')}
    ]`).join(',\n    ')}
  }
}`;
    } else if (isCustomFieldsOnly) {
      // Custom fields only translation
      const fieldsContent = customFields!.map((f, i) => 
        `Field ${i + 1}: Label: "${f.label}"${f.placeholder ? `, Placeholder: "${f.placeholder}"` : ''}`
      ).join('\n');

      userPrompt = `Translate the following form field labels from ${LANGUAGE_NAMES[sourceLanguage]} to these languages: ${targetLangsFormatted}

Source fields:
${fieldsContent}

Respond with a JSON object with this exact structure:
{
  "customFields": {
    ${languagesToTranslate.map(lang => `"${lang}": [
      ${customFields!.map(f => `{ "label": "translated label"${f.placeholder ? ', "placeholder": "translated placeholder"' : ''} }`).join(',\n      ')}
    ]`).join(',\n    ')}
  }
}`;
    } else {
      // Name/description translation (existing logic)
      const sourceContent: string[] = [];
      if (name) sourceContent.push(`Name: "${name}"`);
      if (description) sourceContent.push(`Description: "${description}"`);

      userPrompt = `Translate the following tarot spread content from ${LANGUAGE_NAMES[sourceLanguage]} to these languages: ${targetLangsFormatted}

Source content:
${sourceContent.join('\n')}

Respond with a JSON object with this exact structure:
{
  "translations": {
    ${languagesToTranslate.map(lang => `"${lang}": { ${name ? '"name": "translated name"' : ''}${name && description ? ', ' : ''}${description ? '"description": "translated description"' : ''} }`).join(',\n    ')}
  }
}`;
    }

    // Retry logic for AI gateway with network error handling
    const MAX_RETRIES = 3;
    let aiContent: string | null = null;
    let lastError: string = "Unknown error";

    for (let attempt = 1; attempt <= MAX_RETRIES; attempt++) {
      console.log(`AI request attempt ${attempt}/${MAX_RETRIES}`);
      
      try {
        const response = await fetch(GATEWAY_URL, {
          method: "POST",
          headers: {
            Authorization: `Bearer ${OPENAI_API_KEY}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            model: "gpt-5.2",
            messages: [
              { role: "system", content: TRANSLATION_SYSTEM_PROMPT },
              { role: "user", content: userPrompt }
            ],
          }),
        });

        if (!response.ok) {
          if (response.status === 429) {
            return new Response(
              JSON.stringify({ error: "Rate limit exceeded. Please try again later." }),
              { status: 429, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
            );
          }
          if (response.status === 402) {
            return new Response(
              JSON.stringify({ error: "AI credits exhausted. Please add funds." }),
              { status: 402, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
            );
          }
          const errorText = await response.text();
          console.error(`AI gateway error (attempt ${attempt}):`, response.status, errorText);
          lastError = `AI gateway error: ${response.status}`;
          
          if (attempt < MAX_RETRIES) {
            await new Promise(resolve => setTimeout(resolve, 1000 * attempt));
            continue;
          }
          return new Response(
            JSON.stringify({ error: "AI translation service error" }),
            { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
          );
        }

        const data = await response.json();
        aiContent = data.choices?.[0]?.message?.content;

        if (aiContent) {
          break; // Success - exit retry loop
        }

        console.error(`No content in AI response (attempt ${attempt})`);
        lastError = "Empty response from AI";
        
        if (attempt < MAX_RETRIES) {
          await new Promise(resolve => setTimeout(resolve, 1000 * attempt));
        }
      } catch (fetchError) {
        // Handle network errors (connection reset, timeout, etc.)
        const errorMessage = fetchError instanceof Error ? fetchError.message : "Network error";
        console.error(`Network error (attempt ${attempt}/${MAX_RETRIES}):`, errorMessage);
        lastError = `Network error: ${errorMessage}`;
        
        if (attempt < MAX_RETRIES) {
          // Exponential backoff for network errors
          const backoffMs = 1000 * Math.pow(2, attempt - 1);
          console.log(`Waiting ${backoffMs}ms before retry...`);
          await new Promise(resolve => setTimeout(resolve, backoffMs));
          continue;
        }
      }
    }

    if (!aiContent) {
      console.error("All retry attempts failed:", lastError);
      return new Response(
        JSON.stringify({ error: lastError }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Parse the JSON response
    let parsedTranslations;
    try {
      // Clean up the response - remove markdown code blocks if present
      let cleanContent = aiContent.trim();
      if (cleanContent.startsWith('```json')) {
        cleanContent = cleanContent.slice(7);
      } else if (cleanContent.startsWith('```')) {
        cleanContent = cleanContent.slice(3);
      }
      if (cleanContent.endsWith('```')) {
        cleanContent = cleanContent.slice(0, -3);
      }
      cleanContent = cleanContent.trim();

      parsedTranslations = JSON.parse(cleanContent);
    } catch (_parseError) {
      console.error("Failed to parse AI response:", aiContent);
      return new Response(
        JSON.stringify({ error: "Failed to parse translation response", raw: aiContent }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Handle positions-only response
    if (isPositionsOnly) {
      const positionsResult: Record<string, PositionTranslation[]> = {};
      
      // Add source language positions
      positionsResult[sourceLanguage] = positions!.map(p => ({
        title: p.title,
        description: p.description
      }));

      // Add translated positions
      if (parsedTranslations.positions) {
        for (const [lang, posArray] of Object.entries(parsedTranslations.positions)) {
          positionsResult[lang] = posArray as PositionTranslation[];
        }
      }

      console.log(`Successfully translated positions to ${languagesToTranslate.length} languages`);

      return new Response(
        JSON.stringify({ positions: positionsResult }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Handle customFields-only response
    if (isCustomFieldsOnly) {
      const fieldsResult: Record<string, Array<{ label: string; placeholder?: string }>> = {};
      
      // Add source language fields
      fieldsResult[sourceLanguage] = customFields!.map(f => ({
        label: f.label,
        placeholder: f.placeholder || undefined
      }));

      // Add translated fields
      if (parsedTranslations.customFields) {
        for (const [lang, fieldArray] of Object.entries(parsedTranslations.customFields)) {
          fieldsResult[lang] = fieldArray as Array<{ label: string; placeholder?: string }>;
        }
      }

      console.log(`Successfully translated custom fields to ${languagesToTranslate.length} languages`);

      return new Response(
        JSON.stringify({ customFields: fieldsResult }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Merge with existing translations if provided (for name/description)
    const finalTranslations: Record<string, { name?: string; description?: string }> = { ...existingTranslations };
    
    // Add source language content
    if (name || description) {
      finalTranslations[sourceLanguage] = {
        ...(name && { name }),
        ...(description && { description })
      };
    }

    // Add new translations
    if (parsedTranslations.translations) {
      for (const [lang, content] of Object.entries(parsedTranslations.translations)) {
        const typedContent = content as { name?: string; description?: string };
        finalTranslations[lang] = {
          ...finalTranslations[lang],
          ...typedContent
        };
      }
    }

    console.log(`Successfully translated to ${languagesToTranslate.length} languages`);

    return new Response(
      JSON.stringify({ translations: finalTranslations }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error("Error in translate-spread function:", error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : "Unknown error" }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
