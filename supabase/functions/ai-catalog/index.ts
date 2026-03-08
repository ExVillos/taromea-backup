import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version',
};

const GUIDES = [
  {
    id: 'concise',
    name: 'Elena',
    fullName: 'Elena',
    description: 'Zwięzła interpretacja bez zbędnych słów',
    avatar: '📖',
    style: 'Krótko, jasno, rzeczowo',
    tarotDeck: 'Złota Klasyka',
  },
  {
    id: 'wise_warm',
    name: 'Kazimierz',
    fullName: 'Kazimierz',
    description: 'Mądrość i ciepło w tajemniczej atmosferze',
    avatar: '🧙‍♂️',
    style: 'Ciepły, mądry, tajemniczy',
    tarotDeck: 'Miękki Renesans',
  },
  {
    id: 'mystical_sage',
    name: 'Aureliusz',
    fullName: 'Aureliusz',
    description: 'Magia kart w rękach mędrca',
    avatar: '✨',
    style: 'Mistyczny, archetypowy, głęboki',
    tarotDeck: 'Kosmiczna Ezoteryka',
  },
  {
    id: 'empathic_reader',
    name: 'Magdalena',
    fullName: 'Magdalena',
    description: 'Inspiruje zmysłowymi odczytami pełnymi empatii',
    avatar: '💜',
    style: 'Empatyczny, inspirujący, zmysłowy',
    tarotDeck: 'Miejska Mistyka',
  },
  {
    id: 'psychologist',
    name: 'Aleksander',
    fullName: 'Aleksander',
    description: 'Analizuje karty i odkrywa duszę',
    avatar: '🧠',
    style: 'Analityczny, psychologiczny, głęboki',
    tarotDeck: 'Eteryczna Akwarela',
  },
  {
    id: 'practical',
    name: 'Tomasz',
    fullName: 'Tomasz',
    description: 'Pomaga znaleźć rozwiązania za pomocą kart',
    avatar: '🔧',
    style: 'Praktyczny, rozwiązaniowy, konkretny',
    tarotDeck: 'Nowoczesny Minimalizm',
  },
  {
    id: 'analyst',
    name: 'Wiktor',
    fullName: 'Wiktor',
    description: 'Karty są kluczem do podejmowania decyzji',
    avatar: '📊',
    style: 'Analityczny, logiczny, decyzyjny',
    tarotDeck: 'Złota Klasyka',
  },
  {
    id: 'mystic_woman',
    name: 'Izabela',
    fullName: 'Izabela',
    description: 'Odkrywa głębie dusz mistycznym spojrzeniem',
    avatar: '🔮',
    style: 'Mistyczny, głęboki, duchowy',
    tarotDeck: 'Duch Natury',
  },
  {
    id: 'modern_oracle',
    name: 'Natalia',
    fullName: 'Natalia',
    description: 'Łączy intuicję i wiedzę, prowadząc przez logikę i serce',
    avatar: '⚡',
    style: 'Nowoczesny, intuicyjny, zbalansowany',
    tarotDeck: 'Eteryczna Akwarela',
  },
];

serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  if (req.method !== 'GET') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), {
      status: 405,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }

  return new Response(JSON.stringify({ guides: GUIDES }), {
    status: 200,
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
  });
});
