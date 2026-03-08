import { supabase } from '@/integrations/supabase/client';

interface StreamChatOptions {
  guideId?: string;
  guideName?: string;
  /** @deprecated System prompts are now server-side only for security */
  guidePrompt?: string;
  /** @deprecated Use guideId instead */
  mentorId?: string;
  /** @deprecated Use guideName instead */
  mentorName?: string;
  /** @deprecated System prompts are now server-side only for security */
  mentorPrompt?: string;
  spreadName?: string;
  question?: string;
  cards?: string[];
  messages?: { role: string; content: string }[];
  type: 'spread' | 'chat' | 'card-of-day';
  isFollowUp?: boolean;
  language?: string;
  isManualSelection?: boolean;
  conversationOnly?: boolean;
  greeting?: boolean;
  preReading?: boolean;
  onDelta: (text: string) => void;
  onDone: () => void;
  onError: (error: string) => void;
}

export async function streamTarotInterpretation({
  guideId,
  guideName,
  guidePrompt, // Kept for backward compatibility but not sent to server
  mentorId,
  mentorName,
  mentorPrompt, // Kept for backward compatibility but not sent to server
  spreadName,
  question,
  cards,
  messages,
  type,
  isFollowUp,
  language,
  isManualSelection,
  conversationOnly,
  greeting,
  preReading,
  onDelta,
  onDone,
  onError
}: StreamChatOptions) {
  // Support both new guide* props and legacy mentor* props
  const effectiveGuideId = guideId || mentorId || '';
  const effectiveGuideName = guideName || mentorName || '';
  // Note: guidePrompt is intentionally NOT sent to server for security
  // The server uses its own secure prompts stored in the edge function
  
  try {
    // Get current session for authenticated requests
    const { data: { session } } = await supabase.auth.getSession();
    
    if (!session?.access_token) {
      throw new Error('Musisz być zalogowany, aby korzystać z tej funkcji');
    }

    const response = await fetch(
      `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/tarot-interpret`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${session.access_token}`,
        },
        body: JSON.stringify({
          guideId: effectiveGuideId,
          guideName: effectiveGuideName,
          // guidePrompt intentionally omitted - server uses secure prompts
          spreadName,
          question,
          cards,
          messages,
          type,
          isFollowUp,
          language,
          isManualSelection,
          conversationOnly,
          greeting,
          preReading
        }),
      }
    );

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || 'Błąd połączenia z Przewodnikiem');
    }

    if (!response.body) {
      throw new Error('Brak odpowiedzi');
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let textBuffer = '';

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      
      textBuffer += decoder.decode(value, { stream: true });

      let newlineIndex: number;
      while ((newlineIndex = textBuffer.indexOf('\n')) !== -1) {
        let line = textBuffer.slice(0, newlineIndex);
        textBuffer = textBuffer.slice(newlineIndex + 1);

        if (line.endsWith('\r')) line = line.slice(0, -1);
        if (line.startsWith(':') || line.trim() === '') continue;
        if (!line.startsWith('data: ')) continue;

        const jsonStr = line.slice(6).trim();
        if (jsonStr === '[DONE]') {
          onDone();
          return;
        }

        try {
          const parsed = JSON.parse(jsonStr);
          const content = parsed.choices?.[0]?.delta?.content as string | undefined;
          if (content) {
            onDelta(content);
          }
        } catch {
          // Incomplete JSON, put it back
          textBuffer = line + '\n' + textBuffer;
          break;
        }
      }
    }

    // Final flush
    if (textBuffer.trim()) {
      for (let raw of textBuffer.split('\n')) {
        if (!raw) continue;
        if (raw.endsWith('\r')) raw = raw.slice(0, -1);
        if (raw.startsWith(':') || raw.trim() === '') continue;
        if (!raw.startsWith('data: ')) continue;
        const jsonStr = raw.slice(6).trim();
        if (jsonStr === '[DONE]') continue;
        try {
          const parsed = JSON.parse(jsonStr);
          const content = parsed.choices?.[0]?.delta?.content as string | undefined;
          if (content) onDelta(content);
        } catch { /* ignore */ }
      }
    }

    onDone();
  } catch (error) {
    console.error('Stream error:', error);
    onError(error instanceof Error ? error.message : 'Nieznany błąd');
  }
}
