import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Sparkles, Shuffle, Lightbulb, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useFlowGuidance } from '@/hooks/useFlowGuidance';
import { cn } from '@/lib/utils';

interface IntentionModalProps {
  isOpen: boolean;
  spreadName: string;
  spreadDescription?: string;
  spreadId?: string;
  categoryId?: string;
  guideName?: string;
  /** @deprecated Use guideName instead */
  mentorName?: string;
  onSubmit: (intention: string) => void;
  onSkip: () => void;
  onClose: () => void;
}

// Default fallback examples
const defaultExamples: Record<string, string[]> = {
  pl: [
    'Chcę zrozumieć, dlaczego mam trudności w komunikacji z partnerem...',
    'Szukam wskazówek dotyczących mojej kariery zawodowej...',
    'Pragnę dowiedzieć się, jak mogę poprawić swoją sytuację finansową...',
    'Chciałabym zrozumieć, co blokuje mój rozwój osobisty...'
  ],
  en: [
    'I want to understand why I have difficulties communicating with my partner...',
    'I\'m looking for guidance regarding my career...',
    'I want to learn how I can improve my financial situation...',
    'I would like to understand what is blocking my personal growth...'
  ],
  ru: [
    'Хочу понять, почему у меня трудности в общении с партнёром...',
    'Ищу подсказки относительно моей карьеры...',
    'Хочу узнать, как улучшить своё финансовое положение...',
    'Хотелось бы понять, что блокирует мой личностный рост...'
  ],
  uk: [
    'Хочу зрозуміти, чому у мене труднощі у спілкуванні з партнером...',
    'Шукаю поради щодо моєї кар\'єри...',
    'Хочу дізнатися, як покращити своє фінансове становище...',
    'Хотілося б зрозуміти, що блокує мій особистий розвиток...'
  ],
  de: [
    'Ich möchte verstehen, warum ich Schwierigkeiten in der Kommunikation mit meinem Partner habe...',
    'Ich suche nach Orientierung für meine Karriere...',
    'Ich möchte erfahren, wie ich meine finanzielle Situation verbessern kann...',
    'Ich möchte verstehen, was meinem persönlichen Wachstum im Weg steht...'
  ],
  es: [
    'Quiero entender por qué tengo dificultades para comunicarme con mi pareja...',
    'Busco orientación sobre mi carrera profesional...',
    'Quiero saber cómo puedo mejorar mi situación financiera...',
    'Me gustaría entender qué bloquea mi crecimiento personal...'
  ],
  fr: [
    'Je veux comprendre pourquoi j\'ai des difficultés à communiquer avec mon partenaire...',
    'Je cherche des conseils concernant ma carrière...',
    'Je veux savoir comment améliorer ma situation financière...',
    'J\'aimerais comprendre ce qui bloque mon développement personnel...'
  ],
  it: [
    'Voglio capire perché ho difficoltà a comunicare con il mio partner...',
    'Cerco una guida riguardo alla mia carriera...',
    'Voglio sapere come posso migliorare la mia situazione finanziaria...',
    'Vorrei capire cosa blocca la mia crescita personale...'
  ],
  pt: [
    'Quero entender por que tenho dificuldades de comunicação com meu parceiro...',
    'Procuro orientação sobre minha carreira...',
    'Quero saber como posso melhorar minha situação financeira...',
    'Gostaria de entender o que bloqueia meu crescimento pessoal...'
  ],
  nl: [
    'Ik wil begrijpen waarom ik moeite heb met communiceren met mijn partner...',
    'Ik zoek begeleiding over mijn carrière...',
    'Ik wil weten hoe ik mijn financiële situatie kan verbeteren...',
    'Ik zou graag willen begrijpen wat mijn persoonlijke groei blokkeert...'
  ],
  sv: [
    'Jag vill förstå varför jag har svårt att kommunicera med min partner...',
    'Jag söker vägledning angående min karriär...',
    'Jag vill veta hur jag kan förbättra min ekonomiska situation...',
    'Jag skulle vilja förstå vad som blockerar min personliga utveckling...'
  ],
  no: [
    'Jeg ønsker å forstå hvorfor jeg har vanskeligheter med å kommunisere med partneren min...',
    'Jeg søker veiledning angående karrieren min...',
    'Jeg vil vite hvordan jeg kan forbedre min økonomiske situasjon...',
    'Jeg vil gjerne forstå hva som blokkerer min personlige vekst...'
  ]
};

// Import category-specific examples from dedicated file
import { categoryExamples } from '@/data/intentionExamples';

export function IntentionModal({
  isOpen,
  spreadName,
  spreadDescription,
  spreadId,
  categoryId,
  guideName,
  mentorName,
  onSubmit,
  onSkip,
  onClose
}: IntentionModalProps) {
  // Support both guideName and legacy mentorName
  const effectiveGuideName = guideName || mentorName || '';
  const { language, t } = useLanguage();
  const { validateUserIntent, isLoading: isGuidanceLoading } = useFlowGuidance();
  
  const [intention, setIntention] = useState('');
  const [validation, setValidation] = useState<{
    isValid: boolean;
    message: string;
    suggestion?: string;
  } | null>(null);
  const [isValidating, setIsValidating] = useState(false);
  const [hasValidated, setHasValidated] = useState(false);

  // Reset state when modal opens
  useEffect(() => {
    if (isOpen) {
      setIntention('');
      setValidation(null);
      setHasValidated(false);
    }
  }, [isOpen]);

  const handleValidate = async () => {
    if (intention.trim().length < 10) return;
    
    setIsValidating(true);
    setValidation(null);
    
    try {
      const result = await validateUserIntent(
        intention,
        spreadName,
        spreadDescription,
        language
      );
      
      if (result) {
        setValidation(result);
        setHasValidated(true);
      }
    } finally {
      setIsValidating(false);
    }
  };

  const handleApplySuggestion = () => {
    if (validation?.suggestion) {
      setIntention(validation.suggestion);
      setValidation(null);
      setHasValidated(false);
    }
  };

  const handleSubmit = () => {
    onSubmit(intention.trim());
  };

  // Get examples based on category with full language support
  const getExamples = (): string[] => {
    if (categoryId && categoryExamples[categoryId]) {
      return categoryExamples[categoryId][language] || categoryExamples[categoryId]['en'];
    }
    return defaultExamples[language] || defaultExamples['en'];
  };

  const examples = getExamples();

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md bg-card border-gold/20">
        <DialogHeader>
          <DialogTitle className="text-gold font-display flex items-center gap-2">
            <Sparkles className="w-5 h-5" />
            {t('intention.title')}
          </DialogTitle>
          <DialogDescription className="text-muted-foreground">
            {t('intention.description').replace('{guide}', effectiveGuideName)}
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4">
          {/* Textarea */}
          <div className="relative">
            <Textarea
              placeholder={t('intention.placeholder')}
              value={intention}
              onChange={(e) => {
                setIntention(e.target.value);
                if (hasValidated) setHasValidated(false);
              }}
              className={cn(
                "min-h-[120px] bg-card/50 border-gold/20 focus:border-gold/50 resize-none",
                validation && !validation.isValid && "border-amber-500/50"
              )}
            />
            
            {/* Character count */}
            <span className="absolute bottom-2 right-2 text-[0.625rem] text-muted-foreground/50">
              {intention.length} / 500
            </span>
          </div>

          {/* Validation result */}
          {validation && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className={cn(
                "rounded-lg p-3 border",
                validation.isValid 
                  ? "bg-green-500/10 border-green-500/30" 
                  : "bg-amber-500/10 border-amber-500/30"
              )}
            >
              <div className="flex items-start gap-2">
                {validation.isValid ? (
                  <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />
                ) : (
                  <AlertCircle className="w-4 h-4 text-amber-500 mt-0.5 shrink-0" />
                )}
                <div className="space-y-2 flex-1">
                  <p className="text-sm text-foreground/90">{validation.message}</p>
                  
                  {validation.suggestion && (
                    <div className="bg-card/50 rounded p-2 border border-gold/10">
                      <p className="text-xs text-muted-foreground mb-2">
                        {t('intention.suggestedPhrasing')}
                      </p>
                      <p className="text-sm text-foreground/80 italic mb-2">
                        "{validation.suggestion}"
                      </p>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={handleApplySuggestion}
                        className="text-xs h-7"
                      >
                        {t('intention.apply')}
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          )}
          
          {/* Example intentions */}
          <div className="space-y-2">
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <Lightbulb className="w-3 h-3" />
              {t('intention.examples')}
            </div>
            <div className="space-y-1.5">
              {examples.slice(0, 2).map((example, i) => (
                <button
                  key={i}
                  onClick={() => setIntention(example)}
                  className="block w-full text-left text-xs text-muted-foreground/80 hover:text-foreground/80 transition-colors p-2 rounded bg-card/30 hover:bg-card/50 border border-transparent hover:border-gold/10"
                >
                  <span className="italic">"{example}"</span>
                </button>
              ))}
            </div>
          </div>

          {/* Validate button */}
          {intention.trim().length >= 10 && !validation?.isValid && (
            <Button
              variant="outline"
              size="sm"
              onClick={handleValidate}
              disabled={isValidating}
              className="w-full"
            >
              {isValidating ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  {t('intention.checking')}
                </>
              ) : (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  {t('intention.checkQuestion')}
                </>
              )}
            </Button>
          )}
        </div>
        
        <DialogFooter className="flex gap-2 sm:gap-2">
          <Button variant="ghost" onClick={onSkip} className="flex-1">
            {t('intention.skip')}
          </Button>
          <Button 
            variant="mystical" 
            onClick={handleSubmit}
            disabled={intention.trim().length < 3}
            className="flex-1"
          >
            <Shuffle className="w-4 h-4" />
            {t('intention.drawCards')}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
