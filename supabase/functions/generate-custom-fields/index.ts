import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

const FIELDS_GENERATOR_PROMPT = `Jesteś ekspertem UX i tarota. Generujesz custom fields dla rozkładów tarota.

ZASADY:
1. Pola powinny być relewantne dla kontekstu rozkładu
2. Używaj odpowiednich typów:
   - "text" - krótki tekst (imię, słowo kluczowe)
   - "textarea" - dłuższy tekst (pytanie, opis sytuacji)
   - "select" - lista wyboru (kategoria problemu, typ relacji)
   - "checkbox" - potwierdzenie (zgoda, akceptacja)
   - "date" - data (urodziny, rocznica, początek wydarzenia)
3. Pisz jasne, pomocne placeholdery
4. Pole "purpose" opisuje jak AI ma wykorzystać dane w interpretacji - bądź konkretny
5. Generuj labele wielojęzycznie (12 języków: pl, en, de, nl, ru, uk, pt, it, es, fr, sv, no)
6. Dodawaj reguły walidacji gdzie ma to sens

TYPY WALIDACJI:
- minLength: minimalna liczba znaków (dla text/textarea)
- maxLength: maksymalna liczba znaków (dla text/textarea)
- pattern: regex do walidacji (np. dla email, telefonu)
- patternMessage: komunikat błędu dla pattern
- minDate: "past" | "today" | "future" | ISO date
- maxDate: "past" | "today" | "future" | ISO date

FORMAT ODPOWIEDZI (TYLKO JSON, bez markdown):
{
  "fields": [
    {
      "id": "unique_field_id",
      "type": "text|textarea|select|checkbox|date",
      "label": "Etykieta po polsku",
      "labels": {
        "pl": "Etykieta PL",
        "en": "Label EN",
        "de": "Bezeichnung DE",
        "nl": "Label NL",
        "ru": "Метка RU",
        "uk": "Мітка UK",
        "pt": "Rótulo PT",
        "it": "Etichetta IT",
        "es": "Etiqueta ES",
        "fr": "Étiquette FR",
        "sv": "Etikett SV",
        "no": "Etikett NO"
      },
      "placeholder": "Placeholder po polsku",
      "placeholders": {
        "pl": "Placeholder PL",
        "en": "Placeholder EN",
        "de": "Platzhalter DE",
        "nl": "Placeholder NL",
        "ru": "Заполнитель RU",
        "uk": "Заповнювач UK",
        "pt": "Espaço reservado PT",
        "it": "Segnaposto IT",
        "es": "Marcador ES",
        "fr": "Espace réservé FR",
        "sv": "Platshållare SV",
        "no": "Plassholder NO"
      },
      "required": true,
      "options": ["opcja1", "opcja2"],
      "purpose": "Jak AI ma wykorzystać to pole w interpretacji",
      "validation": {
        "minLength": 10,
        "maxLength": 500,
        "pattern": null,
        "patternMessage": null,
        "minDate": null,
        "maxDate": null
      }
    }
  ],
  "suggestions": ["sugestia 1", "sugestia 2"]
}`;

interface GenerateRequest {
  mode: 'generate' | 'validate' | 'enhance' | 'suggest_positions';
  spreadName?: string;
  spreadDescription?: string;
  category?: string;
  existingFields?: unknown[];
  fieldCount?: string;
  description?: string;
}

interface ValidationResult {
  valid: boolean;
  errors: string[];
  warnings: string[];
  suggestions: string[];
}

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const OPENAI_API_KEY = Deno.env.get("OPENAI_API_KEY");
    if (!OPENAI_API_KEY) {
      console.error("OPENAI_API_KEY is not configured");
      return new Response(
        JSON.stringify({ error: "API key not configured" }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const body: GenerateRequest = await req.json();
    const { mode, spreadName, spreadDescription, category, existingFields, fieldCount, description } = body;

    console.log(`generate-custom-fields called with mode: ${mode}`);

    let userPrompt = '';

    switch (mode) {
      case 'generate':
        userPrompt = `Wygeneruj custom fields dla rozkładu tarota.

Nazwa rozkładu: ${spreadName || 'Nieokreślona'}
Opis rozkładu: ${spreadDescription || 'Brak opisu'}
Opis użytkownika: ${description || 'Brak dodatkowego opisu'}
Oczekiwana liczba pól: ${fieldCount || '2-3'}

Wygeneruj pola, które będą pomocne dla tego rozkładu i pozwolą AI na lepszą interpretację.`;
        break;

      case 'validate':
        userPrompt = `Zwaliduj poniższy schemat custom fields dla rozkładu tarota i zasugeruj poprawki.

Istniejące pola:
${JSON.stringify(existingFields, null, 2)}

Sprawdź:
1. Czy typy pól są odpowiednie
2. Czy labele są jasne i pomocne
3. Czy placeholdery są użyteczne
4. Czy purpose jest dobrze opisany
5. Czy walidacja ma sens
6. Czy są wszystkie tłumaczenia

Zwróć:
- valid: true/false
- errors: lista błędów (problemy do naprawienia)
- warnings: lista ostrzeżeń (sugestie)
- suggestions: propozycje ulepszeń
- fields: poprawione pola (jeśli były błędy)`;
        break;

      case 'enhance':
        userPrompt = `Ulepsz istniejące custom fields - dodaj brakujące tłumaczenia i popraw opisy.

Istniejące pola:
${JSON.stringify(existingFields, null, 2)}

Kontekst rozkładu: ${spreadName || 'Nieokreślony'} - ${spreadDescription || 'Brak opisu'}

Uzupełnij:
1. Brakujące tłumaczenia labels na wszystkie 12 języków
2. Brakujące tłumaczenia placeholders
3. Popraw purpose jeśli jest zbyt ogólnikowy
4. Dodaj sensowne reguły walidacji jeśli brakuje`;
        break;

      case 'suggest_positions':
        userPrompt = `Zasugeruj kompletną strukturę dla szablonu rozkładu tarota.

Nazwa rozkładu: ${spreadName || 'Nieokreślona'}
Opis rozkładu: ${spreadDescription || 'Brak opisu'}
Kategoria: ${category || 'Ogólne'}

Zasugeruj:
1. Optymalną liczbę kart (1-12)
2. Tytuł i opis każdej pozycji karty (wielojęzycznie: pl, en, de, nl, ru, uk, pt, it, es, fr, sv, no)
3. 2-4 custom fields które wzbogacą interpretację
4. Tagi dla szablonu (3-5 tagów)
5. Poziom trudności

FORMAT JSON:
{
  "cardCount": 3,
  "positions": [
    {
      "index": 1,
      "title": "Tytuł pozycji",
      "description": "Opis znaczenia tej pozycji",
      "titles": {
        "pl": "Tytuł PL", "en": "Title EN", "de": "Titel DE", 
        "nl": "Titel NL", "ru": "Название RU", "uk": "Назва UK",
        "pt": "Título PT", "it": "Titolo IT", "es": "Título ES",
        "fr": "Titre FR", "sv": "Titel SV", "no": "Tittel NO"
      },
      "descriptions": {
        "pl": "Opis PL", "en": "Description EN", ...
      }
    }
  ],
  "customFields": [...],
  "tags": ["miłość", "relacje", "serce"],
  "difficulty": "beginner",
  "estimatedTime": "5-10 min"
}`;
        break;

      default:
        return new Response(
          JSON.stringify({ error: `Unknown mode: ${mode}` }),
          { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
    }

    console.log("Calling Lovable AI Gateway...");

    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${OPENAI_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "gpt-5.2",
        messages: [
          { role: "system", content: FIELDS_GENERATOR_PROMPT },
          { role: "user", content: userPrompt }
        ],
        temperature: 0.7,
        max_tokens: 4000,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error(`AI gateway error: ${response.status} - ${errorText}`);
      
      if (response.status === 429) {
        return new Response(
          JSON.stringify({ error: "Rate limits exceeded, please try again later." }),
          { status: 429, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
      if (response.status === 402) {
        return new Response(
          JSON.stringify({ error: "Payment required, please add funds." }),
          { status: 402, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
      
      return new Response(
        JSON.stringify({ error: "AI gateway error" }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const aiResponse = await response.json();
    const content = aiResponse.choices?.[0]?.message?.content;

    if (!content) {
      console.error("No content in AI response");
      return new Response(
        JSON.stringify({ error: "No response from AI" }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    console.log("AI response received, parsing JSON...");

    // Parse the JSON response - handle potential markdown code blocks
    let cleanedContent = content.trim();
    if (cleanedContent.startsWith('```json')) {
      cleanedContent = cleanedContent.slice(7);
    } else if (cleanedContent.startsWith('```')) {
      cleanedContent = cleanedContent.slice(3);
    }
    if (cleanedContent.endsWith('```')) {
      cleanedContent = cleanedContent.slice(0, -3);
    }
    cleanedContent = cleanedContent.trim();

    let parsedResult;
    try {
      parsedResult = JSON.parse(cleanedContent);
    } catch (parseError) {
      console.error("Failed to parse AI response as JSON:", parseError);
      console.log("Raw content:", content);
      return new Response(
        JSON.stringify({ error: "Failed to parse AI response", rawContent: content }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // For validate mode, return validation result
    if (mode === 'validate') {
      const validationResult: ValidationResult = {
        valid: parsedResult.valid ?? true,
        errors: parsedResult.errors || [],
        warnings: parsedResult.warnings || [],
        suggestions: parsedResult.suggestions || []
      };

      return new Response(
        JSON.stringify({
          ...validationResult,
          fields: parsedResult.fields || existingFields
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // For suggest_positions mode, return complete template structure
    if (mode === 'suggest_positions') {
      return new Response(
        JSON.stringify({
          cardCount: parsedResult.cardCount || 3,
          positions: parsedResult.positions || [],
          customFields: parsedResult.customFields || parsedResult.fields || [],
          tags: parsedResult.tags || [],
          difficulty: parsedResult.difficulty || 'beginner',
          estimatedTime: parsedResult.estimatedTime || '5-10 min'
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // For generate and enhance modes, return fields
    return new Response(
      JSON.stringify({
        fields: parsedResult.fields || [],
        suggestions: parsedResult.suggestions || []
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error("Error in generate-custom-fields:", error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : "Unknown error" }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
