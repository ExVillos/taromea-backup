import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { majorArcana, allTarotCards } from '@/data/tarotCards';
import { TarotCard } from '@/components/TarotCard';
import { PageHeader } from '@/components/PageHeader';
import { Button } from '@/components/ui/button';
import { EnhancedCardPreviewDialog } from '@/components/spread/EnhancedCardPreviewDialog';

import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { ArrowRight, Library, Brain, Sparkles, FileText, RotateCcw } from 'lucide-react';
import { deckStyles, mentorDeckMap } from '@/data/deckStyles';
import { guides } from '@/data/guides';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/hooks/useAuth';
import { useAdmin } from '@/hooks/useAdmin';
import { useLearnProgress } from '@/hooks/useLearnProgress';
import { ArticlesView } from './ArticlesView';
import { EducationView } from '@/components/education/EducationView';
import { useSubscription } from '@/hooks/useSubscription';
import { suitTranslations } from '@/data/suitTranslations';
import { getTranslatedDeckStyle } from '@/data/deckStyleTranslations';
import { CourseModuleList } from '@/components/learn/CourseModuleList';
import { CourseLevelSelector } from '@/components/learn/CourseLevelSelector';
import { CourseLessonView } from '@/components/learn/CourseLessonView';
import { CourseExerciseView } from '@/components/learn/CourseExerciseView';
import { MiniExamView } from '@/components/learn/MiniExamView';
import type { TarotCourseLesson, ExerciseBlock, QuizQuestion50, CourseLevel } from '@/data/tarotCourse';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { toast } from '@/hooks/use-toast';

type ViewMode = 'main' | 'library' | 'library-deck-detail' | 'knowledge' | 'knowledge-tarot' | 'lesson' | 'quiz' | 'articles' | 'education' | 'exercise-block' | 'mini-exam';

interface LearnViewProps {
  onOpenSelfReading?: () => void;
  initialViewMode?: ViewMode;
  initialContentId?: string;
}

export function LearnView({ onOpenSelfReading, initialViewMode, initialContentId }: LearnViewProps) {
  const { t, language } = useLanguage();
  const { user } = useAuth();
  const { isAdmin } = useAdmin();
  const { resetProgress } = useLearnProgress();
  const { isPremium } = useSubscription();
  
  const [viewMode, setViewModeInternal] = useState<ViewMode>(() => {
    if (initialViewMode) return initialViewMode;
    try {
      const saved = sessionStorage.getItem('taromea_learn_state');
      if (saved) {
        const parsed = JSON.parse(saved);
        return parsed.viewMode || 'main';
      }
    } catch {}
    return 'main';
  });
  const [pendingContentId] = useState<string | undefined>(() => {
    if (initialContentId) return initialContentId;
    try {
      const saved = sessionStorage.getItem('taromea_learn_state');
      if (saved) return JSON.parse(saved).contentId;
    } catch {}
    return undefined;
  });

  // Wrapper to persist viewMode
  const setViewMode = (mode: ViewMode) => {
    setViewModeInternal(mode);
    try {
      sessionStorage.setItem('taromea_learn_state', JSON.stringify({ viewMode: mode, contentId: pendingContentId }));
    } catch {}
  };
  const [selectedCardId, setSelectedCardId] = useState<string | null>(null);
  const [selectedSuit, setSelectedSuit] = useState<string>('all');
  const [selectedDeckId, setSelectedDeckId] = useState<string | null>(null);
  const [currentLesson, setCurrentLesson] = useState<TarotCourseLesson | null>(null);
  const [currentExerciseBlock, setCurrentExerciseBlock] = useState<ExerciseBlock | null>(null);
  const [examModuleIndex, setExamModuleIndex] = useState<number | null>(null);
  const [examQuestions, setExamQuestions] = useState<QuizQuestion50[]>([]);
  const [courseLevel, setCourseLevel] = useState<CourseLevel>(() => {
    return (localStorage.getItem('tarot-course-level') as CourseLevel) || 'basic';
  });

  const handleCourseLevelChange = (level: CourseLevel) => {
    setCourseLevel(level);
    localStorage.setItem('tarot-course-level', level);
  };

  // Get unique deck styles used by mentors
  const mentorDecks = useMemo(() => {
    const deckMap = new Map<string, { deck: typeof deckStyles[string]; mentorNames: string[]; mentorAvatars: string[] }>();
    
    guides.forEach(mentor => {
      const deckId = mentorDeckMap[mentor.id];
      const deck = deckStyles[deckId];
      if (deck) {
        if (deckMap.has(deckId)) {
          const existing = deckMap.get(deckId)!;
          existing.mentorNames.push(mentor.name);
          existing.mentorAvatars.push(mentor.avatarImage);
        } else {
          deckMap.set(deckId, {
            deck,
            mentorNames: [mentor.name],
            mentorAvatars: [mentor.avatarImage]
          });
        }
      }
    });
    
    return Array.from(deckMap.entries()).map(([id, data]) => ({
      id,
      ...data
    }));
  }, []);

  const filteredCards = selectedSuit === 'all' 
    ? allTarotCards 
    : selectedSuit === 'major'
      ? majorArcana
      : allTarotCards.filter(c => c.suit === selectedSuit);

  // Articles view
  if (viewMode === 'articles') {
    return <ArticlesView onBack={() => setViewMode('main')} />;
  }

  // Education View
  if (viewMode === 'education') {
    return <EducationView onBack={() => setViewMode('main')} initialContentId={pendingContentId} />;
  }

  // Course lesson view
  if (viewMode === 'lesson' && currentLesson) {
    return (
      <CourseLessonView
        lesson={currentLesson}
        onBack={() => {
          setCurrentLesson(null);
          setViewMode('knowledge-tarot');
        }}
      />
    );
  }

  // Exercise block view
  if (viewMode === 'exercise-block' && currentExerciseBlock) {
    return (
      <CourseExerciseView
        block={currentExerciseBlock}
        onBack={() => {
          setCurrentExerciseBlock(null);
          setViewMode('knowledge-tarot');
        }}
      />
    );
  }

  // Mini exam view
  if (viewMode === 'mini-exam' && examModuleIndex !== null) {
    return (
      <MiniExamView
        moduleIndex={examModuleIndex}
        questions={examQuestions}
        onBack={() => {
          setExamModuleIndex(null);
          setExamQuestions([]);
          setViewMode('knowledge-tarot');
        }}
        onPassed={() => {
          setExamModuleIndex(null);
          setExamQuestions([]);
          setViewMode('knowledge-tarot');
        }}
      />
    );
  }

  // Main view with subcategories
  if (viewMode === 'main') {
    return (
      <div className="flex-1">
        <PageHeader title={t('learn.title')} subtitle={t('home.subtitle')} />

        <div className="px-4 space-y-4">
          {/* Card Library */}
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            onClick={() => setViewMode('library')}
            className="w-full text-left p-5 rounded-2xl bg-gradient-to-r from-cosmic-purple/20 to-mystic/20 border border-gold/20 hover:border-gold/40 transition-all"
          >
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-gold/10 flex items-center justify-center">
                <Library className="w-7 h-7 text-gold" />
              </div>
              <div className="flex-1">
                <h3 className="font-display text-lg text-foreground mb-1">
                  {t('learn.cardLibrary')}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {t('learn.cardLibraryDesc')}
                </p>
              </div>
              <ArrowRight className="w-5 h-5 text-gold" />
            </div>
          </motion.button>

          {/* Test Your Knowledge */}
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            onClick={() => setViewMode('knowledge')}
            className="w-full text-left p-5 rounded-2xl bg-gradient-to-r from-gold/10 to-gold/5 border border-gold/20 hover:border-gold/40 transition-all"
          >
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-gold/10 flex items-center justify-center">
                <Brain className="w-7 h-7 text-gold" />
              </div>
              <div className="flex-1">
                <h3 className="font-display text-lg text-foreground mb-1">
                  {t('learn.testKnowledge')}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {t('learn.testKnowledgeDesc')}
                </p>
              </div>
              <ArrowRight className="w-5 h-5 text-gold" />
            </div>
          </motion.button>

          {/* Articles & Guides */}
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            onClick={() => setViewMode('education')}
            className="w-full text-left p-5 rounded-2xl bg-gradient-to-r from-primary/10 to-cosmic/10 border border-primary/20 hover:border-primary/40 transition-all"
          >
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center">
                <FileText className="w-7 h-7 text-primary" />
              </div>
              <div className="flex-1">
                <h3 className="font-display text-lg text-foreground mb-1">
                  {t('learn.articlesGuides')}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {t('learn.articlesGuidesDesc')}
                </p>
              </div>
              <ArrowRight className="w-5 h-5 text-primary" />
            </div>
          </motion.button>
        </div>
      </div>
    );
  }

  // Card Library view
  if (viewMode === 'library') {
    return (
      <div className="flex-1">
        <PageHeader 
          title={t('learn.cardLibrary')}
          onBack={() => setViewMode('main')}
        />

        <div className="px-4 space-y-4">
          <p className="text-muted-foreground text-sm text-center mb-4">
            {t('learn.deckInfo')}
          </p>

            <div className="space-y-4">
              {mentorDecks.map((item, index) => (
                <motion.button
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() => {
                    setSelectedDeckId(item.id);
                    setSelectedSuit('all');
                    setViewMode('library-deck-detail');
                  }}
                  className="w-full text-left p-4 rounded-xl bg-card/50 border border-gold/10 hover:border-gold/30 transition-all"
                >
                  <div className="flex items-start gap-4">
                    <div 
                      className="w-16 h-24 rounded-lg flex items-center justify-center shrink-0"
                      style={{
                        background: `linear-gradient(135deg, hsl(${item.deck.backPrimaryColor}) 0%, hsl(${item.deck.backSecondaryColor}) 100%)`,
                        border: `2px solid hsl(${item.deck.backAccentColor})`
                      }}
                    >
                      <span className="text-2xl">{item.deck.backSymbol}</span>
                    </div>

                    <div className="flex-1 min-w-0">
                      <h3 className="font-display text-foreground mb-1">
                        {getTranslatedDeckStyle(item.id, language)?.name || item.deck.name}
                      </h3>
                      <p className="text-xs text-gold mb-2">
                        {getTranslatedDeckStyle(item.id, language)?.aesthetic || item.deck.aesthetic}
                      </p>
                      
                      <div className="flex items-center gap-2">
                        <div className="flex -space-x-2">
                          {item.mentorAvatars.slice(0, 3).map((avatar, i) => (
                            <img 
                              key={i}
                              src={avatar}
                              alt=""
                              className="w-6 h-6 rounded-full border border-background object-cover"
                              loading="lazy"
                            />
                          ))}
                        </div>
                        <span className="text-xs text-muted-foreground">
                          {item.mentorNames.join(', ')}
                        </span>
                      </div>
                    </div>

                    <ArrowRight className="w-4 h-4 text-gold shrink-0 mt-2" />
                  </div>
                </motion.button>
              ))}
            </div>
        </div>
      </div>
    );
  }

  // Deck detail view
  if (viewMode === 'library-deck-detail' && selectedDeckId) {
    const currentDeck = deckStyles[selectedDeckId];
    const translatedDeck = getTranslatedDeckStyle(selectedDeckId, language);
    
    return (
      <div className="flex-1">
        <PageHeader
          title={translatedDeck?.name || currentDeck?.name || t('spread.cards')}
          subtitle={translatedDeck?.aesthetic || currentDeck?.aesthetic}
          onBack={() => setViewMode('library')}
        />

        <div className="px-4 space-y-4">
          <div className="flex flex-wrap gap-2 pb-2">
            <Button
              variant={selectedSuit === 'all' ? 'mystical' : 'ghost'}
              size="sm"
              onClick={() => setSelectedSuit('all')}
              className="shrink-0"
            >
              {t('learn.allCards')} (78)
            </Button>
            <Button
              variant={selectedSuit === 'major' ? 'mystical' : 'ghost'}
              size="sm"
              onClick={() => setSelectedSuit('major')}
              className="shrink-0"
            >
              {t('learn.majorArcana')} (22)
            </Button>
            {suitTranslations.map(suit => (
              <Button
                key={suit.suit}
                variant={selectedSuit === suit.suit ? 'mystical' : 'ghost'}
                size="sm"
                onClick={() => setSelectedSuit(suit.suit)}
                className="shrink-0"
              >
                {suit.symbol} {suit.labels[language] || suit.labels.en}
              </Button>
            ))}
          </div>

            <div className="grid grid-cols-3 gap-3">
              {filteredCards.map((card, index) => (
                <motion.div
                  key={card.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.01 }}
                  onClick={() => setSelectedCardId(card.id)}
                >
                  <TarotCard 
                    card={card} 
                    size="sm" 
                    deckStyleId={selectedDeckId}
                    showGeneratedImage
                  />
                </motion.div>
              ))}
            </div>
        </div>

        <EnhancedCardPreviewDialog
          cardId={selectedCardId}
          isReversed={false}
          deckStyleId={selectedDeckId || 'classic-golden'}
          showAIAnalysis={false}
          onClose={() => setSelectedCardId(null)}
        />
      </div>
    );
  }

  // Training categories view
  if (viewMode === 'knowledge') {
    const trainingCategories = [
      { id: 'tarot', icon: '🃏', label: t('learn.trainingTarot'), desc: t('learn.trainingTarotDesc'), viewMode: 'knowledge-tarot' as ViewMode, available: true },
      { id: 'moon', icon: '🌙', label: t('learn.trainingMoonPhase'), desc: t('learn.trainingMoonPhaseDesc'), viewMode: null, available: false },
      { id: 'horoscope', icon: '⭐', label: t('learn.trainingHoroscope'), desc: t('learn.trainingHoroscopeDesc'), viewMode: null, available: false },
      { id: 'rituals', icon: '🔥', label: t('learn.trainingRituals'), desc: t('learn.trainingRitualsDesc'), viewMode: null, available: false },
    ];

    return (
      <div className="flex-1">
        <PageHeader
          title={t('learn.testKnowledge')}
          onBack={() => setViewMode('main')}
        />
        <div className="px-4 space-y-4">
          {trainingCategories.map((cat, index) => (
            <motion.button
              key={cat.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
              onClick={() => cat.available && cat.viewMode && setViewMode(cat.viewMode)}
              className={cn(
                "w-full text-left p-5 rounded-2xl border transition-all",
                cat.available
                  ? "bg-gradient-to-r from-gold/10 to-gold/5 border-gold/20 hover:border-gold/40"
                  : "bg-muted/20 border-border/30 opacity-60 cursor-default"
              )}
            >
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-gold/10 flex items-center justify-center text-2xl">
                  {cat.icon}
                </div>
                <div className="flex-1">
                  <h3 className="font-display text-lg text-foreground mb-1">{cat.label}</h3>
                  <p className="text-sm text-muted-foreground">{cat.desc}</p>
                </div>
                {cat.available ? (
                  <ArrowRight className="w-5 h-5 text-gold" />
                ) : (
                  <Badge variant="outline" className="text-xs border-muted-foreground/30 text-muted-foreground">
                    {t('learn.comingSoon')}
                  </Badge>
                )}
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    );
  }

  // Tarot training view — modules with lessons
  if (viewMode === 'knowledge-tarot') {
    return (
      <div className="flex-1">
        <PageHeader
          title={t('learn.trainingTarot')}
          onBack={() => setViewMode('knowledge')}
          rightContent={
            isAdmin ? (
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className={cn(
                      'w-10 h-10 rounded-full',
                      'flex items-center justify-center',
                      'bg-card/50 border border-destructive/30',
                      'text-destructive hover:text-destructive',
                      'transition-colors'
                    )}
                  >
                    <RotateCcw className="w-4 h-4" />
                  </motion.button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Resetuj postęp szkolenia</AlertDialogTitle>
                    <AlertDialogDescription>
                      Czy na pewno chcesz zresetować cały postęp szkolenia? Ta operacja usunie wszystkie ukończone lekcje, ćwiczenia i wyniki egzaminów. Tej operacji nie można cofnąć.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Anuluj</AlertDialogCancel>
                    <AlertDialogAction
                      className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                      onClick={async () => {
                        const result = await resetProgress();
                        if (result.error) {
                          toast({ title: 'Błąd', description: result.error, variant: 'destructive' });
                        } else {
                          toast({ title: 'Sukces', description: 'Postęp szkolenia został zresetowany' });
                        }
                      }}
                    >
                      Resetuj
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            ) : undefined
          }
        />
        <div className="px-4 space-y-6">
          <CourseLevelSelector value={courseLevel} onChange={handleCourseLevelChange} />
          <CourseModuleList
            courseLevel={courseLevel}
            onSelectLesson={(lesson) => {
              setCurrentLesson(lesson);
              setViewMode('lesson');
            }}
            onSelectExercise={(block) => {
              setCurrentExerciseBlock(block);
              setViewMode('exercise-block');
            }}
            onStartExam={(moduleIndex, questions) => {
              setExamModuleIndex(moduleIndex);
              setExamQuestions(questions);
              setViewMode('mini-exam');
            }}
          />

          {/* Self Reading section */}
          {onOpenSelfReading && (
            <div>
              <h2 className="font-display text-lg text-gold mb-4 flex items-center gap-2">
                <Sparkles className="w-5 h-5" />
                {t('learn.practice')}
              </h2>
              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                onClick={onOpenSelfReading}
                className="w-full text-left py-3 border-b border-gold/5 hover:bg-gold/5 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-display text-foreground text-sm mb-1">
                      {t('learn.selfReadingTitle')}
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      {t('learn.selfReadingDesc')}
                    </p>
                  </div>
                  <ArrowRight className="w-5 h-5 text-gold" />
                </div>
              </motion.button>
            </div>
          )}
        </div>
      </div>
    );
  }

  // Fallback: if no view matched (stale sessionStorage), reset to main
  setViewMode('main');
  return null;
}
