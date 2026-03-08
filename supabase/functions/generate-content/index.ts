import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

// Rate limiting constants
const MAX_REQUESTS_PER_HOUR = 30; // Max AI content generation requests per user per hour
const MAX_REQUESTS_PER_DAY = 100; // Max AI content generation requests per user per day
const RATE_LIMIT_WINDOW_HOUR = 60 * 60 * 1000; // 1 hour in ms
const RATE_LIMIT_WINDOW_DAY = 24 * 60 * 60 * 1000; // 24 hours in ms

// Input validation limits
const MAX_KEYWORDS = 20;
const MAX_KEYWORD_LENGTH = 100;
const MAX_TOPIC_LENGTH = 500;
const MAX_TITLE_LENGTH = 300;
const MAX_CONTENT_LENGTH = 50000;
const MAX_INSTRUCTION_LENGTH = 1000;
const MAX_TARGET_LANGUAGES = 10;
const ALLOWED_CONTENT_TYPES = ['article', 'guide', 'tutorial', 'news'];
const ALLOWED_LANGUAGES = ['pl', 'en', 'de', 'es', 'fr', 'it', 'nl', 'no', 'pt', 'ru', 'sv', 'uk'];

interface ContentGenerationRequest {
  action: 'suggest_titles' | 'generate_excerpt' | 'generate_draft' | 'suggest_tags' | 'translate' | 'improve';
  keywords?: string[];
  topic?: string;
  title?: string;
  contentType?: string;
  existingContent?: string | { title?: string; excerpt?: string; content?: string };
  sourceLanguage?: string;
  targetLanguages?: string[];
  instruction?: string;
  language?: string;
}

// Input sanitization helper - removes potential prompt injection attempts
function sanitizeInput(input: string, maxLength: number): string {
  if (!input || typeof input !== 'string') return '';
  // Remove control characters and limit length
  return input
    .replace(/[\x00-\x1F\x7F]/g, '') // Remove control characters
    .substring(0, maxLength)
    .trim();
}

// Validate and sanitize array of strings
function sanitizeKeywords(keywords: unknown): string[] {
  if (!Array.isArray(keywords)) return [];
  return keywords
    .filter((k): k is string => typeof k === 'string')
    .slice(0, MAX_KEYWORDS)
    .map(k => sanitizeInput(k, MAX_KEYWORD_LENGTH))
    .filter(k => k.length > 0);
}

// Validate content type against whitelist
function validateContentType(contentType: unknown): string {
  if (typeof contentType !== 'string') return 'article';
  return ALLOWED_CONTENT_TYPES.includes(contentType) ? contentType : 'article';
}

// Validate language against whitelist
function validateLanguage(language: unknown): string {
  if (typeof language !== 'string') return 'pl';
  return ALLOWED_LANGUAGES.includes(language) ? language : 'pl';
}

// Validate target languages
function validateTargetLanguages(languages: unknown): string[] {
  if (!Array.isArray(languages)) return ['en'];
  return languages
    .filter((l): l is string => typeof l === 'string' && ALLOWED_LANGUAGES.includes(l))
    .slice(0, MAX_TARGET_LANGUAGES);
}

const LOVABLE_API_URL = 'https://api.lovable.dev/api/v1/chat';

async function callLovableAI(systemPrompt: string, userPrompt: string): Promise<string> {
  const apiKey = Deno.env.get('LOVABLE_API_KEY');
  if (!apiKey) {
    throw new Error('LOVABLE_API_KEY not configured');
  }

  const response = await fetch(LOVABLE_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`,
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
    const errorText = await response.text();
    console.error('Lovable AI error:', errorText);
    throw new Error(`AI request failed: ${response.status}`);
  }

  const data = await response.json();
  return data.choices?.[0]?.message?.content || '';
}

async function suggestTitles(keywords: string[], contentType: string, language: string) {
  const systemPrompt = `Jesteś ekspertem od tworzenia angażujących tytułów dla treści związanych z tarotem, duchowością i rozwojem osobistym. 
Generujesz tytuły w języku: ${language === 'pl' ? 'polskim' : language === 'en' ? 'angielskim' : language}.
Odpowiadasz TYLKO w formacie JSON.`;

  const userPrompt = `Wygeneruj 5 sugestii tytułów dla ${contentType === 'article' ? 'artykułu' : contentType === 'guide' ? 'poradnika' : 'treści'} 
na podstawie słów kluczowych: ${keywords.join(', ')}.

Odpowiedz w formacie JSON:
{
  "suggestions": [
    {
      "title": "Tytuł",
      "excerpt": "Krótki opis 1-2 zdania",
      "keywords": ["słowo1", "słowo2"]
    }
  ]
}`;

  const result = await callLovableAI(systemPrompt, userPrompt);
  
  try {
    const jsonMatch = result.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }
  } catch (e) {
    console.error('Failed to parse AI response:', e);
  }
  
  return { suggestions: [] };
}

async function generateExcerpt(title: string, contentType: string, language: string) {
  const systemPrompt = `Jesteś ekspertem od tworzenia angażujących opisów dla treści związanych z tarotem i duchowością.
Generujesz treści w języku: ${language === 'pl' ? 'polskim' : language === 'en' ? 'angielskim' : language}.`;

  const userPrompt = `Napisz krótki, angażujący opis (2-3 zdania, max 160 znaków) dla ${contentType === 'article' ? 'artykułu' : contentType === 'guide' ? 'poradnika' : 'treści'} 
o tytule: "${title}".

Opis powinien zachęcać do przeczytania i być przyjazny SEO.
Odpowiedz TYLKO opisem, bez dodatkowego tekstu.`;

  return await callLovableAI(systemPrompt, userPrompt);
}

async function generateDraft(topic: string, contentType: string, keywords: string[], language: string) {
  const systemPrompt = `Jesteś ekspertem od tworzenia treści związanych z tarotem, astrologią i duchowością.
Piszesz w języku: ${language === 'pl' ? 'polskim' : language === 'en' ? 'angielskim' : language}.
Tworzysz angażujące, wartościowe treści z odpowiednim formatowaniem HTML.
Odpowiadasz TYLKO w formacie JSON.`;

  const userPrompt = `Wygeneruj szkic ${contentType === 'article' ? 'artykułu' : contentType === 'guide' ? 'poradnika' : 'treści'} 
na temat: "${topic}"
Słowa kluczowe: ${keywords.join(', ')}

Odpowiedz w formacie JSON:
{
  "draft": {
    "title": "Tytuł",
    "excerpt": "Krótki opis 1-2 zdania",
    "content": "<h2>Nagłówek</h2><p>Treść...</p>",
    "suggestedTags": ["tag1", "tag2"]
  }
}

Treść powinna zawierać:
- Wstęp
- 3-4 sekcje z nagłówkami H2
- Praktyczne wskazówki
- Podsumowanie

Użyj tagów HTML: h2, h3, p, ul, li, strong, em.`;

  const result = await callLovableAI(systemPrompt, userPrompt);
  
  try {
    const jsonMatch = result.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }
  } catch (e) {
    console.error('Failed to parse AI response:', e);
  }
  
  return { draft: null };
}

async function suggestTags(title: string, content: string, language: string) {
  const systemPrompt = `Jesteś ekspertem SEO specjalizującym się w treściach o tarocie i duchowości.
Odpowiadasz TYLKO w formacie JSON.`;

  const userPrompt = `Na podstawie tytułu i treści, zaproponuj 5-8 odpowiednich tagów w języku ${language === 'pl' ? 'polskim' : language === 'en' ? 'angielskim' : language}.

Tytuł: "${title}"
Treść (fragment): "${content.substring(0, 500)}..."

Odpowiedz w formacie JSON:
{
  "tags": ["tag1", "tag2", "tag3"]
}`;

  const result = await callLovableAI(systemPrompt, userPrompt);
  
  try {
    const jsonMatch = result.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }
  } catch (e) {
    console.error('Failed to parse AI response:', e);
  }
  
  return { tags: [] };
}

async function translateContent(
  content: { title?: string; excerpt?: string; content?: string },
  sourceLanguage: string,
  targetLanguages: string[]
) {
  const systemPrompt = `Jesteś profesjonalnym tłumaczem specjalizującym się w treściach duchowych i ezoterycznych.
Zachowujesz formatowanie HTML i ton oryginalnego tekstu.
Odpowiadasz TYLKO w formacie JSON.`;

  const userPrompt = `Przetłumacz poniższe treści z języka ${sourceLanguage} na języki: ${targetLanguages.join(', ')}.

Tytuł: "${content.title || ''}"
Opis: "${content.excerpt || ''}"
Treść: "${content.content || ''}"

Odpowiedz w formacie JSON:
{
  "translations": {
    "title": { "${targetLanguages[0]}": "...", "${targetLanguages[1] || ''}": "..." },
    "excerpt": { "${targetLanguages[0]}": "...", "${targetLanguages[1] || ''}": "..." },
    "content": { "${targetLanguages[0]}": "...", "${targetLanguages[1] || ''}": "..." }
  }
}`;

  const result = await callLovableAI(systemPrompt, userPrompt);
  
  try {
    const jsonMatch = result.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }
  } catch (e) {
    console.error('Failed to parse AI response:', e);
  }
  
  return { translations: null };
}

async function improveContent(content: string, instruction: string, language: string) {
  const systemPrompt = `Jesteś redaktorem treści specjalizującym się w artykułach o tarocie i duchowości.
Zachowujesz formatowanie HTML i styl oryginalnego tekstu.`;

  const userPrompt = `Popraw poniższą treść zgodnie z instrukcją: "${instruction}"

Treść:
${content}

Odpowiedz TYLKO poprawioną treścią, bez dodatkowych komentarzy.`;

  return await callLovableAI(systemPrompt, userPrompt);
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_ANON_KEY') ?? '',
      { global: { headers: { Authorization: req.headers.get('Authorization')! } } }
    );

    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) {
      return new Response(
        JSON.stringify({ error: 'Unauthorized' }),
        { status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Rate limiting check
    const supabaseUrl = Deno.env.get('SUPABASE_URL');
    const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
    if (supabaseUrl && supabaseServiceKey) {
      const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey);
      
      const oneHourAgo = new Date(Date.now() - RATE_LIMIT_WINDOW_HOUR).toISOString();
      const oneDayAgo = new Date(Date.now() - RATE_LIMIT_WINDOW_DAY).toISOString();
      
      // Check hourly rate limit by counting recent CMS content created by user
      const { count: hourlyCount, error: hourlyError } = await supabaseAdmin
        .from('cms_content')
        .select('id', { count: 'exact', head: true })
        .eq('created_by', user.id)
        .gte('created_at', oneHourAgo);
      
      if (!hourlyError && hourlyCount !== null && hourlyCount >= MAX_REQUESTS_PER_HOUR) {
        console.warn(`Rate limit exceeded (hourly) for user ${user.id}: ${hourlyCount} requests`);
        return new Response(JSON.stringify({ 
          error: 'Zbyt wiele zapytań. Limit to 30 na godzinę. Spróbuj ponownie później.',
          errorCode: 'rate_limit_hourly',
          retryAfter: 3600
        }), { 
          status: 429, 
          headers: { 
            ...corsHeaders, 
            'Content-Type': 'application/json',
            'Retry-After': '3600'
          } 
        });
      }
      
      // Check daily rate limit
      const { count: dailyCount, error: dailyError } = await supabaseAdmin
        .from('cms_content')
        .select('id', { count: 'exact', head: true })
        .eq('created_by', user.id)
        .gte('created_at', oneDayAgo);
      
      if (!dailyError && dailyCount !== null && dailyCount >= MAX_REQUESTS_PER_DAY) {
        console.warn(`Rate limit exceeded (daily) for user ${user.id}: ${dailyCount} requests`);
        return new Response(JSON.stringify({ 
          error: 'Osiągnięto dzienny limit zapytań (100). Spróbuj ponownie jutro.',
          errorCode: 'rate_limit_daily',
          retryAfter: 86400
        }), { 
          status: 429, 
          headers: { 
            ...corsHeaders, 
            'Content-Type': 'application/json',
            'Retry-After': '86400'
          } 
        });
      }
      
      console.log(`Rate limit check passed for ${user.id}: ${hourlyCount || 0}/hr, ${dailyCount || 0}/day`);
    }

    const body: ContentGenerationRequest = await req.json();
    console.log('Content generation request:', body.action);

    // Validate action
    const validActions = ['suggest_titles', 'generate_excerpt', 'generate_draft', 'suggest_tags', 'translate', 'improve'];
    if (!validActions.includes(body.action)) {
      return new Response(
        JSON.stringify({ error: 'Invalid action' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Sanitize all inputs
    const sanitizedKeywords = sanitizeKeywords(body.keywords);
    const sanitizedTopic = sanitizeInput(body.topic || '', MAX_TOPIC_LENGTH);
    const sanitizedTitle = sanitizeInput(body.title || '', MAX_TITLE_LENGTH);
    const sanitizedContentType = validateContentType(body.contentType);
    const sanitizedLanguage = validateLanguage(body.language);
    const sanitizedInstruction = sanitizeInput(body.instruction || '', MAX_INSTRUCTION_LENGTH);
    const sanitizedSourceLanguage = validateLanguage(body.sourceLanguage);
    const sanitizedTargetLanguages = validateTargetLanguages(body.targetLanguages);

    // Sanitize existing content
    let sanitizedExistingContent: string | { title?: string; excerpt?: string; content?: string } = '';
    if (typeof body.existingContent === 'string') {
      sanitizedExistingContent = sanitizeInput(body.existingContent, MAX_CONTENT_LENGTH);
    } else if (body.existingContent && typeof body.existingContent === 'object') {
      sanitizedExistingContent = {
        title: sanitizeInput(body.existingContent.title || '', MAX_TITLE_LENGTH),
        excerpt: sanitizeInput(body.existingContent.excerpt || '', MAX_CONTENT_LENGTH),
        content: sanitizeInput(body.existingContent.content || '', MAX_CONTENT_LENGTH),
      };
    }

    let result;

    switch (body.action) {
      case 'suggest_titles':
        if (sanitizedKeywords.length === 0) {
          return new Response(
            JSON.stringify({ error: 'At least one keyword is required' }),
            { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
          );
        }
        result = await suggestTitles(
          sanitizedKeywords,
          sanitizedContentType,
          sanitizedLanguage
        );
        break;

      case 'generate_excerpt':
        if (!sanitizedTitle) {
          return new Response(
            JSON.stringify({ error: 'Title is required' }),
            { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
          );
        }
        const excerpt = await generateExcerpt(
          sanitizedTitle,
          sanitizedContentType,
          sanitizedLanguage
        );
        result = { excerpt };
        break;

      case 'generate_draft':
        if (!sanitizedTopic) {
          return new Response(
            JSON.stringify({ error: 'Topic is required' }),
            { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
          );
        }
        result = await generateDraft(
          sanitizedTopic,
          sanitizedContentType,
          sanitizedKeywords,
          sanitizedLanguage
        );
        break;

      case 'suggest_tags':
        if (!sanitizedTitle) {
          return new Response(
            JSON.stringify({ error: 'Title is required' }),
            { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
          );
        }
        result = await suggestTags(
          sanitizedTitle,
          typeof sanitizedExistingContent === 'string' ? sanitizedExistingContent : '',
          sanitizedLanguage
        );
        break;

      case 'translate':
        const contentToTranslate = typeof sanitizedExistingContent === 'object' 
          ? sanitizedExistingContent 
          : { content: sanitizedExistingContent };
        if (sanitizedTargetLanguages.length === 0) {
          return new Response(
            JSON.stringify({ error: 'At least one target language is required' }),
            { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
          );
        }
        result = await translateContent(
          contentToTranslate,
          sanitizedSourceLanguage,
          sanitizedTargetLanguages
        );
        break;

      case 'improve':
        if (!sanitizedInstruction) {
          return new Response(
            JSON.stringify({ error: 'Instruction is required' }),
            { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
          );
        }
        const improved = await improveContent(
          typeof sanitizedExistingContent === 'string' ? sanitizedExistingContent : '',
          sanitizedInstruction,
          sanitizedLanguage
        );
        result = { improved };
        break;

      default:
        return new Response(
          JSON.stringify({ error: 'Unknown action' }),
          { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
    }

    return new Response(
      JSON.stringify(result),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error('Error in generate-content:', error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : 'Unknown error' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
