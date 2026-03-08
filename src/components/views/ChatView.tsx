import { useState, useRef, useEffect, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { guides } from '@/data/guides';
import { drawRandomCards, TarotCard as TarotCardType, getCardById } from '@/data/tarotCards';
import { GuideSelector } from '@/components/GuideSelector';
import { TarotCard } from '@/components/TarotCard';
import { guideDeckMap } from '@/data/deckStyles';

import { PageHeader } from '@/components/PageHeader';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { EnhancedCardPreviewDialog } from '@/components/spread/EnhancedCardPreviewDialog';
import { Send, RefreshCw, Save, Check, Sparkles, Info } from 'lucide-react';
import { UserAvatar } from '@/components/UserAvatar';
import { cn } from '@/lib/utils';
import { censorProfanity } from '@/lib/profanityFilter';
import { streamTarotInterpretation } from '@/lib/streamTarot';
import { useToast } from '@/hooks/use-toast';
import { useLanguage } from '@/contexts/LanguageContext';
import { getGuideTranslation } from '@/data/guideTranslations';
import { orientationTranslations, getFullCardTranslation } from '@/data/cardTranslations';
import { useProfile } from '@/hooks/useProfile';
import { JournalEntry } from '@/types/journal';

import { useAuth } from '@/hooks/useAuth';
import { useSubscription } from '@/hooks/useSubscription';
import { useEnergy } from '@/hooks/useEnergy';
import { UpgradeModal, EnergyPurchaseModal, EnergyDepletedAlert } from '@/components/premium';
import { sortGuidesForDisplay, getFirstAvailableFreeGuide } from '@/utils/guideUtils';
import { Separator } from '@/components/ui/separator';

interface DrawnCard {
  card: TarotCardType;
  isReversed: boolean;
}

interface Message {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: Date;
  cards?: DrawnCard[];
  isSeparator?: boolean;
}

interface ChatViewProps {
  onSaveToJournal?: (entry: {
    spreadName: string;
    question: string;
    cards: string[];
    notes: string;
    aiAnalysis: string;
    type: 'conversation';
    conversationData?: {
      messages: Array<{
        id: string;
        role: 'user' | 'assistant' | 'system';
        content: string;
        timestamp: string;
        cards?: Array<{
          cardId: string;
          isReversed: boolean;
        }>;
      }>;
      mentorId?: string;
      deckStyleId?: string;
    };
    mentorId?: string;
    deckStyleId?: string;
  }) => void;
  initialConversation?: JournalEntry | null;
  onConversationLoaded?: () => void;
}

type ConversationPhase = 
  | 'greeting'
  | 'conversation'
  | 'drawing'
  | 'revealing'
  | 'reading'
  | 'post-reading';

const suggestedQuestionsMap: Record<string, string[]> = {
  pl: ["Co czeka mnie w najbliższym czasie?", "Jak poprawić swoją sytuację finansową?", "Co blokuje mój rozwój osobisty?", "Jaka jest energia mojego obecnego związku?", "Czego powinienem/powinnam teraz unikać?"],
  en: ["What awaits me in the near future?", "How can I improve my financial situation?", "What blocks my personal growth?", "What is the energy of my current relationship?", "What should I avoid right now?"],
  de: ["Was erwartet mich in naher Zukunft?", "Wie kann ich meine finanzielle Situation verbessern?", "Was blockiert mein persönliches Wachstum?", "Was ist die Energie meiner aktuellen Beziehung?", "Was sollte ich jetzt vermeiden?"],
  nl: ["Wat wacht mij in de nabije toekomst?", "Hoe kan ik mijn financiële situatie verbeteren?", "Wat blokkeert mijn persoonlijke groei?", "Wat is de energie van mijn huidige relatie?", "Wat moet ik nu vermijden?"],
  ru: ["Что меня ждёт в ближайшее время?", "Как улучшить своё финансовое положение?", "Что блокирует мой личностный рост?", "Какова энергия моих нынешних отношений?", "Чего мне сейчас следует избегать?"],
  uk: ["Що на мене чекає найближчим часом?", "Як покращити своє фінансове становище?", "Що блокує мій особистий розвиток?", "Яка енергія моїх поточних стосунків?", "Чого мені зараз слід уникати?"],
  pt: ["O que me espera num futuro próximo?", "Como posso melhorar a minha situação financeira?", "O que bloqueia o meu crescimento pessoal?", "Qual é a energia do meu relacionamento atual?", "O que devo evitar agora?"],
  it: ["Cosa mi aspetta nel prossimo futuro?", "Come posso migliorare la mia situazione finanziaria?", "Cosa blocca la mia crescita personale?", "Qual è l'energia della mia relazione attuale?", "Cosa dovrei evitare adesso?"],
  es: ["¿Qué me espera en el futuro próximo?", "¿Cómo puedo mejorar mi situación financiera?", "¿Qué bloquea mi crecimiento personal?", "¿Cuál es la energía de mi relación actual?", "¿Qué debería evitar ahora?"],
  fr: ["Que m'attend dans un avenir proche?", "Comment améliorer ma situation financière?", "Qu'est-ce qui bloque mon développement personnel?", "Quelle est l'énergie de ma relation actuelle?", "Que devrais-je éviter maintenant?"],
  sv: ["Vad väntar mig inom den närmaste framtiden?", "Hur kan jag förbättra min ekonomiska situation?", "Vad blockerar min personliga utveckling?", "Vilken energi har mitt nuvarande förhållande?", "Vad bör jag undvika just nu?"],
  no: ["Hva venter meg i nær fremtid?", "Hvordan kan jeg forbedre min økonomiske situasjon?", "Hva blokkerer min personlige vekst?", "Hva er energien i mitt nåværende forhold?", "Hva bør jeg unngå nå?"],
};

export function ChatView({ onSaveToJournal, initialConversation, onConversationLoaded }: ChatViewProps) {
  const { t, language } = useLanguage();
  const { profile } = useProfile();
  const { user } = useAuth();
  const { canUseGuide, isPremium } = useSubscription();
  const { canUseFeature, consumeEnergy } = useEnergy();
  
  const getSavedChatState = () => {
    try {
      const saved = sessionStorage.getItem('taromea_chat_state');
      if (saved) return JSON.parse(saved);
    } catch {}
    return null;
  };
  const savedChatState = getSavedChatState();

  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [selectedGuide, setSelectedGuide] = useState(() => savedChatState?.selectedGuide || 'modern_oracle');
  const [showGuideSelector, setShowGuideSelector] = useState(false);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const [showEnergyModal, setShowEnergyModal] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [selectedCard, setSelectedCard] = useState<{ cardId: string; isReversed: boolean } | null>(null);
  const [revealedCount, setRevealedCount] = useState(0);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const streamingContentRef = useRef('');
  const [displayContent, setDisplayContent] = useState('');
  const [currentCards, setCurrentCards] = useState<DrawnCard[]>([]);
  const [pendingQuestion, setPendingQuestion] = useState('');
  const [isAtBottom, setIsAtBottom] = useState(true);
  const { toast } = useToast();

  // New conversation phase states
  const [conversationPhase, setConversationPhase] = useState<ConversationPhase>('greeting');
  const [hasReadingDone, setHasReadingDone] = useState(false);
  const [currentReadingCards, setCurrentReadingCards] = useState<DrawnCard[]>([]);
  const [conversationStarted, setConversationStarted] = useState(() => savedChatState?.conversationStarted || false);
  const [greetingSent, setGreetingSent] = useState(false);

  // Persist chat navigational state
  useEffect(() => {
    try {
      sessionStorage.setItem('taromea_chat_state', JSON.stringify({
        selectedGuide,
        conversationStarted,
      }));
    } catch {}
  }, [selectedGuide, conversationStarted]);

  const sortedGuides = useMemo(() => sortGuidesForDisplay(guides, canUseGuide), [canUseGuide]);

  useEffect(() => {
    if (!canUseGuide(selectedGuide) && !conversationStarted) {
      const freeGuide = getFirstAvailableFreeGuide(guides, canUseGuide);
      setSelectedGuide(freeGuide);
    }
  }, [selectedGuide, canUseGuide, conversationStarted]);

  // Load conversation from journal
  useEffect(() => {
    if (initialConversation && initialConversation.conversationData) {
      const convData = initialConversation.conversationData;
      const loadedMessages: Message[] = convData.messages.map(m => {
        const drawnCards: DrawnCard[] = (m.cards || [])
          .map(c => {
            const card = getCardById(c.cardId);
            if (!card) return null;
            return { card, isReversed: c.isReversed };
          })
          .filter((c): c is DrawnCard => c !== null);
        return {
          id: m.id,
          role: m.role,
          content: m.content,
          timestamp: new Date(m.timestamp),
          cards: drawnCards.length > 0 ? drawnCards : undefined
        };
      });
      setMessages(loadedMessages);
      setSelectedGuide(convData.mentorId || initialConversation.mentorId || 'modern_oracle');
      setConversationStarted(true);
      setConversationPhase('post-reading');
      setHasReadingDone(true);
      setIsSaved(true);
      setGreetingSent(true);
      if (onConversationLoaded) onConversationLoaded();
      toast({ title: t('chat.conversationLoaded'), description: t('chat.continueConversation') });
    }
  }, [initialConversation, onConversationLoaded, language, toast]);

  // Initialize from profile's favorite guide
  useEffect(() => {
    if (profile?.favorite_mentor_id && !conversationStarted && !initialConversation) {
      setSelectedGuide(profile.favorite_mentor_id);
    }
  }, [profile?.favorite_mentor_id, conversationStarted, initialConversation]);

  const currentGuide = useMemo(() => guides.find(g => g.id === selectedGuide), [selectedGuide]);
  const guideTranslation = useMemo(() => getGuideTranslation(selectedGuide, language), [selectedGuide, language]);
  const suggestedQuestions = useMemo(() => suggestedQuestionsMap[language] || suggestedQuestionsMap.en, [language]);
  const currentDeckStyleId = useMemo(() => guideDeckMap[selectedGuide] || 'classic-golden', [selectedGuide]);
  const canChangeGuide = !conversationStarted;

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleScroll = useCallback(() => {
    const container = scrollContainerRef.current;
    if (!container) return;
    const { scrollTop, scrollHeight, clientHeight } = container;
    const atBottom = scrollHeight - scrollTop - clientHeight < 50;
    setIsAtBottom(atBottom);
  }, []);

  useEffect(() => {
    scrollToBottom();
    setIsAtBottom(true);
  }, [messages, displayContent]);

  const getCardName = useCallback((card: TarotCardType, isReversed: boolean) => {
    const translation = getFullCardTranslation(card, language);
    const orientation = orientationTranslations[isReversed ? 'reversed' : 'upright'][language] || orientationTranslations[isReversed ? 'reversed' : 'upright'].en;
    return `${translation.name} (${orientation})`;
  }, [language]);

  const getCardDescription = useCallback((card: TarotCardType, isReversed: boolean, index: number) => {
    const translation = getFullCardTranslation(card, language);
    const orientation = orientationTranslations[isReversed ? 'reversed' : 'upright'][language];
    const meaning = isReversed ? translation.reversed : translation.upright;
    const cardLabels: Record<string, string> = {
      pl: 'Karta', en: 'Card', de: 'Karte', nl: 'Kaart', ru: 'Карта', uk: 'Карта',
      pt: 'Carta', it: 'Carta', es: 'Carta', fr: 'Carte', sv: 'Kort', no: 'Kort'
    };
    return `${cardLabels[language] || 'Card'} ${index + 1}: ${translation.name} (${orientation}) - ${meaning}`;
  }, [language]);

  // === AUTOMATIC GREETING ===
  useEffect(() => {
    if (!greetingSent && !initialConversation && conversationPhase === 'greeting' && currentGuide) {
      setGreetingSent(true);
      setConversationStarted(true);
      setIsTyping(true);
      streamingContentRef.current = '';
      setDisplayContent('');

      streamTarotInterpretation({
        guideId: selectedGuide,
        guideName: guideTranslation?.fullName || currentGuide?.fullName || currentGuide?.name || 'Guide',
        messages: [],
        cards: [],
        type: 'chat',
        greeting: true,
        conversationOnly: true,
        language,
        onDelta: (chunk) => {
          streamingContentRef.current += chunk;
          setDisplayContent(streamingContentRef.current);
        },
        onDone: () => {
          const finalContent = streamingContentRef.current;
          if (finalContent) {
            setMessages(prev => [...prev, {
              id: Date.now().toString(),
              role: 'assistant' as const,
              content: finalContent,
              timestamp: new Date()
            }]);
          }
          setIsTyping(false);
          setDisplayContent('');
          streamingContentRef.current = '';
          setConversationPhase('conversation');
        },
        onError: (error) => {
          console.error('Greeting error:', error);
          setIsTyping(false);
          setDisplayContent('');
          streamingContentRef.current = '';
          setConversationPhase('conversation');
        }
      });
    }
  }, [greetingSent, initialConversation, conversationPhase, currentGuide, selectedGuide, guideTranslation, language]);

  // === CARD DRAWING ===
  const startDrawingAnimation = (questionText: string, cardCount: number = 5) => {
    setPendingQuestion(questionText);
    setConversationPhase('drawing');
    setRevealedCount(0);
    
    const drawnCards = drawRandomCards(cardCount).map(card => ({
      card,
      isReversed: Math.random() > 0.7
    }));
    setCurrentCards(drawnCards);
    
    setTimeout(() => setConversationPhase('revealing'), 1500);
  };

  useEffect(() => {
    if (conversationPhase === 'revealing' && revealedCount < currentCards.length) {
      const timer = setTimeout(() => setRevealedCount(prev => prev + 1), 600);
      return () => clearTimeout(timer);
    }
    if (conversationPhase === 'revealing' && revealedCount === currentCards.length && currentCards.length > 0) {
      const timer = setTimeout(() => {
        setConversationPhase('reading');
        handleSendWithCards(pendingQuestion, currentCards);
      }, 800);
      return () => clearTimeout(timer);
    }
  }, [conversationPhase, revealedCount, currentCards.length]);

  const handleSendWithCards = useCallback(async (messageText: string, cards: DrawnCard[]) => {
    // Add cards as independent system message (user message already added by handleConversationSend)
    const cardsMessage: Message = {
      id: `cards-${Date.now()}`,
      role: 'system',
      content: '',
      timestamp: new Date(),
      cards
    };
    const updatedMessages = [...messages, cardsMessage];
    setMessages(updatedMessages);
    setInput('');
    setIsTyping(true);
    setIsSaved(false);
    streamingContentRef.current = '';
    setDisplayContent('');

    const cardDescriptions = cards.map((drawn, i) => getCardDescription(drawn.card, drawn.isReversed, i));
    
    try {
      await streamTarotInterpretation({
        guideId: selectedGuide,
        guideName: guideTranslation?.fullName || currentGuide?.fullName || currentGuide?.name || 'Guide',
        messages: updatedMessages.map(m => ({ role: m.role, content: m.content })),
        cards: cardDescriptions,
        type: 'chat',
        isFollowUp: hasReadingDone,
        language,
        onDelta: (chunk) => {
          streamingContentRef.current += chunk;
          setDisplayContent(streamingContentRef.current);
        },
        onDone: () => {
          const finalContent = streamingContentRef.current;
          if (finalContent) {
            setMessages(prev => [...prev, {
              id: (Date.now() + 1).toString(),
              role: 'assistant' as const,
              content: finalContent,
              timestamp: new Date()
            }]);
          }
          setIsTyping(false);
          setDisplayContent('');
          streamingContentRef.current = '';
          setConversationPhase('conversation');
          setHasReadingDone(true);
          setCurrentReadingCards(prev => [...prev, ...cards]);
          setCurrentCards([]);
        },
        onError: (error) => {
          toast({ title: t('common.error'), description: error, variant: "destructive" });
          setIsTyping(false);
          setDisplayContent('');
          streamingContentRef.current = '';
          setConversationPhase('conversation');
          setCurrentCards([]);
        }
      });
    } catch {
      setIsTyping(false);
      setDisplayContent('');
      streamingContentRef.current = '';
      setConversationPhase('conversation');
      setCurrentCards([]);
    }
  }, [messages, currentGuide, guideTranslation, selectedGuide, toast, t, language, hasReadingDone, getCardDescription]);

  // === CONVERSATIONAL SEND (no cards) ===
  const handleConversationSend = useCallback(async (messageText: string) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: messageText,
      timestamp: new Date()
    };
    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setInput('');
    setIsTyping(true);
    setIsSaved(false);
    streamingContentRef.current = '';
    setDisplayContent('');

    try {
      await streamTarotInterpretation({
        guideId: selectedGuide,
        guideName: guideTranslation?.fullName || currentGuide?.fullName || currentGuide?.name || 'Guide',
        messages: updatedMessages.map(m => ({ role: m.role, content: m.content })),
        cards: [],
        type: 'chat',
        conversationOnly: true,
        preReading: !hasReadingDone,
        language,
        onDelta: (chunk) => {
          streamingContentRef.current += chunk;
          setDisplayContent(
            streamingContentRef.current
              .replace(/\[READY_TO_DRAW\]/g, '')
              .replace(/\[ADD_3_CARDS\]/g, '')
              .replace(/\[NEW_QUESTION\]/g, '')
          );
        },
        onDone: () => {
          let finalContent = streamingContentRef.current;
          const shouldDraw = finalContent.includes('[READY_TO_DRAW]');
          const shouldAdd3 = finalContent.includes('[ADD_3_CARDS]');
          const shouldNewQ = finalContent.includes('[NEW_QUESTION]');

          finalContent = finalContent
            .replace(/\[READY_TO_DRAW\]/g, '')
            .replace(/\[ADD_3_CARDS\]/g, '')
            .replace(/\[NEW_QUESTION\]/g, '')
            .trim();

          if (finalContent) {
            setMessages(prev => [...prev, {
              id: (Date.now() + 1).toString(),
              role: 'assistant' as const,
              content: finalContent,
              timestamp: new Date()
            }]);
          }
          setIsTyping(false);
          setDisplayContent('');
          streamingContentRef.current = '';

          if (shouldDraw) setTimeout(() => handleDrawCards(5), 500);
          else if (shouldAdd3) setTimeout(() => handleDrawCards(3), 500);
          else if (shouldNewQ) setTimeout(() => handleNewQuestion(), 500);
        },
        onError: (error) => {
          toast({ title: t('common.error'), description: error, variant: "destructive" });
          setIsTyping(false);
          setDisplayContent('');
          streamingContentRef.current = '';
        }
      });
    } catch {
      setIsTyping(false);
      setDisplayContent('');
      streamingContentRef.current = '';
    }
  }, [messages, currentGuide, guideTranslation, selectedGuide, toast, t, language, hasReadingDone]);

  // === MAIN SEND HANDLER ===
  const handleSend = useCallback(async (text?: string) => {
    const messageText = text || input;
    if (!messageText.trim() || isTyping) return;
    if (conversationPhase === 'drawing' || conversationPhase === 'revealing' || conversationPhase === 'reading') return;

    setInput('');
    // In conversation/greeting/post-reading phases, just send as conversation (no cards, no energy)
    handleConversationSend(messageText);
  }, [input, isTyping, conversationPhase, handleConversationSend]);

  // === DRAW CARDS ACTION ===
  const handleDrawCards = useCallback(async (cardCount: number = 5) => {
    // Check energy only when drawing cards
    if (!canUseFeature('ai_chat')) {
      setShowEnergyModal(true);
      return;
    }
    const consumed = await consumeEnergy('ai_chat');
    if (!consumed && !isPremium) {
      setShowEnergyModal(true);
      return;
    }

    // Use the last user message as the question context
    const lastUserMsg = [...messages].reverse().find(m => m.role === 'user');
    const questionText = lastUserMsg?.content || '';
    startDrawingAnimation(questionText, cardCount);
  }, [canUseFeature, consumeEnergy, isPremium, messages]);

  // === POST-READING ACTIONS ===

  const handleNewQuestion = useCallback(() => {
    // Auto-save current conversation
    if (onSaveToJournal && messages.length > 0 && !isSaved) {
      handleSaveConversationSilent();
    }

    // Add separator
    setMessages(prev => [...prev, {
      id: `separator-${Date.now()}`,
      role: 'system' as const,
      content: '',
      timestamp: new Date(),
      isSeparator: true
    }]);

    // Reset reading states but keep conversation
    setHasReadingDone(false);
    setCurrentReadingCards([]);
    setConversationPhase('conversation');
    setIsSaved(false);

    toast({
      title: language === 'pl' ? 'Rozmowa zapisana' : 'Conversation saved',
      description: language === 'pl' ? 'Możesz zadać nowe pytanie' : 'You can ask a new question'
    });
  }, [messages, isSaved, onSaveToJournal, language, toast]);

  // Reset conversation
  const handleResetConversation = () => {
    setMessages([]);
    setConversationStarted(false);
    setConversationPhase('greeting');
    setHasReadingDone(false);
    setCurrentReadingCards([]);
    setIsSaved(false);
    setCurrentCards([]);
    setDisplayContent('');
    streamingContentRef.current = '';
    setGreetingSent(false);
  };

  // Save conversation
  const handleSaveConversation = () => {
    if (onSaveToJournal && messages.length > 0 && !isSaved) {
      doSaveConversation();
      setIsSaved(true);
      toast({ title: t('spread.saved'), description: t('chat.conversationSaved') });
    }
  };

  const handleSaveConversationSilent = () => {
    if (onSaveToJournal && messages.length > 0) {
      doSaveConversation();
      setIsSaved(true);
    }
  };

  const doSaveConversation = () => {
    if (!onSaveToJournal) return;
    const userMessages = messages.filter(m => m.role === 'user');
    const allCards = messages
      .filter(m => m.cards)
      .flatMap(m => m.cards || [])
      .map(c => getCardName(c.card, c.isReversed));
    
    const conversationSummary = messages.filter(m => !m.isSeparator).map(m => 
      `${m.role === 'user' ? t('chat.askQuestion').replace('...', '') : guideTranslation?.name || currentGuide?.name || 'Guide'}: ${m.content}`
    ).join('\n\n---\n\n');

    const conversationWithLabel: Record<string, string> = {
      pl: 'Rozmowa z', en: 'Conversation with', de: 'Gespräch mit', nl: 'Gesprek met',
      ru: 'Разговор с', uk: 'Розмова з', pt: 'Conversa com', it: 'Conversazione con',
      es: 'Conversación con', fr: 'Conversation avec', sv: 'Samtal med', no: 'Samtale med'
    };

    const conversationData = {
      messages: messages.filter(m => !m.isSeparator).map(m => ({
        id: m.id,
        role: m.role,
        content: m.content,
        timestamp: m.timestamp.toISOString(),
        cards: m.cards?.map(c => ({ cardId: c.card.id, isReversed: c.isReversed }))
      })),
      mentorId: selectedGuide,
      deckStyleId: currentDeckStyleId
    };

    onSaveToJournal({
      spreadName: `${conversationWithLabel[language] || 'Conversation with'} ${guideTranslation?.fullName || currentGuide?.fullName || currentGuide?.name}`,
      question: userMessages[0]?.content || '',
      cards: allCards,
      notes: '',
      aiAnalysis: conversationSummary,
      type: 'conversation',
      conversationData,
      mentorId: selectedGuide,
      deckStyleId: currentDeckStyleId
    });
  };

  const handleCardClick = (card: TarotCardType, isReversed: boolean) => {
    setSelectedCard({ cardId: card.id, isReversed });
  };

  // Drawing texts
  const drawingTexts: Record<string, { drawing: string; followUp: string; analyzing: string }> = {
    pl: { drawing: 'Losuję 5 kart...', followUp: 'Losuję 3 dodatkowe karty...', analyzing: 'Analizuję karty...' },
    en: { drawing: 'Drawing 5 cards...', followUp: 'Drawing 3 additional cards...', analyzing: 'Analyzing cards...' },
    de: { drawing: 'Ziehe 5 Karten...', followUp: 'Ziehe 3 zusätzliche Karten...', analyzing: 'Analysiere Karten...' },
    ru: { drawing: 'Тяну 5 карт...', followUp: 'Тяну 3 дополнительные карты...', analyzing: 'Анализирую карты...' },
    uk: { drawing: 'Тягну 5 карт...', followUp: 'Тягну 3 додаткові карти...', analyzing: 'Аналізую карти...' },
  };

  const getDrawingText = () => {
    const texts = drawingTexts[language] || drawingTexts.en;
    return !hasReadingDone ? texts.drawing : texts.followUp;
  };
  const getAnalyzingText = () => (drawingTexts[language] || drawingTexts.en).analyzing;


  const isPhaseIdle = conversationPhase === 'conversation' || conversationPhase === 'greeting';

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <PageHeader
        title={t('chat.title')}
        subtitle={guideTranslation?.fullName || currentGuide?.fullName || currentGuide?.name}
        rightContent={
          <Button
            variant="ghost"
            size="icon"
            onClick={() => canChangeGuide && setShowGuideSelector(!showGuideSelector)}
            disabled={!canChangeGuide}
            className={cn(
              "relative overflow-hidden transition-all duration-300",
              canChangeGuide 
                ? "text-gold hover:text-gold-light hover:bg-gold/10 hover:shadow-[0_0_12px_hsl(43_74%_49%/0.3)]" 
                : "opacity-40 cursor-not-allowed text-muted-foreground"
            )}
            title={canChangeGuide ? t('chat.changeGuide') : t('chat.guideLocked')}
          >
            <Sparkles className="w-5 h-5" />
          </Button>
        }
      />

      {/* Guide selector */}
      <AnimatePresence>
        {showGuideSelector && canChangeGuide && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="px-4 pb-4 overflow-hidden"
          >
            <GuideSelector
              guides={sortedGuides}
              selectedId={selectedGuide}
              onSelect={(id) => {
                if (!canUseGuide(id)) {
                  setShowUpgradeModal(true);
                  return;
                }
                setSelectedGuide(id);
                setShowGuideSelector(false);
              }}
              canUseGuide={canUseGuide}
              onPremiumAttempt={() => setShowUpgradeModal(true)}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Card Drawing Animation Overlay */}
      <AnimatePresence>
        {(conversationPhase === 'drawing' || conversationPhase === 'revealing') && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-background/95 backdrop-blur-sm"
          >
            <motion.div
              className="absolute inset-0 pointer-events-none"
              animate={{
                background: [
                  'radial-gradient(circle at 50% 50%, hsl(263 60% 15% / 0.5) 0%, transparent 60%)',
                  'radial-gradient(circle at 30% 70%, hsl(43 74% 20% / 0.4) 0%, transparent 60%)',
                  'radial-gradient(circle at 70% 30%, hsl(263 60% 20% / 0.5) 0%, transparent 60%)',
                ]
              }}
              transition={{ duration: 4, repeat: Infinity }}
            />

            {conversationPhase === 'drawing' && (
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="relative z-10 text-center"
              >
                <motion.div
                  animate={{ rotateY: [0, 360], scale: [1, 1.1, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="text-7xl mb-6"
                >
                  🎴
                </motion.div>
                <p className="text-gold font-display text-xl">{getDrawingText()}</p>
              </motion.div>
            )}

            {conversationPhase === 'revealing' && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="relative z-10 flex flex-col items-center px-4"
              >
                <h2 className="text-gold font-display text-xl mb-6 text-center">
                  {t('chat.cardsDrawn')}
                </h2>
                <div className="flex flex-wrap gap-4 justify-center max-w-[95vw]">
                  {currentCards.map((drawn, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, scale: 0.5, rotateY: 180 }}
                      animate={{ 
                        opacity: 1, 
                        scale: index < revealedCount ? 1 : 0.9,
                        rotateY: index < revealedCount ? 0 : 180
                      }}
                      transition={{ delay: index * 0.1, duration: 0.5, type: 'spring' }}
                      className="relative cursor-pointer flex flex-col items-center"
                      onClick={() => index < revealedCount && handleCardClick(drawn.card, drawn.isReversed)}
                    >
                      <TarotCard
                        card={drawn.card}
                        isReversed={drawn.isReversed}
                        isRevealed={index < revealedCount}
                        size="lg"
                        className="transform scale-125"
                        deckStyleId={currentDeckStyleId}
                        showGeneratedImage
                      />
                      {index < revealedCount && (
                        <motion.p 
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="text-center text-xs text-muted-foreground mt-3 max-w-[100px] line-clamp-2"
                        >
                          {getFullCardTranslation(drawn.card, language).name}
                        </motion.p>
                      )}
                    </motion.div>
                  ))}
                </div>
                {revealedCount === currentCards.length && (
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="mt-8 text-muted-foreground text-sm"
                  >
                    {getAnalyzingText()}
                  </motion.p>
                )}
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Messages */}
      <div 
        ref={scrollContainerRef}
        onScroll={handleScroll}
        className="flex-1 px-4 overflow-y-auto scrollbar-mystical pb-[180px]"
      >
        {/* Disclaimer at top of chat */}
        <p className="text-center text-[0.625rem] text-muted-foreground py-3 flex items-center justify-center gap-1">
          <Info className="w-3 h-3 shrink-0" />
          {t('disclaimer.general')}
        </p>

        {messages.length === 0 && !displayContent && !isTyping ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="py-8 text-center"
          >
            <div className="w-20 h-20 mx-auto mb-4 rounded-full overflow-hidden border-2 border-gold/30">
              <img 
                src={currentGuide?.avatarImage} 
                alt={guideTranslation?.name || currentGuide?.name}
                className="w-full h-full object-cover"
              />
            </div>
            <h2 className="font-display text-xl text-gold mb-1">
              {guideTranslation?.fullName || currentGuide?.fullName || currentGuide?.name}
            </h2>
            <p className="text-xs text-muted-foreground mb-2">{t('chat.spiritualGuide')}</p>
            <p className="text-muted-foreground text-sm mb-4 max-w-xs mx-auto">
              {guideTranslation?.description || currentGuide?.description}
            </p>
            <div className="flex gap-1 justify-center">
              <motion.div animate={{ y: [0, -5, 0] }} transition={{ duration: 0.5, repeat: Infinity, delay: 0 }} className="w-2 h-2 rounded-full bg-gold/50" />
              <motion.div animate={{ y: [0, -5, 0] }} transition={{ duration: 0.5, repeat: Infinity, delay: 0.1 }} className="w-2 h-2 rounded-full bg-gold/50" />
              <motion.div animate={{ y: [0, -5, 0] }} transition={{ duration: 0.5, repeat: Infinity, delay: 0.2 }} className="w-2 h-2 rounded-full bg-gold/50" />
            </div>
          </motion.div>
        ) : (
          <div className="space-y-4 py-4">
            {messages.map((message) => {
              // Render separator
              if (message.isSeparator) {
                return (
                  <motion.div
                    key={message.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex items-center gap-3 py-4"
                  >
                    <Separator className="flex-1 bg-gold/20" />
                    <span className="text-xs text-muted-foreground whitespace-nowrap">
                      {message.timestamp.toLocaleDateString(language === 'pl' ? 'pl-PL' : 'en-US', { 
                        day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' 
                      })}
                    </span>
                    <Separator className="flex-1 bg-gold/20" />
                  </motion.div>
                );
              }

              {/* System message with cards - render independently */}
              if (message.role === 'system' && message.cards && message.cards.length > 0) {
                return (
                  <motion.div
                    key={message.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="w-full my-2"
                  >
                    <p className="text-xs text-muted-foreground mb-2 flex items-center gap-1 justify-center">
                      <Sparkles className="w-3 h-3" />
                      {message.cards.length === 5 
                        ? (language === 'pl' ? 'Wylosowane karty' : 'Drawn cards')
                        : (language === 'pl' ? 'Dodatkowe karty' : 'Additional cards')}
                    </p>
                    <div className="flex gap-3 flex-wrap justify-center">
                      {message.cards.map((drawn, i) => (
                        <motion.div 
                          key={i} 
                          className="relative cursor-pointer group flex flex-col items-center"
                          whileHover={{ scale: 1.05 }}
                          onClick={() => handleCardClick(drawn.card, drawn.isReversed)}
                        >
                          <TarotCard
                            card={drawn.card}
                            isReversed={drawn.isReversed}
                            isRevealed={true}
                            size="sm"
                            deckStyleId={currentDeckStyleId}
                            showGeneratedImage
                          />
                          <p className="text-[0.625rem] text-muted-foreground mt-1 max-w-[60px] text-center line-clamp-1">
                            {getFullCardTranslation(drawn.card, language).name}
                          </p>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                );
              }

              {/* Skip system messages without cards */}
              if (message.role === 'system') return null;

              return (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={cn(
                    'flex flex-col gap-2',
                    message.role === 'user' && 'items-end'
                  )}
                >
                  <div className={cn(
                    'flex gap-3',
                    message.role === 'user' && 'flex-row-reverse'
                  )}>
                    {message.role === 'user' ? (
                      <UserAvatar avatarUrl={profile?.avatar_url} displayName={profile?.display_name} size="sm" />
                    ) : (
                      <div className="w-8 h-8 rounded-full shrink-0 overflow-hidden border border-gold/30">
                        <img src={currentGuide?.avatarImage} alt={guideTranslation?.name || currentGuide?.name} className="w-full h-full object-cover" />
                      </div>
                    )}
                    <div className={cn(
                      'max-w-[80%] rounded-2xl px-4 py-3',
                      message.role === 'user'
                        ? 'bg-cosmic/30 border border-cosmic/30'
                        : 'bg-card/50 border border-gold/20'
                    )}>
                      <p className="text-sm text-foreground whitespace-pre-wrap">
                        {censorProfanity(message.content)}
                      </p>
                      <span className="text-[0.625rem] text-muted-foreground mt-1 block">
                        {message.timestamp.toLocaleTimeString(language === 'pl' ? 'pl-PL' : 'en-US', { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                  </div>
                </motion.div>
              );
            })}

            {/* Streaming content */}
            {(isTyping || displayContent) && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col gap-2">
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full overflow-hidden border border-gold/30 shrink-0">
                    <img src={currentGuide?.avatarImage} alt={guideTranslation?.name || currentGuide?.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="bg-card/50 border border-gold/20 rounded-2xl px-4 py-3 max-w-[80%]">
                    {displayContent ? (
                      <p className="text-sm text-foreground whitespace-pre-wrap">
                        {displayContent}
                        <span className="inline-block w-2 h-4 bg-gold/50 animate-pulse ml-1" />
                      </p>
                    ) : (
                      <div className="flex gap-1">
                        <motion.div animate={{ y: [0, -5, 0] }} transition={{ duration: 0.5, repeat: Infinity, delay: 0 }} className="w-2 h-2 rounded-full bg-gold/50" />
                        <motion.div animate={{ y: [0, -5, 0] }} transition={{ duration: 0.5, repeat: Infinity, delay: 0.1 }} className="w-2 h-2 rounded-full bg-gold/50" />
                        <motion.div animate={{ y: [0, -5, 0] }} transition={{ duration: 0.5, repeat: Infinity, delay: 0.2 }} className="w-2 h-2 rounded-full bg-gold/50" />
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            )}



            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      {/* Input - fixed, pinned above bottom nav */}
      <div className="fixed bottom-0 left-0 right-0 z-40 p-3 bg-background/95 backdrop-blur-md border-t border-gold/10" style={{ paddingBottom: 'calc(5rem + var(--safe-area-bottom, 0px) + 0.5rem)' }}>
        <div className="max-w-lg mx-auto lg:max-w-4xl">
          {!isPremium && !canUseFeature('ai_chat') && hasReadingDone && (
            <EnergyDepletedAlert
              onBuyEnergy={() => setShowEnergyModal(true)}
              onGoPremium={() => setShowUpgradeModal(true)}
              className="mb-3"
            />
          )}

          {/* Subtle action buttons */}
          {messages.length > 0 && (
            <div className="flex items-center justify-center gap-3 mb-1.5">
              <button
                onClick={handleResetConversation}
                className="text-xs text-muted-foreground hover:text-foreground flex items-center gap-1 transition-colors"
              >
                <RefreshCw className="w-3 h-3" />
                {t('chat.newConversation')}
              </button>
              {onSaveToJournal && (
                <>
                  <span className="text-muted-foreground/30">|</span>
                  <button
                    onClick={handleSaveConversation}
                    disabled={isSaved}
                    className={cn(
                      "text-xs flex items-center gap-1 transition-colors",
                      isSaved
                        ? "text-muted-foreground/50 cursor-default"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {isSaved ? <Check className="w-3 h-3" /> : <Save className="w-3 h-3" />}
                    {isSaved ? t('chat.conversationSaved') : t('chat.saveConversation')}
                  </button>
                </>
              )}
            </div>
          )}

          <div className="flex gap-2 bg-card/90 backdrop-blur-md rounded-2xl border border-gold/20 p-2 shadow-lg">
            <Textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={
                messages.length === 0 
                  ? t('chat.askQuestion') 
                  : (language === 'pl' ? 'Napisz wiadomość...' : 'Type a message...')
              }
              disabled={isTyping || !isPhaseIdle}
              className="min-h-[44px] max-h-[120px] bg-transparent border-0 resize-none focus-visible:ring-0 text-sm"
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSend();
                }
              }}
            />
            <Button
              variant="ghost"
              size="icon"
              onClick={() => handleSend()}
              disabled={!input.trim() || isTyping || !isPhaseIdle}
              className="shrink-0 text-gold hover:text-gold hover:bg-gold/10"
            >
              <Send className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>

      <EnhancedCardPreviewDialog
        cardId={selectedCard?.cardId || null}
        isReversed={selectedCard?.isReversed || false}
        deckStyleId={currentDeckStyleId}
        showAIAnalysis={false}
        onClose={() => setSelectedCard(null)}
      />

      <UpgradeModal open={showUpgradeModal} onOpenChange={setShowUpgradeModal} feature="all_guides" />
      <EnergyPurchaseModal open={showEnergyModal} onOpenChange={setShowEnergyModal} />
    </div>
  );
}
