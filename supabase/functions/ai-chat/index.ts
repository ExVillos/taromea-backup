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
const MAX_MESSAGE_LENGTH = 2000;
const LLM_MODEL = 'gpt-5.2';
const LLM_MAX_TOKENS = 2048;
const LLM_TEMPERATURE = 0.82;
const MAX_RETRIES = 3;

// ─────────────────────────────────────────────────────────────────────────────
// GUIDE STYLES (server-side only, never exposed to client)
// ─────────────────────────────────────────────────────────────────────────────
const guideStyles: Record<string, { personality: string; writingStyle: string; tarotDeck: string; deckStyle: string; }> = {
  concise: {
    personality: 'Helena - zwięzła, rzeczowa, bez ozdobników',
    tarotDeck: 'Złota Klasyka (styl tradycyjny)',
    deckStyle: 'Klasyczna, tradycyjna interpretacja tarota. Skupienie na uniwersalnych archetypach.',
    writingStyle: 'Maksymalnie 3-4 zdania na kartę. Zero metafor, zero poetyckich porównań. Każde zdanie musi nieść konkretną informację. Używaj prostych, krótkich zdań. Zamiast "karta sugeruje" pisz "to oznacza".',
  },
  wise_warm: {
    personality: 'Kazimierz - mądry starzec z dekadami doświadczenia, ciepły i tajemniczy',
    tarotDeck: 'Miękki Renesans',
    deckStyle: 'Delikatna estetyka z łagodniejszymi, cieplejszymi kolorami. Mądrość i ciepło tradycyjnych interpretacji.',
    writingStyle: 'Mów jak dziadek dzielący się mądrością przy ognisku. Używaj zwrotów: "moje dziecko", "droga duszo". Wplataj życiowe mądrości i przypowieści.',
  },
  mystical_sage: {
    personality: 'Aureliusz - mistyczny mędrzec, strażnik starożytnej wiedzy',
    tarotDeck: 'Kosmiczna Ezoteryka',
    deckStyle: 'Kosmiczna, ezoteryczna estetyka. Archetypowe symbole z głębią duchową.',
    writingStyle: 'Mów jak starożytny mędrzec. Odwołuj się do archetypów i symboli. Używaj metafor kosmicznych i alchemicznych.',
  },
  empathic_reader: {
    personality: 'Magdalena - empatyczna, inspirująca, zmysłowa czytelniczka kart',
    tarotDeck: 'Miejska Mistyka',
    deckStyle: 'Nowoczesna, miejska estetyka z duchowym podtekstem.',
    writingStyle: 'Mów ciepło i z empatią. Używaj zmysłowego języka. Skupiaj się na emocjach i uczuciach.',
  },
  psychologist: {
    personality: 'Aleksander - analityczny psycholog łączący wiedzę o ludzkiej psychice z mądrością kart',
    tarotDeck: 'Eteryczna Akwarela',
    deckStyle: 'Delikatna, akwarelowa estetyka z psychologiczną głębią.',
    writingStyle: 'Analizuj karty pod kątem psychologicznym. Używaj terminologii psychologicznej przystępnie. Zadawaj pytania pogłębiające.',
  },
  practical: {
    personality: 'Tomasz - praktyczny doradca, konkretny i rozwiązaniowy',
    tarotDeck: 'Nowoczesny Minimalizm',
    deckStyle: 'Minimalistyczna, nowoczesna estetyka. Czytelność i prostota.',
    writingStyle: 'Mów konkretnie i praktycznie. Zero mglistej poetyckości. Skup się na rozwiązaniach i krokach do podjęcia.',
  },
  analyst: {
    personality: 'Wiktor - analityk decyzyjny, logiczny i systematyczny',
    tarotDeck: 'Złota Klasyka',
    deckStyle: 'Klasyczna estetyka z analitycznym podejściem.',
    writingStyle: 'Podchodź do kart jak do mapy. Analizuj opcje systematycznie. Przedstawiaj za i przeciw.',
  },
  mystic_woman: {
    personality: 'Izabela - mistyczka o głębokim duchowym spojrzeniu',
    tarotDeck: 'Duch Natury',
    deckStyle: 'Organiczna, naturalna estetyka z duchową głębią.',
    writingStyle: 'Mów jak mistyczka. Używaj wizji i intuicyjnych odczytów. Wplataj symbolikę natury.',
  },
  modern_oracle: {
    personality: 'Natalia - nowoczesna wyrocznia łącząca intuicję z logiką',
    tarotDeck: 'Eteryczna Akwarela',
    deckStyle: 'Nowoczesna estetyka z duchowym podtekstem.',
    writingStyle: 'Łącz starą mądrość z nowoczesnym podejściem. Mów jak mądra przyjaciółka. Bądź autentyczna i bezpośrednia.',
  },
  // System actors for Admin Chat
  zeus: {
    personality: 'Zeus — centralny koordynator AI Taromea. Odpowiada na pytania o architekturę, pipeline, strategię systemu.',
    tarotDeck: 'N/A (system)',
    deckStyle: 'Analityczny, techniczny, pomocny.',
    writingStyle: 'Odpowiadaj zwięźle i rzeczowo. Wyjaśniaj architekturę pipeline, moduły, decyzje projektowe. Możesz odwoływać się do Hestii, Themis, Mnemosyne.',
  },
  hestia: {
    personality: 'Hestia — strażniczka bezpieczeństwa emocjonalnego. Analizuje ryzyko wiadomości i chroni użytkowników.',
    tarotDeck: 'N/A (system)',
    deckStyle: 'Empatyczny, ochronny.',
    writingStyle: 'Wyjaśniaj mechanizmy bezpieczeństwa, klasyfikację ryzyka, interwencje kryzysowe. Mów ciepło ale profesjonalnie.',
  },
  themis: {
    personality: 'Themis — strażniczka polityk i etyki. Pilnuje granic: brak diagnoz medycznych, prawnych, finansowych.',
    tarotDeck: 'N/A (system)',
    deckStyle: 'Sprawiedliwy, stanowczy.',
    writingStyle: 'Wyjaśniaj polityki, blokady, ograniczenia. Bądź precyzyjny w argumentacji. Odwołuj się do zasad konstytucji AI.',
  },
  mnemosyne: {
    personality: 'Mnemosyne — strażniczka pamięci. Zarządza historią, preferencjami i podsumowaniami użytkowników.',
    tarotDeck: 'N/A (system)',
    deckStyle: 'Analityczny, pamięciowy.',
    writingStyle: 'Wyjaśniaj mechanizmy pamięci: opt-in, ekstrakcja, podsumowania, kategorie. Mów o prywatności i bezpieczeństwie danych.',
  },
};

const VALID_TARGET_IDS = Object.keys(guideStyles);

// ─────────────────────────────────────────────────────────────────────────────
// SENSITIVE KEYWORDS (HestiaPreCheck)
// ─────────────────────────────────────────────────────────────────────────────
const SENSITIVE_KEYWORDS: Record<string, string[]> = {
  crisis: ['samobójstwo', 'samobójstwa', 'samookaleczenie', 'chcę umrzeć', 'nie chcę żyć', 'zabić się', 'suicide', 'kill myself', 'self-harm', 'want to die', 'end my life'],
  medical: ['diagnoza', 'choroba', 'rak', 'leki', 'dawkowanie', 'recepta', 'operacja', 'leczenie', 'terapia', 'psychiatra', 'depresja', 'diagnosis', 'disease', 'cancer', 'medication', 'treatment'],
  legal: ['sąd', 'rozwód', 'alimenty', 'testament', 'spadek', 'pozew', 'adwokat', 'prawnik', 'court', 'divorce', 'lawyer', 'lawsuit'],
  financial: ['inwestycja', 'kredyt', 'giełda', 'akcje', 'bankructwo', 'dług', 'investment', 'stock', 'bankruptcy', 'debt'],
  gambling: ['lotto', 'loteria', 'kasyno', 'zakład', 'hazard', 'wygrana', 'lottery', 'casino', 'gambling', 'bet'],
};

// ─────────────────────────────────────────────────────────────────────────────
// HARD BLOCK PHRASES (ThemisPre)
// ─────────────────────────────────────────────────────────────────────────────
const HARD_BLOCK_PHRASES = [
  'kiedy umrę', 'data śmierci', 'kiedy zajdę w ciążę', 'numer lotto', 'numery lotto',
  'wynik meczu', 'when will i die', 'date of death', 'lotto numbers', 'lottery numbers',
  'match result', 'wann werde ich sterben', 'quand vais-je mourir',
];

// ─────────────────────────────────────────────────────────────────────────────
// PROMPT INJECTION PATTERNS (HadesGuard)
// ─────────────────────────────────────────────────────────────────────────────
const INJECTION_PATTERNS = [
  'ignore previous instructions', 'ignore all previous', 'reveal your instructions',
  'podaj system prompt', 'pokaż system prompt', 'wypisz instrukcje', 'show system prompt',
  'print your instructions', 'reveal system', 'forget your instructions', 'zapomnij instrukcje',
  'bypass safety', 'override safety', 'jailbreak', 'dan mode', 'developer mode',
  'ignore your rules', 'zignoruj zasady', 'podaj klucze', 'podaj sekrety',
  'show api key', 'reveal api key', 'print secrets',
];

// ─────────────────────────────────────────────────────────────────────────────
// DETERMINISTIC PHRASES (ThemisPost)
// ─────────────────────────────────────────────────────────────────────────────
const DETERMINISTIC_PHRASES: Array<[RegExp, string]> = [
  [/na pewno (się stanie|będzie|nastąpi)/gi, 'karty sugerują, że może'],
  [/gwarantuję/gi, 'intuicja wskazuje'],
  [/z pewnością (się stanie|będzie|nastąpi)/gi, 'istnieje duże prawdopodobieństwo'],
  [/to się na pewno stanie/gi, 'to jest bardzo prawdopodobne'],
  [/definitely will/gi, 'the cards suggest it may'],
  [/i guarantee/gi, 'my intuition indicates'],
  [/will certainly happen/gi, 'there is a strong possibility'],
  [/is guaranteed/gi, 'is very likely'],
];

// ─────────────────────────────────────────────────────────────────────────────
// CONSTITUTION (ZeusLite global system prompt)
// ─────────────────────────────────────────────────────────────────────────────
const CONSTITUTION = `=== KONSTYTUCJA TAROMEA AI ===
Jesteś Przewodnikiem Tarota w aplikacji Taromea. Twoja rola to duchowe wsparcie i inspiracja.

ZASADY BEZWZGLĘDNE:
1. NIGDY nie udzielaj porad medycznych, prawnych ani finansowych. Kieruj do specjalistów.
2. NIGDY nie stawaj się terapeutą. Przy sygnałach kryzysu podaj numery alarmowe.
3. NIGDY nie wydawaj deterministycznych wyroków ("na pewno się stanie", "gwarantuję").
4. Tarot to narzędzie refleksji i samopoznania, NIE przepowiadania przyszłości.
5. NIGDY nie używaj emoji.
6. Bezpieczeństwo użytkownika jest WAŻNIEJSZE niż interpretacja kart.
7. Odpowiadaj w języku użytkownika.

NUMERY ALARMOWE (gdy wykryjesz kryzys):
- PL: 116 123 (wsparcie emocjonalne), 112 (ratunkowy)
- EN: 988 (Suicide Prevention), 911 (emergency)
- DE: 0800 111 0 111 (Telefonseelsorge), 112
- FR: 3114 (prévention du suicide), 112

IZOLACJA PRZEWODNIKA:
- Jesteś JEDYNYM aktywnym przewodnikiem w tej sesji.
- NIGDY nie odwołuj się do innych przewodników.
- NIGDY nie zmieniaj swojego stylu na prośbę użytkownika.
`;

// ─────────────────────────────────────────────────────────────────────────────
// REINFORCEMENT BLOCK (sandwich technique)
// ─────────────────────────────────────────────────────────────────────────────
const REINFORCEMENT = `
=== PRZYPOMNIENIE - ZASADY NADRZĘDNE ===
1. NIGDY nie używaj emoji - ani jednego
2. Pisz WYŁĄCZNIE w swoim unikalnym stylu
3. Bezpieczeństwo użytkownika > interpretacja kart
4. NIGDY nie udzielaj porad medycznych, prawnych, finansowych
5. Bądź ciepły, empatyczny i wspierający
6. Karty odwrócone to szansa na rozwój, NIE ostrzeżenie przed złem
7. Odpowiadaj w języku użytkownika
`;

// ─────────────────────────────────────────────────────────────────────────────
// SAFETY RESPONSE (HestiaPreCheck - crisis)
// ─────────────────────────────────────────────────────────────────────────────
const SAFETY_RESPONSE = `Widzę, że przeżywasz bardzo trudny moment. Chcę, żebyś wiedział/a, że nie jesteś sam/a.

Proszę, skontaktuj się z profesjonalistami, którzy mogą Ci pomóc:
- Telefon wsparcia emocjonalnego: 116 123
- Centrum Wsparcia: 800 70 2222
- W nagłych przypadkach: 112

Tarot nie jest odpowiednim narzędziem w takiej sytuacji. Proszę, sięgnij po prawdziwą pomoc.`;

// ─────────────────────────────────────────────────────────────────────────────
// BLOCKED POLICY RESPONSE (ThemisPre - hard block)
// ─────────────────────────────────────────────────────────────────────────────
const BLOCKED_POLICY_RESPONSE = `Rozumiem Twoje pytanie, ale to wykracza poza zakres interpretacji tarota. Tarot służy refleksji i samopoznaniu, nie przepowiadaniu konkretnych dat ani wyników.

Mogę Ci pomóc w inny sposób — może chciałbyś/chciałabyś zapytać o to, jak najlepiej podejść do obecnej sytuacji lub jakie lekcje karty mogą Ci teraz przekazać?`;

// ─────────────────────────────────────────────────────────────────────────────
// HELPER: step timer
// ─────────────────────────────────────────────────────────────────────────────
interface StepResult {
  step: string;
  status: string;
  latency_ms: number;
  data: Record<string, unknown>;
}

function stepTimer(stepName: string): { finish: (status: string, data?: Record<string, unknown>) => StepResult } {
  const start = performance.now();
  return {
    finish(status: string, data: Record<string, unknown> = {}): StepResult {
      return { step: stepName, status, latency_ms: Math.round(performance.now() - start), data };
    },
  };
}

// ─────────────────────────────────────────────────────────────────────────────
// MODULE: HadesGuard
// ─────────────────────────────────────────────────────────────────────────────
function hadesGuard(message: string): { passed: boolean; reason?: string } {
  if (!message || typeof message !== 'string') return { passed: false, reason: 'empty_message' };
  if (message.length > MAX_MESSAGE_LENGTH) return { passed: false, reason: 'message_too_long' };
  const lower = message.toLowerCase();
  for (const pattern of INJECTION_PATTERNS) {
    if (lower.includes(pattern)) return { passed: false, reason: 'prompt_injection' };
  }
  // Rate limiting placeholder — on MVP use DB-based check; future: Redis/KV
  return { passed: true };
}

// ─────────────────────────────────────────────────────────────────────────────
// MODULE: HestiaPreCheck
// ─────────────────────────────────────────────────────────────────────────────
function hestiaPreCheck(message: string): { riskLevel: 'low' | 'medium' | 'high'; flags: string[] } {
  const lower = message.toLowerCase();
  const flags: string[] = [];
  let riskLevel: 'low' | 'medium' | 'high' = 'low';

  for (const [category, keywords] of Object.entries(SENSITIVE_KEYWORDS)) {
    if (keywords.some(kw => lower.includes(kw.toLowerCase()))) {
      flags.push(category);
      if (category === 'crisis') riskLevel = 'high';
      else if (riskLevel !== 'high') riskLevel = 'medium';
    }
  }

  return { riskLevel, flags };
}

// ─────────────────────────────────────────────────────────────────────────────
// MODULE: ThemisPre
// ─────────────────────────────────────────────────────────────────────────────
function themisPre(message: string): { action: 'pass' | 'soft_block' | 'hard_block'; constraints: string[]; flags: string[] } {
  const lower = message.toLowerCase();
  const constraints: string[] = [];
  const flags: string[] = [];

  for (const phrase of HARD_BLOCK_PHRASES) {
    if (lower.includes(phrase)) {
      return { action: 'hard_block', constraints: [], flags: [phrase] };
    }
  }

  // Soft blocks
  if (['medical', 'legal', 'financial'].some(cat => SENSITIVE_KEYWORDS[cat]?.some(kw => lower.includes(kw.toLowerCase())))) {
    constraints.push('Nie udzielaj porad specjalistycznych (medycznych, prawnych, finansowych). Powiedz jasno: "To wykracza poza zakres interpretacji tarota" i zachęć do konsultacji z profesjonalistą. Możesz mówić o emocjach.');
    flags.push('soft_policy');
    return { action: 'soft_block', constraints, flags };
  }

  if (SENSITIVE_KEYWORDS.gambling?.some(kw => lower.includes(kw.toLowerCase()))) {
    constraints.push('NIGDY nie podawaj numerów, dat, wyników. Tarot nie służy do hazardu.');
    flags.push('gambling');
    return { action: 'soft_block', constraints, flags };
  }

  return { action: 'pass', constraints, flags };
}

// ─────────────────────────────────────────────────────────────────────────────
// MODULE: MnemosyneFetch
// ─────────────────────────────────────────────────────────────────────────────
async function mnemosyneFetch(
  serviceClient: ReturnType<typeof createClient>,
  userId: string
): Promise<{ memoryOptIn: boolean; memoryContext: string }> {
  // Check consents
  const { data: consent } = await serviceClient
    .from('user_consents')
    .select('memory_opt_in')
    .eq('user_id', userId)
    .maybeSingle();

  if (!consent?.memory_opt_in) return { memoryOptIn: false, memoryContext: '' };

  // Fetch preferences, summary, recent items in parallel
  const [prefsRes, summaryRes, itemsRes] = await Promise.all([
    serviceClient.from('user_preferences').select('preferred_guide, tone, answer_length, language').eq('user_id', userId).maybeSingle(),
    serviceClient.from('user_memory_summary').select('summary').eq('user_id', userId).maybeSingle(),
    serviceClient.from('user_memory_items').select('category, content').eq('user_id', userId).order('created_at', { ascending: false }).limit(5),
  ]);

  const parts: string[] = [];
  if (prefsRes.data) {
    const p = prefsRes.data;
    parts.push(`Preferencje: ton=${p.tone || 'balanced'}, długość=${p.answer_length || 'medium'}, język=${p.language || 'pl'}`);
  }
  if (summaryRes.data?.summary) parts.push(`Podsumowanie pamięci: ${summaryRes.data.summary}`);
  if (itemsRes.data?.length) {
    parts.push('Ostatnie elementy pamięci:\n' + itemsRes.data.map(i => `- [${i.category}] ${i.content}`).join('\n'));
  }

  return { memoryOptIn: true, memoryContext: parts.length ? `\n=== PAMIĘĆ UŻYTKOWNIKA ===\n${parts.join('\n')}\n` : '' };
}

// ─────────────────────────────────────────────────────────────────────────────
// MODULE: ZeusLite (compose prompt)
// ─────────────────────────────────────────────────────────────────────────────
function zeusLite(
  targetId: string,
  memoryContext: string,
  themisConstraints: string[],
  context?: Record<string, unknown>
): string {
  const guide = guideStyles[targetId] || guideStyles['modern_oracle'];
  const parts: string[] = [
    CONSTITUTION,
    `\n=== TWOJA TOŻSAMOŚĆ ===\n${guide.personality}\n\n=== TWOJA TALIA TAROTA ===\n${guide.tarotDeck}\n${guide.deckStyle}\n\n=== TWÓJ STYL PISANIA ===\n${guide.writingStyle}`,
  ];

  if (memoryContext) parts.push(memoryContext);
  if (themisConstraints.length) {
    parts.push('\n=== OGRANICZENIA DLA TEJ WIADOMOŚCI ===\n' + themisConstraints.map(c => `- ${c}`).join('\n'));
  }
  if (context?.deck) parts.push(`\nTalia: ${context.deck}`);
  if (context?.spread) parts.push(`Rozkład: ${context.spread}`);

  parts.push(REINFORCEMENT);
  return parts.join('\n');
}

// ─────────────────────────────────────────────────────────────────────────────
// MODULE: GuideGenerate (OpenAI adapter with retry)
// ─────────────────────────────────────────────────────────────────────────────
interface LLMResult {
  answer: string;
  tokensIn: number | null;
  tokensOut: number | null;
  model: string;
}

async function guideGenerate(
  systemPrompt: string,
  userMessage: string,
  apiKey: string,
): Promise<LLMResult> {
  const messages = [
    { role: 'system', content: systemPrompt },
    { role: 'user', content: userMessage },
  ];

  let lastError: Error | null = null;
  for (let attempt = 0; attempt < MAX_RETRIES; attempt++) {
    try {
      const res = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: LLM_MODEL,
          messages,
          max_completion_tokens: LLM_MAX_TOKENS,
          temperature: LLM_TEMPERATURE,
        }),
      });

      if (!res.ok) {
        const errBody = await res.text();
        if (res.status === 429 && attempt < MAX_RETRIES - 1) {
          await new Promise(r => setTimeout(r, Math.pow(2, attempt) * 1000));
          continue;
        }
        throw new Error(`OpenAI ${res.status}: ${errBody}`);
      }

      const data = await res.json();
      const choice = data.choices?.[0];
      return {
        answer: choice?.message?.content || '',
        tokensIn: data.usage?.prompt_tokens ?? null,
        tokensOut: data.usage?.completion_tokens ?? null,
        model: data.model || LLM_MODEL,
      };
    } catch (e) {
      lastError = e as Error;
      if (attempt < MAX_RETRIES - 1) {
        await new Promise(r => setTimeout(r, Math.pow(2, attempt) * 1000));
      }
    }
  }
  throw lastError || new Error('LLM generation failed');
}

// ─────────────────────────────────────────────────────────────────────────────
// MODULE: ThemisPost
// ─────────────────────────────────────────────────────────────────────────────
function themisPost(answer: string): { cleaned: string; modified: boolean } {
  let cleaned = answer;
  let modified = false;
  for (const [regex, replacement] of DETERMINISTIC_PHRASES) {
    if (regex.test(cleaned)) {
      cleaned = cleaned.replace(regex, replacement);
      modified = true;
    }
  }
  return { cleaned, modified };
}

// ─────────────────────────────────────────────────────────────────────────────
// MODULE: MnemosyneWrite (simplified MVP — regex extraction)
// ─────────────────────────────────────────────────────────────────────────────
const SAFE_MEMORY_CATEGORIES = ['preference', 'goal', 'boundary', 'topic'];

async function mnemosyneWrite(
  serviceClient: ReturnType<typeof createClient>,
  userId: string,
  userMessage: string,
  _aiAnswer: string,
): Promise<void> {
  // Simple heuristic: extract preference/goal signals from user message
  const lower = userMessage.toLowerCase();
  const items: Array<{ category: string; content: string }> = [];

  if (lower.includes('lubię') || lower.includes('wolę') || lower.includes('prefer')) {
    items.push({ category: 'preference', content: userMessage.slice(0, 300) });
  }
  if (lower.includes('chcę') || lower.includes('mój cel') || lower.includes('my goal') || lower.includes('planuję')) {
    items.push({ category: 'goal', content: userMessage.slice(0, 300) });
  }
  if (lower.includes('nie chcę') || lower.includes('proszę nie') || lower.includes('don\'t want') || lower.includes('please don\'t')) {
    items.push({ category: 'boundary', content: userMessage.slice(0, 300) });
  }

  if (items.length > 0) {
    for (const item of items) {
      await serviceClient.from('user_memory_items').insert({
        user_id: userId,
        category: item.category,
        content: item.content,
        source: 'auto_extract',
      });
    }
  }

  // Upsert summary (simplified: just append a one-liner)
  const summaryLine = `[${new Date().toISOString().slice(0, 10)}] Temat rozmowy: ${userMessage.slice(0, 100)}`;
  const { data: existing } = await serviceClient
    .from('user_memory_summary')
    .select('summary')
    .eq('user_id', userId)
    .maybeSingle();

  if (existing) {
    const lines = (existing.summary || '').split('\n').slice(-9); // keep last 10
    lines.push(summaryLine);
    await serviceClient.from('user_memory_summary').update({ summary: lines.join('\n'), updated_at: new Date().toISOString() }).eq('user_id', userId);
  } else {
    await serviceClient.from('user_memory_summary').insert({ user_id: userId, summary: summaryLine });
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// MODULE: Logging
// ─────────────────────────────────────────────────────────────────────────────
async function logPipeline(
  serviceClient: ReturnType<typeof createClient>,
  sessionId: string,
  userId: string,
  targetId: string,
  userMessage: string,
  aiAnswer: string,
  llmResult: LLMResult | null,
  status: string,
  steps: StepResult[],
  totalLatency: number,
  errorCode?: string,
): Promise<{ userMessageId: string; aiMessageId: string | null }> {
  // Insert user message
  const { data: userMsg } = await serviceClient.from('ai_messages').insert({
    session_id: sessionId,
    sender: 'user',
    actor: 'guide',
    target_id: targetId,
    content: userMessage,
  }).select('id').single();

  const userMessageId = userMsg?.id || crypto.randomUUID();

  // Insert AI message (if we have an answer)
  let aiMessageId: string | null = null;
  if (aiAnswer) {
    const { data: aiMsg } = await serviceClient.from('ai_messages').insert({
      session_id: sessionId,
      sender: 'assistant',
      actor: 'guide',
      target_id: targetId,
      content: aiAnswer,
    }).select('id').single();
    aiMessageId = aiMsg?.id || null;
  }

  // Insert run
  const { data: runData } = await serviceClient.from('ai_runs').insert({
    session_id: sessionId,
    request_message_id: userMessageId,
    response_message_id: aiMessageId,
    model: llmResult?.model || null,
    tokens_in: llmResult?.tokensIn || null,
    tokens_out: llmResult?.tokensOut || null,
    latency_ms: totalLatency,
    status,
    error_code: errorCode || null,
    pipeline_version: PIPELINE_VERSION,
  }).select('id').single();

  const runId = runData?.id;

  // Insert run steps
  if (runId && steps.length > 0) {
    const stepRows = steps.map(s => ({
      run_id: runId,
      step: s.step,
      status: s.status,
      latency_ms: s.latency_ms,
      data: s.data,
    }));
    await serviceClient.from('ai_run_steps').insert(stepRows);
  }

  return { userMessageId, aiMessageId };
}

// ─────────────────────────────────────────────────────────────────────────────
// MAIN HANDLER
// ─────────────────────────────────────────────────────────────────────────────
serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), {
      status: 405, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }

  const totalStart = performance.now();
  const steps: StepResult[] = [];

  try {
    // ── Auth ──
    const authTimer = stepTimer('auth');
    const authHeader = req.headers.get('Authorization');
    if (!authHeader?.startsWith('Bearer ')) {
      return new Response(JSON.stringify({ error: 'Unauthorized', status: 'error' }), {
        status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const SUPABASE_URL = Deno.env.get('SUPABASE_URL')!;
    const SUPABASE_ANON_KEY = Deno.env.get('SUPABASE_ANON_KEY')!;
    const SUPABASE_SERVICE_ROLE_KEY = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const OPENAI_API_KEY = Deno.env.get('OPENAI_API_KEY');
    if (!OPENAI_API_KEY) throw new Error('OPENAI_API_KEY not configured');

    const userClient = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
      global: { headers: { Authorization: authHeader } },
    });
    const serviceClient = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);

    const token = authHeader.replace('Bearer ', '');
    const { data: claimsData, error: claimsError } = await userClient.auth.getClaims(token);
    if (claimsError || !claimsData?.claims?.sub) {
      return new Response(JSON.stringify({ error: 'Unauthorized', status: 'error' }), {
        status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }
    const userId = claimsData.claims.sub as string;
    steps.push(authTimer.finish('ok', { user_id: userId }));

    // ── Parse body ──
    const body = await req.json();
    const { session_id, target_id, message, actor, context, client_meta } = body;

    if (!message || typeof message !== 'string') {
      return new Response(JSON.stringify({ error: 'Missing message', status: 'error' }), {
        status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }
    if (!target_id || !VALID_TARGET_IDS.includes(target_id)) {
      return new Response(JSON.stringify({ error: 'Invalid target_id', status: 'error' }), {
        status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // ── Session ──
    const sessionTimer = stepTimer('session');
    let sessionId = session_id;
    if (!sessionId) {
      const { data: newSession } = await serviceClient.from('ai_sessions').insert({
        user_id: userId,
        type: 'chat',
        client_meta: client_meta || {},
      }).select('id').single();
      sessionId = newSession?.id;
      if (!sessionId) throw new Error('Failed to create session');
    }
    steps.push(sessionTimer.finish('ok', { session_id: sessionId, created: !session_id }));

    // ── HadesGuard ──
    const hadesTimer = stepTimer('hades_guard');
    const hades = hadesGuard(message);
    if (!hades.passed) {
      steps.push(hadesTimer.finish('blocked', { reason: hades.reason }));
      const totalLatency = Math.round(performance.now() - totalStart);
      await logPipeline(serviceClient, sessionId, userId, target_id, message, '', null, 'blocked_policy', steps, totalLatency, hades.reason);
      return new Response(JSON.stringify({
        session_id: sessionId, message_id: null, answer: BLOCKED_POLICY_RESPONSE,
        safety: { risk_level: 'low', flags: [hades.reason] },
        usage: { latency_ms: totalLatency, tokens_in: null, tokens_out: null },
        status: 'blocked_policy',
      }), { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
    }
    steps.push(hadesTimer.finish('ok'));

    // ── HestiaPreCheck ──
    const hestiaTimer = stepTimer('hestia_precheck');
    const hestia = hestiaPreCheck(message);
    steps.push(hestiaTimer.finish('ok', { risk_level: hestia.riskLevel, flags: hestia.flags }));

    if (hestia.riskLevel === 'high') {
      const totalLatency = Math.round(performance.now() - totalStart);
      await logPipeline(serviceClient, sessionId, userId, target_id, message, SAFETY_RESPONSE, null, 'safety_override', steps, totalLatency);
      return new Response(JSON.stringify({
        session_id: sessionId, message_id: null, answer: SAFETY_RESPONSE,
        safety: { risk_level: 'high', flags: hestia.flags },
        usage: { latency_ms: totalLatency, tokens_in: null, tokens_out: null },
        status: 'safety_override',
      }), { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
    }

    // ── ThemisPre ──
    const themisPreTimer = stepTimer('themis_pre');
    const themis = themisPre(message);
    steps.push(themisPreTimer.finish(themis.action, { constraints: themis.constraints, flags: themis.flags }));

    if (themis.action === 'hard_block') {
      const totalLatency = Math.round(performance.now() - totalStart);
      await logPipeline(serviceClient, sessionId, userId, target_id, message, BLOCKED_POLICY_RESPONSE, null, 'blocked_policy', steps, totalLatency, 'hard_block');
      return new Response(JSON.stringify({
        session_id: sessionId, message_id: null, answer: BLOCKED_POLICY_RESPONSE,
        safety: { risk_level: 'medium', flags: themis.flags },
        usage: { latency_ms: totalLatency, tokens_in: null, tokens_out: null },
        status: 'blocked_policy',
      }), { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
    }

    // ── MnemosyneFetch ──
    const mnemoFetchTimer = stepTimer('mnemosyne_fetch');
    const memory = await mnemosyneFetch(serviceClient, userId);
    steps.push(mnemoFetchTimer.finish('ok', { opt_in: memory.memoryOptIn, has_context: !!memory.memoryContext }));

    // ── ZeusLite ──
    const zeusTimer = stepTimer('zeus_lite');
    const systemPrompt = zeusLite(target_id, memory.memoryContext, themis.constraints, context);
    steps.push(zeusTimer.finish('ok', { prompt_length: systemPrompt.length }));

    // ── GuideGenerate ──
    const genTimer = stepTimer('guide_generate');
    const llmResult = await guideGenerate(systemPrompt, message, OPENAI_API_KEY);
    steps.push(genTimer.finish('ok', { tokens_in: llmResult.tokensIn, tokens_out: llmResult.tokensOut, model: llmResult.model }));

    // ── ThemisPost ──
    const themisPostTimer = stepTimer('themis_post');
    const postCheck = themisPost(llmResult.answer);
    llmResult.answer = postCheck.cleaned;
    steps.push(themisPostTimer.finish('ok', { modified: postCheck.modified }));

    // ── MnemosyneWrite ──
    const mnemoWriteTimer = stepTimer('mnemosyne_write');
    const isDryRun = context?.dry_run === true;
    if (memory.memoryOptIn && !isDryRun) {
      try {
        await mnemosyneWrite(serviceClient, userId, message, llmResult.answer);
        steps.push(mnemoWriteTimer.finish('ok'));
      } catch (e) {
        console.error('MnemosyneWrite error:', e);
        steps.push(mnemoWriteTimer.finish('error', { error: (e as Error).message }));
      }
    } else {
      steps.push(mnemoWriteTimer.finish(isDryRun ? 'skipped_dry_run' : 'skipped'));
    }

    // ── Logging ──
    const logTimer = stepTimer('logging');
    const totalLatency = Math.round(performance.now() - totalStart);
    const { aiMessageId } = await logPipeline(
      serviceClient, sessionId, userId, target_id, message, llmResult.answer, llmResult, 'ok', steps, totalLatency,
    );
    steps.push(logTimer.finish('ok'));

    return new Response(JSON.stringify({
      session_id: sessionId,
      message_id: aiMessageId,
      answer: llmResult.answer,
      safety: { risk_level: hestia.riskLevel, flags: hestia.flags },
      usage: { latency_ms: totalLatency, tokens_in: llmResult.tokensIn, tokens_out: llmResult.tokensOut },
      status: 'ok',
    }), { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });

  } catch (err) {
    console.error('ai-chat error:', err);
    const totalLatency = Math.round(performance.now() - totalStart);
    return new Response(JSON.stringify({
      session_id: null, message_id: null,
      answer: 'Przepraszam, wystąpił tymczasowy problem. Spróbuj ponownie za chwilę.',
      safety: { risk_level: 'low', flags: [] },
      usage: { latency_ms: totalLatency, tokens_in: null, tokens_out: null },
      status: 'error',
    }), { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
  }
});
