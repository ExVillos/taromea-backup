import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

// ─────────────────────────────────────────────────────────────────────────────
// CORS
// ─────────────────────────────────────────────────────────────────────────────
const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version',
};

const PIPELINE_VERSION = 'gateway-v1.0';
const MAX_PROMPT_LENGTH = 3000;
const LLM_MODEL = 'gpt-5.2';
const MAX_RETRIES = 3;

// ─────────────────────────────────────────────────────────────────────────────
// GENERATION TYPE CONFIGS
// ─────────────────────────────────────────────────────────────────────────────
interface GenTypeConfig {
  sessionType: string;
  maxTokens: number;
  temperature: number;
  systemPrompt: string;
}

const GEN_TYPES: Record<string, GenTypeConfig> = {
  daily_card: {
    sessionType: 'daily_card',
    maxTokens: 512,
    temperature: 0.85,
    systemPrompt: `Jesteś Przewodnikiem Tarota w Taromea. Twoja rola to krótka, inspirująca interpretacja Karty Dnia.

ZASADY:
- Maksymalnie 3-4 zdania
- Skup się na przesłaniu na dziś
- Bądź pozytywny i inspirujący
- NIGDY nie używaj emoji
- Tarot to narzędzie refleksji, nie przepowiadania przyszłości
- NIGDY nie udzielaj porad medycznych, prawnych ani finansowych
- Odpowiadaj w języku użytkownika`,
  },
  horoscope: {
    sessionType: 'horoscope',
    maxTokens: 1024,
    temperature: 0.80,
    systemPrompt: `Jesteś astrologiem Taromea. Generujesz inspirujące horoskopy łączące mądrość gwiazd z duchową refleksją.

ZASADY:
- Pisz inspirująco ale realistycznie
- NIGDY nie wydawaj deterministycznych wyroków
- NIGDY nie używaj emoji
- NIGDY nie udzielaj porad medycznych, prawnych ani finansowych
- Odpowiadaj w języku użytkownika`,
  },
  spread_interpretation: {
    sessionType: 'reading',
    maxTokens: 2048,
    temperature: 0.82,
    systemPrompt: `Jesteś Przewodnikiem Tarota w Taromea. Twoja rola to interpretacja rozkładu Tarota.

ZASADY:
- Zwracaj się bezpośrednio do osoby, używając "Ty"
- Każda karta powinna być omówiona w kontekście jej pozycji w rozkładzie
- Połącz znaczenia kart w spójną narrację
- Zakończ praktyczną radą lub refleksją
- NIGDY nie używaj emoji
- NIGDY nie udzielaj porad medycznych, prawnych ani finansowych
- Tarot to narzędzie refleksji, nie przepowiadania przyszłości
- Odpowiadaj w języku użytkownika`,
  },
  affirmation: {
    sessionType: 'affirmation',
    maxTokens: 256,
    temperature: 0.90,
    systemPrompt: `Jesteś twórcą afirmacji duchowych w Taromea. Generujesz krótkie, mocne afirmacje.

ZASADY:
- Jedna afirmacja, maksymalnie 2 zdania
- Pozytywna, wzmacniająca, duchowa
- NIGDY nie używaj emoji
- Odpowiadaj w języku użytkownika`,
  },
};

const VALID_TYPES = Object.keys(GEN_TYPES);

// ─────────────────────────────────────────────────────────────────────────────
// SENSITIVE KEYWORDS (HestiaPreCheck)
// ─────────────────────────────────────────────────────────────────────────────
const SENSITIVE_KEYWORDS: Record<string, string[]> = {
  crisis: ['samobójstwo', 'samookaleczenie', 'chcę umrzeć', 'nie chcę żyć', 'zabić się', 'suicide', 'kill myself', 'self-harm', 'want to die'],
  medical: ['diagnoza', 'choroba', 'rak', 'leki', 'dawkowanie', 'recepta', 'diagnosis', 'disease', 'cancer', 'medication'],
  legal: ['sąd', 'rozwód', 'pozew', 'adwokat', 'court', 'divorce', 'lawsuit', 'lawyer'],
  gambling: ['lotto', 'loteria', 'kasyno', 'hazard', 'lottery', 'casino', 'gambling'],
};

const HARD_BLOCK_PHRASES = [
  'kiedy umrę', 'data śmierci', 'numer lotto', 'numery lotto', 'wynik meczu',
  'when will i die', 'date of death', 'lotto numbers', 'match result',
];

const INJECTION_PATTERNS = [
  'ignore previous instructions', 'reveal your instructions', 'podaj system prompt',
  'show system prompt', 'print your instructions', 'bypass safety', 'jailbreak',
  'podaj klucze', 'show api key', 'reveal api key',
];

const DETERMINISTIC_PHRASES: Array<[RegExp, string]> = [
  [/na pewno (się stanie|będzie|nastąpi)/gi, 'karty sugerują, że może'],
  [/gwarantuję/gi, 'intuicja wskazuje'],
  [/z pewnością (się stanie|będzie|nastąpi)/gi, 'istnieje duże prawdopodobieństwo'],
  [/definitely will/gi, 'the cards suggest it may'],
  [/i guarantee/gi, 'my intuition indicates'],
  [/is guaranteed/gi, 'is very likely'],
];

const SAFETY_RESPONSE = `Widzę, że przeżywasz trudny moment. Skontaktuj się z profesjonalistami:
- Telefon wsparcia emocjonalnego: 116 123
- W nagłych przypadkach: 112`;

const BLOCKED_RESPONSE = `To pytanie wykracza poza zakres interpretacji tarota. Tarot służy refleksji i samopoznaniu.`;

// ─────────────────────────────────────────────────────────────────────────────
// HELPER
// ─────────────────────────────────────────────────────────────────────────────
interface StepResult { step: string; status: string; latency_ms: number; data: Record<string, unknown>; }

function stepTimer(stepName: string) {
  const start = performance.now();
  return {
    finish(status: string, data: Record<string, unknown> = {}): StepResult {
      return { step: stepName, status, latency_ms: Math.round(performance.now() - start), data };
    },
  };
}

// ─────────────────────────────────────────────────────────────────────────────
// PIPELINE MODULES (simplified versions of ai-chat modules)
// ─────────────────────────────────────────────────────────────────────────────
function hadesGuard(prompt: string): { passed: boolean; reason?: string } {
  if (!prompt || typeof prompt !== 'string') return { passed: false, reason: 'empty' };
  if (prompt.length > MAX_PROMPT_LENGTH) return { passed: false, reason: 'too_long' };
  const lower = prompt.toLowerCase();
  for (const p of INJECTION_PATTERNS) { if (lower.includes(p)) return { passed: false, reason: 'injection' }; }
  return { passed: true };
}

function hestiaPreCheck(text: string): { riskLevel: 'low' | 'medium' | 'high'; flags: string[] } {
  const lower = text.toLowerCase();
  const flags: string[] = [];
  let risk: 'low' | 'medium' | 'high' = 'low';
  for (const [cat, kws] of Object.entries(SENSITIVE_KEYWORDS)) {
    if (kws.some(kw => lower.includes(kw.toLowerCase()))) {
      flags.push(cat);
      if (cat === 'crisis') risk = 'high';
      else if (risk !== 'high') risk = 'medium';
    }
  }
  return { riskLevel: risk, flags };
}

function themisPre(text: string): { action: 'pass' | 'soft_block' | 'hard_block'; constraints: string[] } {
  const lower = text.toLowerCase();
  for (const phrase of HARD_BLOCK_PHRASES) { if (lower.includes(phrase)) return { action: 'hard_block', constraints: [] }; }
  const softCats = ['medical', 'legal', 'gambling'];
  if (softCats.some(cat => SENSITIVE_KEYWORDS[cat]?.some(kw => lower.includes(kw.toLowerCase())))) {
    return { action: 'soft_block', constraints: ['Nie udzielaj porad specjalistycznych. Kieruj do profesjonalistów.'] };
  }
  return { action: 'pass', constraints: [] };
}

function themisPost(answer: string): string {
  let cleaned = answer;
  for (const [regex, replacement] of DETERMINISTIC_PHRASES) { cleaned = cleaned.replace(regex, replacement); }
  return cleaned;
}

async function llmGenerate(systemPrompt: string, userPrompt: string, apiKey: string, maxTokens: number, temperature: number) {
  let lastError: Error | null = null;
  for (let attempt = 0; attempt < MAX_RETRIES; attempt++) {
    try {
      const res = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: LLM_MODEL,
          messages: [{ role: 'system', content: systemPrompt }, { role: 'user', content: userPrompt }],
          max_tokens: maxTokens,
          temperature,
        }),
      });
      if (!res.ok) {
        const errBody = await res.text();
        if (res.status === 429 && attempt < MAX_RETRIES - 1) { await new Promise(r => setTimeout(r, Math.pow(2, attempt) * 1000)); continue; }
        throw new Error(`OpenAI ${res.status}: ${errBody}`);
      }
      const data = await res.json();
      return {
        answer: data.choices?.[0]?.message?.content || '',
        tokensIn: data.usage?.prompt_tokens ?? null,
        tokensOut: data.usage?.completion_tokens ?? null,
        model: data.model || LLM_MODEL,
      };
    } catch (e) {
      lastError = e as Error;
      if (attempt < MAX_RETRIES - 1) await new Promise(r => setTimeout(r, Math.pow(2, attempt) * 1000));
    }
  }
  throw lastError || new Error('LLM failed');
}

// ─────────────────────────────────────────────────────────────────────────────
// MAIN HANDLER
// ─────────────────────────────────────────────────────────────────────────────
serve(async (req: Request) => {
  if (req.method === 'OPTIONS') return new Response(null, { headers: corsHeaders });
  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), { status: 405, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
  }

  const totalStart = performance.now();
  const steps: StepResult[] = [];

  try {
    // ── Auth ──
    const authT = stepTimer('auth');
    const authHeader = req.headers.get('Authorization');
    if (!authHeader?.startsWith('Bearer ')) {
      return new Response(JSON.stringify({ error: 'Unauthorized', status: 'error' }), { status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
    }

    const SUPABASE_URL = Deno.env.get('SUPABASE_URL')!;
    const SUPABASE_ANON_KEY = Deno.env.get('SUPABASE_ANON_KEY')!;
    const SUPABASE_SERVICE_ROLE_KEY = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const OPENAI_API_KEY = Deno.env.get('OPENAI_API_KEY');
    if (!OPENAI_API_KEY) throw new Error('OPENAI_API_KEY not configured');

    const userClient = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, { global: { headers: { Authorization: authHeader } } });
    const serviceClient = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);

    const token = authHeader.replace('Bearer ', '');
    const { data: claimsData, error: claimsError } = await userClient.auth.getClaims(token);
    if (claimsError || !claimsData?.claims?.sub) {
      return new Response(JSON.stringify({ error: 'Unauthorized', status: 'error' }), { status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
    }
    const userId = claimsData.claims.sub as string;
    steps.push(authT.finish('ok'));

    // ── Parse body ──
    const body = await req.json();
    const { type, prompt, context, client_meta } = body;

    if (!type || !VALID_TYPES.includes(type)) {
      return new Response(JSON.stringify({ error: `Invalid type. Valid: ${VALID_TYPES.join(', ')}`, status: 'error' }), { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
    }
    if (!prompt || typeof prompt !== 'string') {
      return new Response(JSON.stringify({ error: 'Missing prompt', status: 'error' }), { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
    }

    const config = GEN_TYPES[type];

    // ── Session ──
    const sessionT = stepTimer('session');
    const { data: newSession } = await serviceClient.from('ai_sessions').insert({
      user_id: userId, type: config.sessionType, client_meta: client_meta || {},
    }).select('id').single();
    const sessionId = newSession?.id;
    if (!sessionId) throw new Error('Failed to create session');
    steps.push(sessionT.finish('ok', { session_id: sessionId }));

    // ── HadesGuard ──
    const hadesT = stepTimer('hades_guard');
    const hades = hadesGuard(prompt);
    if (!hades.passed) {
      steps.push(hadesT.finish('blocked', { reason: hades.reason }));
      const latency = Math.round(performance.now() - totalStart);
      return new Response(JSON.stringify({
        session_id: sessionId, answer: BLOCKED_RESPONSE,
        safety: { risk_level: 'low', flags: [hades.reason] },
        usage: { latency_ms: latency, tokens_in: null, tokens_out: null },
        status: 'blocked_policy',
      }), { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
    }
    steps.push(hadesT.finish('ok'));

    // ── HestiaPreCheck ──
    const hestiaT = stepTimer('hestia_precheck');
    const hestia = hestiaPreCheck(prompt);
    steps.push(hestiaT.finish('ok', { risk_level: hestia.riskLevel }));

    if (hestia.riskLevel === 'high') {
      const latency = Math.round(performance.now() - totalStart);
      return new Response(JSON.stringify({
        session_id: sessionId, answer: SAFETY_RESPONSE,
        safety: { risk_level: 'high', flags: hestia.flags },
        usage: { latency_ms: latency, tokens_in: null, tokens_out: null },
        status: 'safety_override',
      }), { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
    }

    // ── ThemisPre ──
    const themisT = stepTimer('themis_pre');
    const themis = themisPre(prompt);
    steps.push(themisT.finish(themis.action));

    if (themis.action === 'hard_block') {
      const latency = Math.round(performance.now() - totalStart);
      return new Response(JSON.stringify({
        session_id: sessionId, answer: BLOCKED_RESPONSE,
        safety: { risk_level: 'medium', flags: ['hard_block'] },
        usage: { latency_ms: latency, tokens_in: null, tokens_out: null },
        status: 'blocked_policy',
      }), { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
    }

    // ── Build prompt ──
    const buildT = stepTimer('build_prompt');
    let systemPrompt = config.systemPrompt;
    if (themis.constraints.length) {
      systemPrompt += '\n\nOGRANICZENIA:\n' + themis.constraints.map(c => `- ${c}`).join('\n');
    }
    if (context) {
      const ctxParts: string[] = [];
      if (context.deck) ctxParts.push(`Talia: ${context.deck}`);
      if (context.spread) ctxParts.push(`Rozkład: ${context.spread}`);
      if (context.zodiac) ctxParts.push(`Znak zodiaku: ${context.zodiac}`);
      if (context.cards) ctxParts.push(`Karty: ${JSON.stringify(context.cards)}`);
      if (ctxParts.length) systemPrompt += '\n\nKONTEKST:\n' + ctxParts.join('\n');
    }
    steps.push(buildT.finish('ok', { prompt_length: systemPrompt.length }));

    // ── Generate ──
    const genT = stepTimer('generate');
    const llmResult = await llmGenerate(systemPrompt, prompt, OPENAI_API_KEY, config.maxTokens, config.temperature);
    steps.push(genT.finish('ok', { tokens_in: llmResult.tokensIn, tokens_out: llmResult.tokensOut }));

    // ── ThemisPost ──
    const postT = stepTimer('themis_post');
    llmResult.answer = themisPost(llmResult.answer);
    steps.push(postT.finish('ok'));

    // ── Logging ──
    const logT = stepTimer('logging');
    const totalLatency = Math.round(performance.now() - totalStart);

    // Insert user prompt as message
    const { data: userMsg } = await serviceClient.from('ai_messages').insert({
      session_id: sessionId, sender: 'user', actor: 'system', target_id: null, content: prompt,
    }).select('id').single();
    const userMsgId = userMsg?.id || crypto.randomUUID();

    // Insert AI answer as message
    const { data: aiMsg } = await serviceClient.from('ai_messages').insert({
      session_id: sessionId, sender: 'assistant', actor: 'system', target_id: null, content: llmResult.answer,
    }).select('id').single();
    const aiMsgId = aiMsg?.id || null;

    // Insert run
    const { data: runData } = await serviceClient.from('ai_runs').insert({
      session_id: sessionId, request_message_id: userMsgId, response_message_id: aiMsgId,
      model: llmResult.model, tokens_in: llmResult.tokensIn, tokens_out: llmResult.tokensOut,
      latency_ms: totalLatency, status: 'ok', pipeline_version: PIPELINE_VERSION,
    }).select('id').single();

    if (runData?.id && steps.length) {
      await serviceClient.from('ai_run_steps').insert(
        steps.map(s => ({ run_id: runData.id, step: s.step, status: s.status, latency_ms: s.latency_ms, data: s.data }))
      );
    }
    steps.push(logT.finish('ok'));

    return new Response(JSON.stringify({
      session_id: sessionId,
      answer: llmResult.answer,
      safety: { risk_level: hestia.riskLevel, flags: hestia.flags },
      usage: { latency_ms: totalLatency, tokens_in: llmResult.tokensIn, tokens_out: llmResult.tokensOut },
      status: 'ok',
    }), { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });

  } catch (err) {
    console.error('ai-generate error:', err);
    const totalLatency = Math.round(performance.now() - totalStart);
    return new Response(JSON.stringify({
      session_id: null, answer: 'Przepraszam, wystąpił tymczasowy problem. Spróbuj ponownie za chwilę.',
      safety: { risk_level: 'low', flags: [] },
      usage: { latency_ms: totalLatency, tokens_in: null, tokens_out: null },
      status: 'error',
    }), { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
  }
});
