import { useState, useRef, useCallback, useEffect } from 'react';
import { useIsMobile } from '@/hooks/use-mobile';
import { motion, AnimatePresence } from 'framer-motion';
import { Spread, getCategoryById } from '@/data/spreads';
import { TarotCard as TarotCardType, drawRandomCards, getCardById } from '@/data/tarotCards';
import { guides } from '@/data/guides';
import { TarotCard } from '@/components/TarotCard';
import { GuideSelector } from '@/components/GuideSelector';
import { PageHeader } from '@/components/PageHeader';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Shuffle, Sparkles, Send, Save, Check, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { censorProfanity } from '@/lib/profanityFilter';
import { streamTarotInterpretation } from '@/lib/streamTarot';
import { useToast } from '@/hooks/use-toast';
import { useSoundEffects } from '@/hooks/useSoundEffects';
import { useLanguage } from '@/contexts/LanguageContext';
import { getGuideTranslation } from '@/data/guideTranslations';
import { getFullCardTranslation, orientationTranslations } from '@/data/cardTranslations';
import { getTranslatedCategory, getTranslatedSpreadName, getSpreadUI, getTranslatedPosition, getTranslatedSpreadDescription } from '@/data/spreadTranslations';
import { guideDeckMap } from '@/data/deckStyles';
import { CustomField } from '@/hooks/useCustomSpreads';
import { validateFieldValue, FieldValidationRules } from '@/lib/schemas/customFieldSchema';
import { useFlowGuidance } from '@/hooks/useFlowGuidance';
import { PhaseGuidance } from '@/components/spread/PhaseGuidance';
import { IntentValidator } from '@/components/spread/IntentValidator';
import { GuideSuggestion } from '@/components/spread/GuideSuggestion';
import { FieldHelpButton } from '@/components/spread/FieldHelpButton';
import { FollowUpProgress } from '@/components/spread/FollowUpProgress';
import { FollowUpExhausted } from '@/components/spread/FollowUpExhausted';
import { FollowUpCardReveal } from '@/components/spread/FollowUpCardReveal';
import { FollowUpCardsRow } from '@/components/spread/FollowUpCardsRow';
import { InitialCardsRow } from '@/components/spread/InitialCardsRow';
import { IntentionModal } from '@/components/spread/IntentionModal';
import { EnhancedCardPreviewDialog } from '@/components/spread/EnhancedCardPreviewDialog';
import { useSpreadSession } from '@/hooks/useSpreadSession';
import { useProfile } from '@/hooks/useProfile';
import { UserAvatar } from '@/components/UserAvatar';
import { useSubscription } from '@/hooks/useSubscription';
import { useEnergy } from '@/hooks/useEnergy';
import { EnergyBar, UpgradeModal, EnergyPurchaseModal, EnergyDepletedAlert } from '@/components/premium';
import type { SessionCard, SessionMessage } from '@/types/spreadSession';

interface SpreadViewProps {
  spread: Spread & { custom_fields?: CustomField[] };
  onBack: () => void;
  onSaveToJournal?: (entry: {
    spreadName: string;
    question: string;
    cards: string[];
    notes: string;
    aiAnalysis: string;
    type: 'spread';
  }) => void;
}

type Phase = 'description' | 'fields' | 'guide' | 'draw' | 'reveal' | 'reading';

interface DrawnCard {
  card: TarotCardType;
  isReversed: boolean;
  position: number;
}

const FOLLOW_UP_CARD_COUNT = 3;

export function SpreadView({ spread, onBack, onSaveToJournal }: SpreadViewProps) {
  const isMobile = useIsMobile();
  const { t, language } = useLanguage();
  const category = getCategoryById(spread.categoryId);
  const translatedCategory = getTranslatedCategory(spread.categoryId, language);
  const translatedSpreadName = getTranslatedSpreadName(spread.id, language, spread.name);
  const spreadDescription = getTranslatedSpreadDescription(spread.id, language);
  
  // Premium subscription hooks
  const { isPremium, canUseGuide, canUseSpread, getMaxFollowUps } = useSubscription();
  const { canUseFeature, consumeEnergy, totalPoints, getFeatureCost } = useEnergy();
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const [showEnergyModal, setShowEnergyModal] = useState(false);
  
  // Derive max follow-ups from subscription
  const MAX_FOLLOW_UPS = getMaxFollowUps();
  
  // Session management
  const { 
    currentSession, 
    createSession, 
    addMessage, 
    processFollowUp: _processFollowUp,
    completeSession,
  } = useSpreadSession();
  
  // Check if spread has custom fields
  const hasCustomFields = spread.custom_fields && spread.custom_fields.length > 0;
  
  // Check if this spread is available for free users
  const isSpreadAvailable = canUseSpread(spread.cardCount);
  
  // Restore phase and drawnCards from sessionStorage
  const getInitialSpreadState = () => {
    try {
      const saved = sessionStorage.getItem('taromea_spread_state');
      if (saved) {
        const parsed = JSON.parse(saved);
        return parsed;
      }
    } catch {}
    return null;
  };

  const savedSpreadState = getInitialSpreadState();

  const [phase, setPhaseRaw] = useState<Phase>(() => {
    if (savedSpreadState?.phase && savedSpreadState?.drawnCards?.length > 0) {
      // If was in reading phase, restore to reading; if in reveal, restore to reveal
      const p = savedSpreadState.phase as Phase;
      if (p === 'reading' || p === 'reveal') return p;
      if (p === 'draw' || p === 'guide' || p === 'fields') return p;
    }
    return 'description';
  });
  const [selectedGuide, setSelectedGuide] = useState(() => savedSpreadState?.selectedGuide || 'modern_oracle');
  const [drawnCards, setDrawnCards] = useState<DrawnCard[]>(() => {
    if (savedSpreadState?.drawnCards) {
      // Reconstruct DrawnCard objects from saved card IDs
      return savedSpreadState.drawnCards.map((saved: { cardId: string; isReversed: boolean; position: number }) => {
        const card = getCardById(saved.cardId);
        if (!card) return null;
        return { card, isReversed: saved.isReversed, position: saved.position };
      }).filter(Boolean) as DrawnCard[];
    }
    return [];
  });
  const [revealedCount, setRevealedCount] = useState(() => {
    if (savedSpreadState?.revealedCount !== undefined) return savedSpreadState.revealedCount;
    return 0;
  });
  const [interpretation, setInterpretation] = useState(() => savedSpreadState?.interpretation || '');
  const [isStreaming, setIsStreaming] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  // Wrapper to persist phase changes
  const setPhase = (p: Phase) => {
    setPhaseRaw(p);
    try {
      const current = JSON.parse(sessionStorage.getItem('taromea_spread_state') || '{}');
      sessionStorage.setItem('taromea_spread_state', JSON.stringify({ ...current, phase: p }));
    } catch {}
  };

  // Persist drawnCards whenever they change
  const persistSpreadState = () => {
    try {
      sessionStorage.setItem('taromea_spread_state', JSON.stringify({
        phase,
        selectedGuide,
        drawnCards: drawnCards.map(d => ({ cardId: d.card.id, isReversed: d.isReversed, position: d.position })),
        revealedCount,
        interpretation,
      }));
    } catch {}
  };

  // Save state on key changes
  useEffect(() => {
    persistSpreadState();
  }, [phase, drawnCards, revealedCount, interpretation, selectedGuide]);

  // Clear on unmount (back)
  const originalOnBack = onBack;
  const handleOnBack = () => {
    sessionStorage.removeItem('taromea_spread_state');
    originalOnBack();
  };
  const [followUpQuestion, setFollowUpQuestion] = useState('');
  const [selectedCard, setSelectedCard] = useState<DrawnCard | null>(null);
  const [customFieldValues, setCustomFieldValues] = useState<Record<string, string | boolean>>({});
  const [fieldErrors, setFieldErrors] = useState<Record<string, string | undefined>>({});
  const [intentValidation, setIntentValidation] = useState<{ isValid: boolean; message: string; suggestion?: string } | null>(null);
  const [isValidatingIntent, setIsValidatingIntent] = useState(false);
  const [suggestedGuide, setSuggestedGuide] = useState<{ id: string; name: string; reason: string; confidence: 'high' | 'medium' | 'low' } | null>(null);
  const [isSuggestingGuide, setIsSuggestingGuide] = useState(false);
  const [phaseGuidance, setPhaseGuidance] = useState<string | null>(null);
  const [isLoadingGuidance, setIsLoadingGuidance] = useState(false);
  const [drawPreparation, setDrawPreparation] = useState<string | null>(null);
  const [isLoadingPreparation, setIsLoadingPreparation] = useState(false);
  
  // Intention modal state
  const [showIntentionModal, setShowIntentionModal] = useState(false);
  const [userIntention, setUserIntention] = useState<string>('');
  
  // Follow-up card reveal animation state
  const [isRevealingFollowUpCards, setIsRevealingFollowUpCards] = useState(false);
  const [pendingFollowUpCards, setPendingFollowUpCards] = useState<SessionCard[]>([]);
  const [pendingFollowUpQuestion, setPendingFollowUpQuestion] = useState('');
  
  // Enhanced card preview state
  const [selectedCardForPreview, setSelectedCardForPreview] = useState<{
    cardId: string;
    isReversed: boolean;
    positionName?: string;
    positionDescription?: string;
  } | null>(null);
  
  // Chat session state
  const [chatMessages, setChatMessages] = useState<SessionMessage[]>([]);
  const [followUpCount, setFollowUpCount] = useState(0);
  const [followUpCards, setFollowUpCards] = useState<SessionCard[]>([]);
  
  const streamingContentRef = useRef('');
  const chatContainerRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();
  const { playReveal, playMystic } = useSoundEffects();
  const { validateUserIntent, suggestGuide: suggestGuideAI, getStepGuidance, getPreparation, isLoading: _isGuidanceLoading } = useFlowGuidance();
  const { profile } = useProfile();

  const currentGuide = guides.find(g => g.id === selectedGuide);
  const guideTranslation = getGuideTranslation(selectedGuide, language);
  
  // Get deck style ID based on selected guide
  const currentDeckStyleId = guideDeckMap[selectedGuide] || 'classic-golden';
  
  // Computed values
  const remainingFollowUps = MAX_FOLLOW_UPS - followUpCount;
  const isFollowUpExhausted = remainingFollowUps <= 0;
  
  // Scroll to bottom of chat when messages change
  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [chatMessages, interpretation]);
  
  // Get field label based on language
  const getFieldLabel = (field: CustomField) => {
    if (language === 'en' && field.label_en) return field.label_en;
    return field.label;
  };
  
  // Handle custom field value change with validation
  const handleFieldChange = (fieldId: string, value: string | boolean) => {
    setCustomFieldValues(prev => ({ ...prev, [fieldId]: value }));
    
    // Find the field and validate
    const field = spread.custom_fields?.find(f => f.id === fieldId);
    if (field) {
      const validation = field.validation as FieldValidationRules | undefined;
      const result = validateFieldValue(value, field.type, validation);
      setFieldErrors(prev => ({ ...prev, [fieldId]: result.error }));
    }
  };
  
  // Get validation error for a field
  const getFieldError = (fieldId: string): string | undefined => {
    return fieldErrors[fieldId];
  };
  
  // Check if all fields are valid (no errors and required fields filled)
  const areFieldsValid = (): boolean => {
    if (!spread.custom_fields) return true;
    
    // Check for validation errors
    const hasErrors = Object.values(fieldErrors).some(err => !!err);
    if (hasErrors) return false;
    
    // Check required fields
    return spread.custom_fields
      .filter(f => f.required)
      .every(f => {
        const value = customFieldValues[f.id];
        if (f.type === 'checkbox') return value === true;
        return value && String(value).trim() !== '';
      });
  };
  
  // Legacy function for backward compatibility
  const areRequiredFieldsFilled = () => {
    return areFieldsValid();
  };
  
  // Get the main question field if exists
  const getQuestionField = () => {
    return spread.custom_fields?.find(f => 
      f.type === 'textarea' && 
      (f.purpose?.toLowerCase().includes('pytanie') || 
       f.purpose?.toLowerCase().includes('question') ||
       f.id.includes('question') ||
       f.label?.toLowerCase().includes('pytanie'))
    );
  };
  
  // Validate user intent/question
  const handleValidateIntent = useCallback(async () => {
    const questionField = getQuestionField();
    if (!questionField) return;
    
    const question = customFieldValues[questionField.id];
    if (!question || String(question).trim().length < 10) return;
    
    setIsValidatingIntent(true);
    setIntentValidation(null);
    
    try {
      const result = await validateUserIntent(
        String(question),
        translatedSpreadName,
        spreadDescription,
        language
      );
      
      if (result) {
        setIntentValidation(result);
      }
    } finally {
      setIsValidatingIntent(false);
    }
  }, [customFieldValues, translatedSpreadName, spreadDescription, language, validateUserIntent]);
  
  // Apply suggestion to question field
  const handleApplySuggestion = (suggestion: string) => {
    const questionField = getQuestionField();
    if (questionField) {
      handleFieldChange(questionField.id, suggestion);
      setIntentValidation(null);
    }
  };
  
  // Load guide suggestion when entering guide phase
  useEffect(() => {
    if (phase === 'guide' && !suggestedGuide && !isSuggestingGuide) {
      setIsSuggestingGuide(true);
      suggestGuideAI(translatedSpreadName, customFieldValues, guides, language)
        .then(result => {
          if (result?.guideId) {
            const guide = guides.find(g => g.id === result.guideId);
            if (guide) {
              setSuggestedGuide({
                id: result.guideId,
                name: guide.fullName || guide.name,
                reason: result.reason,
                confidence: result.confidence,
              });
            }
          }
        })
        .finally(() => setIsSuggestingGuide(false));
    }
  }, [phase, suggestedGuide, isSuggestingGuide, translatedSpreadName, customFieldValues, language, suggestGuideAI]);
  
  // Load phase guidance
  useEffect(() => {
    if (phase === 'fields' && hasCustomFields && !phaseGuidance) {
      setIsLoadingGuidance(true);
      getStepGuidance({
        step: 'fields',
        spreadName: translatedSpreadName,
        spreadDescription,
        language,
      }).then(result => {
        if (result) setPhaseGuidance(result);
      }).finally(() => setIsLoadingGuidance(false));
    }
  }, [phase, hasCustomFields, phaseGuidance, translatedSpreadName, spreadDescription, language, getStepGuidance]);
  
  // Load spiritual preparation for draw phase
  useEffect(() => {
    if (phase === 'draw' && !drawPreparation && !isLoadingPreparation) {
      setIsLoadingPreparation(true);
      
      // Get user's question from custom fields if available
      const questionField = getQuestionField();
      const userQuestion = questionField ? String(customFieldValues[questionField.id] || '') : undefined;
      
      getPreparation(
        translatedSpreadName,
        spreadDescription,
        userQuestion,
        language
      ).then(result => {
        if (result?.message) {
          setDrawPreparation(result.message);
        }
      }).finally(() => setIsLoadingPreparation(false));
    }
  }, [phase, drawPreparation, isLoadingPreparation, translatedSpreadName, spreadDescription, customFieldValues, language, getPreparation]);
  
  // Build custom context for AI from field values
  const buildCustomFieldsContext = () => {
    if (!spread.custom_fields || spread.custom_fields.length === 0) return '';
    
    // Group fields by purpose for better AI context
    const questionFields: string[] = [];
    const contextFields: string[] = [];
    const otherFields: string[] = [];
    
    spread.custom_fields.forEach(field => {
      const value = customFieldValues[field.id];
      if (value === undefined || value === '' || value === false) return;
      
      const displayValue = field.type === 'checkbox' ? (value ? 'Tak' : 'Nie') : String(value);
      const fieldStr = `${getFieldLabel(field)}: ${displayValue}`;
      
      if (field.purpose?.toLowerCase().includes('pytanie') || field.purpose?.toLowerCase().includes('question')) {
        questionFields.push(fieldStr);
      } else if (field.purpose?.toLowerCase().includes('kontekst') || field.purpose?.toLowerCase().includes('context')) {
        contextFields.push(fieldStr);
      } else {
        otherFields.push(fieldStr);
      }
    });
    
    const sections = [];
    if (questionFields.length > 0) {
      sections.push(`\n=== ${t('spread.aiUserQuestion')} ===\n${questionFields.join('\n')}`);
    }
    if (contextFields.length > 0) {
      sections.push(`\n=== ${t('spread.aiSituationContext')} ===\n${contextFields.join('\n')}`);
    }
    if (otherFields.length > 0) {
      sections.push(`\n=== ${t('spread.aiAdditionalInfo')} ===\n${otherFields.join('\n')}`);
    }
    
    return sections.length > 0 ? sections.join('\n') : '';
  };

  // Get translated card name
  const formatCardName = (card: TarotCardType, isReversed: boolean) => {
    const translation = getFullCardTranslation(card, language);
    const orientation = orientationTranslations[isReversed ? 'reversed' : 'upright'][language];
    return `${translation.name} (${orientation})`;
  };
  
  // Get follow-up position name
  const getFollowUpPositionName = (index: number) => {
    const names = [
      t('followUp.clarification'),
      t('followUp.guidance'),
      t('followUp.perspective')
    ];
    return names[index] || `${t('followUp.cardFallback')} ${index + 1}`;
  };

  const handleDrawCards = async () => {
    // Check and consume energy for spread
    if (!canUseFeature('spread')) {
      setShowUpgradeModal(true);
      return;
    }
    
    const consumed = await consumeEnergy('spread');
    if (!consumed && !isPremium) {
      setShowUpgradeModal(true);
      return;
    }
    
    playMystic();
    const cards = drawRandomCards(spread.cardCount);
    const drawn = cards.map((card, index) => ({
      card,
      isReversed: Math.random() > 0.7,
      position: index + 1
    }));
    setDrawnCards(drawn);
    setRevealedCount(0);
    setPhase('reveal');
    
    // Create session cards for database
    const sessionCards: SessionCard[] = drawn.map((d, i) => ({
      cardId: d.card.id,
      isReversed: d.isReversed,
      positionIndex: i,
      positionName: getTranslatedPosition(spread.id, i, language, spread.positions[i]).title,
    }));
    
    // Get user intention from question field
    const questionField = getQuestionField();
    const userIntention = questionField ? String(customFieldValues[questionField.id] || '') : undefined;
    
    // Create session in database
    await createSession({
      spreadId: spread.id,
      spreadName: translatedSpreadName,
      categoryId: spread.categoryId,
      guideId: selectedGuide,
      userIntention,
      customFieldValues,
      drawnCards: sessionCards,
      deckStyleId: currentDeckStyleId,
      aiSuggestedGuideId: suggestedGuide?.id,
      aiSuggestionAccepted: suggestedGuide?.id === selectedGuide,
    });
    
    // Auto-reveal cards with animation delay
    drawn.forEach((_, index) => {
      setTimeout(() => {
        playReveal();
        setRevealedCount(prev => prev + 1);
      }, 800 + index * 600);
    });
  };

  const handleRevealNext = () => {
    if (revealedCount < drawnCards.length) {
      playReveal();
      setRevealedCount(prev => prev + 1);
    }
  };

  const handleRevealAll = () => {
    playReveal();
    setRevealedCount(drawnCards.length);
  };

  const handleStartReading = useCallback(async () => {
    setPhase('reading');
    setIsStreaming(true);
    streamingContentRef.current = '';
    setInterpretation('');

    const cardDescriptions = drawnCards.map((drawn, i) => {
      const translatedPos = getTranslatedPosition(spread.id, i, language, spread.positions[i] || { title: `${getSpreadUI('position', language)} ${i + 1}`, description: '' });
      const translation = getFullCardTranslation(drawn.card, language);
      const orientation = orientationTranslations[drawn.isReversed ? 'reversed' : 'upright'][language];
      const meaning = drawn.isReversed ? translation.reversed : translation.upright;
      return `${translatedPos.title}: ${translation.name} (${orientation}) - ${meaning}`;
    });

    // Add custom fields context to the question
    const customContext = buildCustomFieldsContext();
    const fullQuestion = getSpreadUI('generalQuestion', language) + customContext;

    try {
      await streamTarotInterpretation({
        guideId: guideTranslation?.systemPrompt ? selectedGuide : 'modern_oracle',
        guideName: guideTranslation?.fullName || currentGuide?.fullName || currentGuide?.name || 'Guide',
        guidePrompt: guideTranslation?.systemPrompt || currentGuide?.systemPrompt || '',
        spreadName: translatedSpreadName,
        question: fullQuestion,
        cards: cardDescriptions,
        type: 'spread',
        language,
        onDelta: (chunk) => {
          streamingContentRef.current += chunk;
          setInterpretation(streamingContentRef.current);
        },
        onDone: async () => {
          setIsStreaming(false);
          // Add AI response to chat messages
          const aiMessage: SessionMessage = {
            id: crypto.randomUUID(),
            role: 'assistant',
            content: streamingContentRef.current,
            timestamp: new Date().toISOString(),
          };
          setChatMessages([aiMessage]);
          
          // Save to session
          if (currentSession) {
            await addMessage(currentSession.id, 'assistant', streamingContentRef.current);
          }
        },
        onError: (error) => {
          toast({
            title: getSpreadUI('saved', language) === 'Saved' ? 'Error' : 'Błąd',
            description: error,
            variant: "destructive"
          });
          setIsStreaming(false);
          const fallbackInterpretation = `${guideTranslation?.greeting || currentGuide?.greeting || 'Welcome...'}\n\n${drawnCards.map((drawn, i) => {
            const translatedPos = getTranslatedPosition(spread.id, i, language, spread.positions[i] || { title: `${getSpreadUI('position', language)} ${i + 1}`, description: '' });
            const translation = getFullCardTranslation(drawn.card, language);
            const meaning = drawn.isReversed ? translation.reversed : translation.upright;
            return `**${translatedPos.title} - ${translation.name}${drawn.isReversed ? ` (${orientationTranslations.reversed[language]})` : ''}:**\n${meaning}`;
          }).join('\n\n')}`;
          setInterpretation(fallbackInterpretation);
        }
      });
    } catch (error) {
      setIsStreaming(false);
    }
  }, [currentGuide, guideTranslation, drawnCards, spread, toast, language, translatedSpreadName, selectedGuide, customFieldValues, currentSession, addMessage]);

  const handleFollowUpQuestion = useCallback(async () => {
    if (!followUpQuestion.trim() || isStreaming || isFollowUpExhausted) return;

    // Check and consume energy for follow-up
    if (!canUseFeature('follow_up')) {
      setShowUpgradeModal(true);
      return;
    }
    
    const consumed = await consumeEnergy('follow_up');
    if (!consumed && !isPremium) {
      setShowUpgradeModal(true);
      return;
    }

    // Draw 3 new cards for this follow-up
    const newCards = drawRandomCards(FOLLOW_UP_CARD_COUNT);
    const baseIndex = drawnCards.length + followUpCards.length;
    
    const newSessionCards: SessionCard[] = newCards.map((card, i) => ({
      cardId: card.id,
      isReversed: Math.random() > 0.7,
      positionIndex: baseIndex + i,
      positionName: getFollowUpPositionName(i),
    }));
    
    // Store pending cards and question for reveal animation
    setPendingFollowUpCards(newSessionCards);
    setPendingFollowUpQuestion(followUpQuestion);
    setFollowUpQuestion('');
    
    // Start reveal animation
    setIsRevealingFollowUpCards(true);
  }, [followUpQuestion, isStreaming, isFollowUpExhausted, drawnCards.length, followUpCards.length, canUseFeature, consumeEnergy, isPremium]);

  // Handle reveal animation complete - now start AI streaming
  const handleFollowUpRevealComplete = useCallback(async () => {
    setIsRevealingFollowUpCards(false);
    
    const newSessionCards = pendingFollowUpCards;
    const question = pendingFollowUpQuestion;
    
    // Add user message (without cards - they're shown separately)
    const userMessage: SessionMessage = {
      id: crypto.randomUUID(),
      role: 'user',
      content: question,
      timestamp: new Date().toISOString(),
    };
    
    // Add cards reveal message
    const cardsMessage: SessionMessage = {
      id: crypto.randomUUID(),
      role: 'system',
      content: '',
      timestamp: new Date().toISOString(),
      cards: newSessionCards,
    };
    
    setChatMessages(prev => [...prev, userMessage, cardsMessage]);
    setFollowUpCards(prev => [...prev, ...newSessionCards]);
    setFollowUpCount(prev => prev + 1);

    setIsStreaming(true);
    const previousInterpretation = interpretation;
    
    // Build new cards context
    const newCardsContext = newSessionCards.map((sc, i) => {
      const card = getCardById(sc.cardId);
      if (!card) return '';
      const translation = getFullCardTranslation(card, language);
      const orientation = orientationTranslations[sc.isReversed ? 'reversed' : 'upright'][language];
      return `${getFollowUpPositionName(i)}: ${translation.name} (${orientation})`;
    }).join(', ');

    const allCardsDescriptions = [
      ...drawnCards.map((drawn, i) => {
        const translatedPos = getTranslatedPosition(spread.id, i, language, spread.positions[i] || { title: `${getSpreadUI('position', language)} ${i + 1}`, description: '' });
        const translation = getFullCardTranslation(drawn.card, language);
        const orientation = orientationTranslations[drawn.isReversed ? 'reversed' : 'upright'][language];
        return `${translatedPos.title}: ${translation.name} (${orientation})`;
      }),
      ...newSessionCards.map((sc, i) => {
        const card = getCardById(sc.cardId);
        if (!card) return '';
        const translation = getFullCardTranslation(card, language);
        const orientation = orientationTranslations[sc.isReversed ? 'reversed' : 'upright'][language];
        return `${getFollowUpPositionName(i)} (nowa): ${translation.name} (${orientation})`;
      })
    ];

    // Start streaming response
    streamingContentRef.current = '';

    try {
      await streamTarotInterpretation({
        guideId: guideTranslation?.systemPrompt ? selectedGuide : 'modern_oracle',
        guideName: guideTranslation?.fullName || currentGuide?.fullName || currentGuide?.name || 'Guide',
        guidePrompt: guideTranslation?.systemPrompt || currentGuide?.systemPrompt || '',
        messages: [
          { role: 'system', content: `Previous interpretation:\n${previousInterpretation}` },
          { role: 'user', content: `Question about spread "${translatedSpreadName}" with cards: ${allCardsDescriptions.join(', ')}. 
          
New cards drawn for this question: ${newCardsContext}

User's follow-up question: ${question}

Please incorporate the new cards into your response and answer the user's question.` }
        ],
        type: 'chat',
        language,
        onDelta: (chunk) => {
          streamingContentRef.current += chunk;
        },
        onDone: async () => {
          setIsStreaming(false);
          
          // Add AI response to chat
          const aiMessage: SessionMessage = {
            id: crypto.randomUUID(),
            role: 'assistant',
            content: streamingContentRef.current,
            timestamp: new Date().toISOString(),
          };
          setChatMessages(prev => [...prev, aiMessage]);
          
          // Update interpretation with full chat history
          setInterpretation(prev => `${prev}\n\n---\n\n**${language === 'pl' ? 'Twoje dopytanie' : 'Your follow-up'}:** ${question}\n\n**${language === 'pl' ? 'Dodatkowe karty' : 'Additional cards'}:** ${newCardsContext}\n\n${streamingContentRef.current}`);
          
          // Save to session
          if (currentSession) {
            await addMessage(currentSession.id, 'user', question, newSessionCards);
            await addMessage(currentSession.id, 'assistant', streamingContentRef.current);
          }
        },
        onError: (error) => {
          toast({
            title: language === 'pl' ? 'Błąd' : 'Error',
            description: error,
            variant: "destructive"
          });
          setIsStreaming(false);
        }
      });
    } catch (error) {
      setIsStreaming(false);
    }
  }, [pendingFollowUpCards, pendingFollowUpQuestion, isStreaming, interpretation, currentGuide, guideTranslation, drawnCards, spread, toast, language, translatedSpreadName, selectedGuide, followUpCards, currentSession, addMessage]);

  const handleSaveToJournal = async () => {
    if (onSaveToJournal && !isSaved) {
      onSaveToJournal({
        spreadName: translatedSpreadName,
        question: getSpreadUI('generalQuestion', language),
        cards: drawnCards.map(d => formatCardName(d.card, d.isReversed)),
        notes: '',
        aiAnalysis: interpretation,
        type: 'spread'
      });
      setIsSaved(true);
      
      // Complete the session
      if (currentSession) {
        await completeSession(currentSession.id);
      }
      
      toast({
        title: getSpreadUI('saved', language),
        description: getSpreadUI('spreadSaved', language)
      });
    }
  };

  return (
    <div className="flex-1">
      <PageHeader
        title={translatedSpreadName}
        subtitle={translatedCategory.name}
        onBack={handleOnBack}
      />

      <div className="px-4">
        <AnimatePresence mode="wait">
          {/* Phase 1: Description */}
          {phase === 'description' && (
            <motion.div
              key="description"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="text-center py-6">
                <span className="text-5xl mb-4 block">{category?.icon}</span>
                <h2 className="font-display text-xl text-gold mb-3">
                  {translatedSpreadName}
                </h2>
                {spreadDescription && (
                  <p className="text-muted-foreground text-sm max-w-md mx-auto leading-relaxed">
                    {spreadDescription}
                  </p>
                )}
              </div>

              {/* Spread positions preview */}
              <div className="bg-card/30 rounded-xl p-4 border border-gold/10">
                <h3 className="font-display text-sm text-gold mb-3">
                  {getSpreadUI('positionsInSpread', language)} ({spread.cardCount})
                </h3>
                <div className="space-y-2">
                  {spread.positions.map((pos, idx) => {
                    const translatedPos = getTranslatedPosition(spread.id, idx, language, pos);
                    return (
                      <div key={pos.index} className="flex gap-2 text-sm">
                        <span className="text-gold w-5">{pos.index}.</span>
                        <span className="text-foreground">{translatedPos.title}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <Button
                variant="mystical"
                size={isMobile ? "lg" : "xl"}
                className="w-full"
                onClick={() => setPhase(hasCustomFields ? 'fields' : 'guide')}
              >
                <ArrowRight className="w-5 h-5" />
                {language === 'pl' ? 'Kontynuuj' : 'Continue'}
              </Button>
            </motion.div>
          )}

          {/* Phase 1.5: Custom Fields (if any) */}
          {phase === 'fields' && hasCustomFields && (
            <motion.div
              key="fields"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="text-center py-4">
                <h2 className="font-display text-xl text-gold mb-2">
                  {t('spread.additionalInfo')}
                </h2>
                <p className="text-muted-foreground text-sm">
                  {t('spread.fillFieldsForPrecision')}
                </p>
              </div>

              {/* AI Phase Guidance */}
              <PhaseGuidance 
                content={phaseGuidance} 
                isLoading={isLoadingGuidance}
                variant="highlight"
              />

              <div className="bg-card/30 rounded-xl p-4 border border-gold/10 space-y-4">
                {spread.custom_fields?.map((field) => {
                  const isQuestionField = getQuestionField()?.id === field.id;
                  
                  return (
                    <div key={field.id} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <Label className="text-sm text-foreground flex items-center gap-1">
                          {getFieldLabel(field)}
                          {field.required && <span className="text-destructive">*</span>}
                        </Label>
                        <FieldHelpButton field={field} spreadName={translatedSpreadName} />
                      </div>
                    
                    {field.type === 'text' && (
                      <div className="space-y-1">
                        <Input
                          placeholder={field.placeholder || ''}
                          value={String(customFieldValues[field.id] || '')}
                          onChange={(e) => handleFieldChange(field.id, e.target.value)}
                          className={cn(
                            "bg-card/50 border-gold/20 focus:border-gold/50",
                            getFieldError(field.id) && "border-destructive focus:border-destructive"
                          )}
                        />
                        {getFieldError(field.id) && (
                          <p className="text-xs text-destructive">{getFieldError(field.id)}</p>
                        )}
                      </div>
                    )}
                    
                    {field.type === 'textarea' && (
                      <div className="space-y-1">
                        <Textarea
                          placeholder={field.placeholder || ''}
                          value={String(customFieldValues[field.id] || '')}
                          onChange={(e) => handleFieldChange(field.id, e.target.value)}
                          className={cn(
                            "bg-card/50 border-gold/20 focus:border-gold/50 min-h-[80px] resize-none",
                            getFieldError(field.id) && "border-destructive focus:border-destructive"
                          )}
                        />
                        {getFieldError(field.id) && (
                          <p className="text-xs text-destructive">{getFieldError(field.id)}</p>
                        )}
                      </div>
                    )}
                    
                    {field.type === 'select' && field.options && (
                      <Select
                        value={String(customFieldValues[field.id] || '')}
                        onValueChange={(value) => handleFieldChange(field.id, value)}
                      >
                        <SelectTrigger className="bg-card/50 border-gold/20">
                          <SelectValue placeholder={field.placeholder || (language === 'pl' ? 'Wybierz...' : 'Select...')} />
                        </SelectTrigger>
                        <SelectContent>
                          {field.options.map((option) => (
                            <SelectItem key={option} value={option}>
                              {option}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    )}
                    
                    {field.type === 'checkbox' && (
                      <div className="flex items-center gap-2">
                        <Checkbox
                          id={field.id}
                          checked={customFieldValues[field.id] === true}
                          onCheckedChange={(checked) => handleFieldChange(field.id, checked === true)}
                        />
                        <label htmlFor={field.id} className="text-sm text-muted-foreground cursor-pointer">
                          {field.placeholder || (language === 'pl' ? 'Tak' : 'Yes')}
                        </label>
                      </div>
                    )}
                    
                    {field.type === 'date' && (
                      <div className="space-y-1">
                        <Input
                          type="date"
                          value={String(customFieldValues[field.id] || '')}
                          onChange={(e) => handleFieldChange(field.id, e.target.value)}
                          className={cn(
                            "bg-card/50 border-gold/20 focus:border-gold/50",
                            getFieldError(field.id) && "border-destructive focus:border-destructive"
                          )}
                        />
                        {getFieldError(field.id) && (
                          <p className="text-xs text-destructive">{getFieldError(field.id)}</p>
                        )}
                      </div>
                    )}
                    
                      {/* Intent validation for question fields */}
                      {isQuestionField && (
                        <IntentValidator 
                          validation={intentValidation}
                          isValidating={isValidatingIntent}
                          onApplySuggestion={handleApplySuggestion}
                          onDismiss={() => setIntentValidation(null)}
                        />
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Validate intent button for question fields */}
              {getQuestionField() && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleValidateIntent}
                  disabled={isValidatingIntent || !customFieldValues[getQuestionField()!.id]}
                  className="w-full"
                >
                  {isValidatingIntent 
                    ? (language === 'pl' ? 'Sprawdzam...' : 'Checking...')
                    : (language === 'pl' ? 'Sprawdź czy pytanie jest jasne' : 'Check if question is clear')}
                </Button>
              )}

              <Button
                variant="mystical"
                size={isMobile ? "lg" : "xl"}
                className="w-full"
                onClick={() => setPhase('guide')}
                disabled={!areRequiredFieldsFilled()}
              >
                {getSpreadUI('chooseMentor', language)}
              </Button>
            </motion.div>
          )}

          {/* Phase 2: Guide Selection - only accessible before draw */}
          {phase === 'guide' && (
            <motion.div
              key="guide"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="text-center py-4">
                <h2 className="font-display text-xl text-gold mb-2">
                  {getSpreadUI('chooseMentor', language)}
                </h2>
                <p className="text-muted-foreground text-sm">
                  {getSpreadUI('mentorUniqueStyle', language)}
                </p>
              </div>

              {/* AI Guide Suggestion */}
              <GuideSuggestion
                suggestedGuideName={suggestedGuide?.name}
                reason={suggestedGuide?.reason}
                confidence={suggestedGuide?.confidence}
                isLoading={isSuggestingGuide}
              />

              <GuideSelector
                guides={guides}
                selectedId={selectedGuide}
                suggestedId={suggestedGuide?.id}
                onSelect={setSelectedGuide}
                canUseGuide={canUseGuide}
                onPremiumAttempt={() => setShowUpgradeModal(true)}
              />

              <Button
                variant="mystical"
                size={isMobile ? "lg" : "xl"}
                className="w-full"
                onClick={() => setShowIntentionModal(true)}
              >
                <Shuffle className="w-5 h-5" />
                {getSpreadUI('proceedToCards', language)}
              </Button>
            </motion.div>
          )}

          {/* Phase 3: Draw */}
          {phase === 'draw' && (
            <motion.div
              key="draw"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-8 py-8"
            >
              <div className="text-center">
                <motion.div
                  animate={{ 
                    rotateY: [0, 180, 360],
                    scale: [1, 1.1, 1]
                  }}
                  transition={{ 
                    duration: 2, 
                    repeat: Infinity,
                    ease: 'easeInOut'
                  }}
                  className="text-6xl mb-6 inline-block"
                >
                  🎴
                </motion.div>
                <h2 className="font-display text-xl text-gold mb-2">
                  {getSpreadUI('prepareYourself', language)}
                </h2>
                
                {/* Dynamic spiritual preparation */}
                {isLoadingPreparation ? (
                  <div className="flex items-center justify-center gap-2 text-muted-foreground text-sm py-4">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                      className="w-4 h-4 border-2 border-gold/30 border-t-gold rounded-full"
                    />
                    <span>{language === 'pl' ? 'Przygotowuję przestrzeń...' : 'Preparing the space...'}</span>
                  </div>
                ) : drawPreparation ? (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="bg-gold/5 border border-gold/10 rounded-xl p-4 max-w-md mx-auto mt-4"
                  >
                    <p className="text-foreground/90 text-sm leading-relaxed italic">
                      ✨ {drawPreparation}
                    </p>
                  </motion.div>
                ) : (
                  <p className="text-muted-foreground text-sm max-w-xs mx-auto">
                    {getSpreadUI('closeEyes', language)}
                  </p>
                )}
              </div>

              <Button
                variant="mystical"
                size={isMobile ? "lg" : "xl"}
                className="w-full"
                onClick={handleDrawCards}
              >
                <Sparkles className="w-5 h-5" />
                {getSpreadUI('drawCards', language) || getSpreadUI('revealCards', language)} {spread.cardCount} {getSpreadUI('cards', language)}
              </Button>
            </motion.div>
          )}

          {/* Phase 4: Reveal */}
          {phase === 'reveal' && (
            <motion.div
              key="reveal"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-6"
            >
              {/* Animated background effect */}
              <div className="fixed inset-0 pointer-events-none overflow-hidden">
                <motion.div
                  className="absolute inset-0"
                  animate={{
                    background: [
                      'radial-gradient(circle at 50% 50%, hsl(263 60% 15% / 0.3) 0%, transparent 50%)',
                      'radial-gradient(circle at 30% 70%, hsl(263 60% 20% / 0.4) 0%, transparent 50%)',
                      'radial-gradient(circle at 70% 30%, hsl(43 74% 20% / 0.3) 0%, transparent 50%)',
                      'radial-gradient(circle at 50% 50%, hsl(263 60% 15% / 0.3) 0%, transparent 50%)',
                    ]
                  }}
                  transition={{ duration: 8, repeat: Infinity }}
                />
              </div>

              <div className="text-center py-4 relative z-10">
                <h2 className="font-display text-xl text-gold mb-2">
                  {getSpreadUI('yourCards', language)}
                </h2>
                <p className="text-muted-foreground text-sm">
                  {revealedCount < drawnCards.length 
                    ? getSpreadUI('cardsRevealing', language) || getSpreadUI('touchToReveal', language)
                    : getSpreadUI('allCardsRevealed', language) || getSpreadUI('touchToReveal', language)}
                </p>
              </div>

              {/* Cards grid */}
              <div className="flex flex-wrap justify-center gap-x-4 gap-y-4 py-4 relative z-10">
                {drawnCards.map((drawn, index) => {
                  const isCardRevealed = index < revealedCount;
                  const position = getTranslatedPosition(spread.id, index, language, spread.positions[index]);
                  
                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, scale: 0.8, y: 20 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className={cn(
                        "flex flex-col items-center",
                        isCardRevealed && "cursor-pointer"
                      )}
                      onClick={() => {
                        if (isCardRevealed) {
                          setSelectedCardForPreview({
                            cardId: drawn.card.id,
                            isReversed: drawn.isReversed,
                            positionName: position.title,
                            positionDescription: position.description
                          });
                        }
                      }}
                      whileHover={isCardRevealed ? { scale: 1.03 } : undefined}
                      whileTap={isCardRevealed ? { scale: 0.98 } : undefined}
                    >
                      <TarotCard
                        card={drawn.card}
                        isReversed={drawn.isReversed}
                        isRevealed={isCardRevealed}
                        size={isMobile ? "sm" : "md"}
                        deckStyleId={currentDeckStyleId}
                        showGeneratedImage
                      />

                      {/* Position label + number below card */}
                      <div className="flex items-center gap-1.5 mt-2">
                        <div className="w-5 h-5 rounded-full bg-gold/20 border border-gold/40 flex items-center justify-center shrink-0">
                          <span className="text-xs text-gold">{index + 1}</span>
                        </div>
                        <span className="text-xs text-muted-foreground line-clamp-1 max-w-[80px] sm:max-w-[120px]">
                          {position.title}
                        </span>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              <div className="flex gap-3 pt-4 relative z-10">
                <Button
                  variant="mystical"
                  size={isMobile ? "lg" : "xl"}
                  className="w-full whitespace-normal text-center px-4 sm:px-10"
                  onClick={handleStartReading}
                  disabled={revealedCount < drawnCards.length}
                >
                  <Sparkles className="w-5 h-5 shrink-0" />
                  {revealedCount < drawnCards.length 
                    ? `${getSpreadUI('revealing', language) || 'Odkrywanie'} ${revealedCount}/${drawnCards.length}...`
                    : getSpreadUI('startInterpretation', language)}
                </Button>
              </div>
            </motion.div>
          )}

          {/* Phase 5: Reading with Chat UI */}
          {phase === 'reading' && (
            <motion.div
              key="reading"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-4 -mx-4"
            >

              {/* Follow-up progress */}
              <div className="px-4">
                <FollowUpProgress current={followUpCount} max={MAX_FOLLOW_UPS} />
              </div>

              {/* Chat-style interpretation - integrated with spread view */}
              <div ref={chatContainerRef} className="px-4 space-y-4">
                {/* Initial drawn cards - first in chat flow */}
                {drawnCards.length > 0 && (
                  <InitialCardsRow
                    cards={drawnCards}
                    spreadId={spread.id}
                    positions={spread.positions}
                    deckStyleId={currentDeckStyleId}
                    onCardClick={(drawn, index) => setSelectedCardForPreview({
                      cardId: drawn.card.id,
                      isReversed: drawn.isReversed,
                      positionName: getTranslatedPosition(spread.id, index, language, spread.positions[index]).title,
                      positionDescription: getTranslatedPosition(spread.id, index, language, spread.positions[index]).description,
                    })}
                  />
                )}

                {/* Initial AI message (interpretation) */}
                {(chatMessages.length === 0 && interpretation) && (
                  <div className="flex gap-3">
                    <div className="w-10 h-10 rounded-full overflow-hidden border border-gold/30 shrink-0">
                      <img 
                        src={currentGuide?.avatarImage} 
                        alt={currentGuide?.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="rounded-2xl px-4 py-3 max-w-[85%] bg-card/50 border border-gold/20">
                      <p className="text-sm whitespace-pre-wrap leading-relaxed text-foreground/90">
                        {censorProfanity(interpretation)}
                        {isStreaming && (
                          <span className="inline-block w-2 h-4 bg-gold/50 animate-pulse ml-1" />
                        )}
                      </p>
                    </div>
                  </div>
                )}

                {/* Chat messages with cards between user and mentor */}
                {chatMessages.map((message, index) => {
                  // Cards reveal row (shown between user and assistant)
                  if (message.role === 'system' && message.cards && message.cards.length > 0) {
                    return (
                      <FollowUpCardsRow
                        key={message.id}
                        cards={message.cards}
                        deckStyleId={currentDeckStyleId}
                        onCardClick={(sc) => setSelectedCardForPreview({
                          cardId: sc.cardId,
                          isReversed: sc.isReversed,
                          positionName: sc.positionName,
                        })}
                      />
                    );
                  }

                  return (
                    <motion.div
                      key={message.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={cn(
                        "flex gap-3",
                        message.role === 'user' ? "flex-row-reverse" : ""
                      )}
                    >
                      {/* Avatar */}
                      {message.role === 'user' ? (
                        <UserAvatar
                          avatarUrl={profile?.avatar_url}
                          displayName={profile?.display_name}
                          size="md"
                        />
                      ) : (
                        <div className="w-10 h-10 rounded-full overflow-hidden shrink-0 border border-gold/30">
                          <img 
                            src={currentGuide?.avatarImage} 
                            alt={currentGuide?.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      )}

                      {/* Message bubble */}
                      <div className={cn(
                        "rounded-2xl px-4 py-3 max-w-[80%]",
                        message.role === 'user'
                          ? "bg-cosmic/20 border border-cosmic/30"
                          : "bg-card/50 border border-gold/20"
                      )}>
                        <p className="text-sm whitespace-pre-wrap leading-relaxed">
                          {censorProfanity(message.content)}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}

                {/* Follow-up card reveal animation */}
                {isRevealingFollowUpCards && (
                  <FollowUpCardReveal
                    cards={pendingFollowUpCards}
                    deckStyleId={currentDeckStyleId}
                    onRevealComplete={handleFollowUpRevealComplete}
                    isVisible={isRevealingFollowUpCards}
                  />
                )}

                {/* Streaming indicator */}
                {isStreaming && chatMessages.length > 0 && (
                  <div className="flex gap-3">
                    <div className="w-10 h-10 rounded-full overflow-hidden border border-gold/30 shrink-0">
                      <img 
                        src={currentGuide?.avatarImage} 
                        alt={currentGuide?.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="rounded-2xl px-4 py-3 bg-card/50 border border-gold/20">
                      <div className="flex gap-1">
                        <span className="w-2 h-2 bg-gold/50 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                        <span className="w-2 h-2 bg-gold/50 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                        <span className="w-2 h-2 bg-gold/50 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Follow-up exhausted message */}
              {isFollowUpExhausted && !isStreaming && (
                <div className="px-4">
                  <FollowUpExhausted
                    onSaveToJournal={handleSaveToJournal}
                    onNewSpread={handleOnBack}
                    isSaved={isSaved}
                    canSave={!!onSaveToJournal}
                  />
                </div>
              )}

              {/* Follow-up question input */}
              {!isFollowUpExhausted && (
                <div className="px-4 space-y-3">
                  {/* Energy depleted alert */}
                  {!isPremium && !canUseFeature('follow_up') && (
                    <EnergyDepletedAlert
                      onBuyEnergy={() => setShowEnergyModal(true)}
                      onGoPremium={() => setShowUpgradeModal(true)}
                    />
                  )}
                  
                  <div className="flex gap-2">
                    <Textarea
                      placeholder={
                        !isPremium && !canUseFeature('follow_up')
                          ? (language === 'pl' ? 'Brak energii...' : 'Out of energy...')
                          : language === 'pl' 
                            ? `Zadaj dopytanie... (+${FOLLOW_UP_CARD_COUNT} karty)` 
                            : `Ask a follow-up... (+${FOLLOW_UP_CARD_COUNT} cards)`
                      }
                      value={followUpQuestion}
                      onChange={(e) => setFollowUpQuestion(e.target.value)}
                      className="flex-1 min-h-[60px] bg-card/50 border-gold/20 focus:border-gold/50 resize-none"
                      disabled={isStreaming || (!isPremium && !canUseFeature('follow_up'))}
                    />
                    <Button 
                      variant="mystical" 
                      size="icon" 
                      className="h-[60px] w-[60px]"
                      onClick={handleFollowUpQuestion}
                      disabled={!followUpQuestion.trim() || isStreaming || (!isPremium && !canUseFeature('follow_up'))}
                    >
                      <Send className="w-5 h-5" />
                    </Button>
                  </div>
                </div>
              )}


              {/* Actions */}
              {!isFollowUpExhausted && (
                <div className="px-4 flex gap-3">
                  <Button variant="outline" className="flex-1" onClick={handleOnBack}>
                    {getSpreadUI('newSpread', language)}
                  </Button>
                  <Button 
                    variant={isSaved ? 'outline' : 'secondary'} 
                    className="flex-1"
                    onClick={handleSaveToJournal}
                    disabled={isSaved || !onSaveToJournal || isStreaming}
                  >
                    {isSaved ? (
                      <>
                        <Check className="w-4 h-4" />
                        {getSpreadUI('saved', language)}
                      </>
                    ) : (
                      <>
                        <Save className="w-4 h-4" />
                        {getSpreadUI('saveToJournal', language)}
                      </>
                    )}
                  </Button>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Enhanced Card Preview Dialog */}
      <EnhancedCardPreviewDialog
        cardId={selectedCardForPreview?.cardId || selectedCard?.card.id || null}
        isReversed={selectedCardForPreview?.isReversed || selectedCard?.isReversed || false}
        positionName={selectedCardForPreview?.positionName || (selectedCard ? getTranslatedPosition(spread.id, drawnCards.findIndex(d => d === selectedCard), language, spread.positions[drawnCards.findIndex(d => d === selectedCard)]).title : undefined)}
        positionDescription={selectedCardForPreview?.positionDescription || (selectedCard ? getTranslatedPosition(spread.id, drawnCards.findIndex(d => d === selectedCard), language, spread.positions[drawnCards.findIndex(d => d === selectedCard)]).description : undefined)}
        deckStyleId={currentDeckStyleId}
        mentorId={selectedGuide}
        mentorName={guideTranslation?.fullName || currentGuide?.fullName}
        userIntention={userIntention}
        spreadContext={translatedSpreadName}
        showAIAnalysis={true}
        onClose={() => {
          setSelectedCard(null);
          setSelectedCardForPreview(null);
        }}
      />

      {/* Intention Modal */}
      <IntentionModal
        isOpen={showIntentionModal}
        spreadName={translatedSpreadName}
        spreadDescription={spreadDescription}
        spreadId={spread.id}
        categoryId={spread.categoryId}
        mentorName={guideTranslation?.fullName || currentGuide?.fullName || currentGuide?.name || ''}
        onSubmit={(intention) => {
          setUserIntention(intention);
          setShowIntentionModal(false);
          setPhase('draw');
        }}
        onSkip={() => {
          setShowIntentionModal(false);
          setPhase('draw');
        }}
        onClose={() => setShowIntentionModal(false)}
      />
      
      <UpgradeModal
        open={showUpgradeModal}
        onOpenChange={setShowUpgradeModal}
        feature="all_guides"
      />
      
      <EnergyPurchaseModal
        open={showEnergyModal}
        onOpenChange={setShowEnergyModal}
      />
    </div>
  );
}
