import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GraduationCap, ArrowRight, Check, X, BookOpen, Brain, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PageHeader } from '@/components/PageHeader';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/contexts/LanguageContext';
import type { ExerciseBlock } from '@/data/tarotCourse';

interface CourseExerciseViewProps {
  block: ExerciseBlock;
  onBack: () => void;
}

type ExerciseTab = 'quiz' | 'tasks' | 'case' | 'reflection';

export function CourseExerciseView({ block, onBack }: CourseExerciseViewProps) {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<ExerciseTab>('quiz');

  // Quiz state
  const [quizStep, setQuizStep] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [quizComplete, setQuizComplete] = useState(false);

  const currentQuestion = block.quiz[quizStep];

  const handleCheckAnswer = () => {
    if (selectedAnswer === null) return;
    setShowResult(true);
    if (selectedAnswer === currentQuestion.correctIndex) {
      setScore(prev => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    if (quizStep < block.quiz.length - 1) {
      setQuizStep(prev => prev + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    } else {
      setQuizComplete(true);
    }
  };

  const resetQuiz = () => {
    setQuizStep(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setScore(0);
    setQuizComplete(false);
  };

  const tabs: { key: ExerciseTab; icon: typeof GraduationCap; labelKey: string }[] = [
    { key: 'quiz', icon: GraduationCap, labelKey: 'learn.quizLabel' },
    { key: 'tasks', icon: Brain, labelKey: 'learn.practicalTasks' },
    { key: 'case', icon: BookOpen, labelKey: 'learn.caseStudy' },
    { key: 'reflection', icon: Sparkles, labelKey: 'learn.reflection' },
  ];

  return (
    <div className="flex-1">
      <PageHeader
        title={block.title}
        subtitle={t('learn.exerciseBlock')}
        onBack={onBack}
      />

      <div className="px-4 space-y-4">
        {/* Tab buttons */}
        <div className="flex gap-1.5 overflow-x-auto pb-1">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={cn(
                  "flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors shrink-0",
                  isActive
                    ? "bg-cosmic-purple/20 text-cosmic-purple border border-cosmic-purple/30"
                    : "bg-card/50 text-muted-foreground border border-transparent hover:bg-card/80"
                )}
              >
                <Icon className="w-3.5 h-3.5" />
                {t(tab.labelKey)}
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          {/* Quiz tab */}
          {activeTab === 'quiz' && (
            <motion.div key="quiz" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-4">
              {quizComplete ? (
                <div className="text-center space-y-4 py-4">
                  <div className="text-5xl">{score >= 8 ? '🏆' : score >= 5 ? '⭐' : '📚'}</div>
                  <h2 className="font-display text-xl text-gold">
                    {score >= 8 ? t('learn.excellent') : score >= 5 ? t('learn.good') : t('learn.worthReviewing')}
                  </h2>
                  <div className="bg-card/50 rounded-xl p-4 border border-gold/20">
                    <span className="text-3xl font-display text-gold">{score}/{block.quiz.length}</span>
                    <p className="text-sm text-muted-foreground">{t('learn.correctAnswers')}</p>
                  </div>
                  <div className="flex gap-3">
                    <Button variant="outline" className="flex-1" onClick={onBack}>{t('learn.backToLearning')}</Button>
                    <Button variant="mystical" className="flex-1" onClick={resetQuiz}>{t('learn.tryAgain')}</Button>
                  </div>
                </div>
              ) : (
                <>
                  <Progress value={((quizStep + 1) / block.quiz.length) * 100} className="h-1" />
                  <p className="text-xs text-muted-foreground">{t('learn.question')} {quizStep + 1} {t('learn.of')} {block.quiz.length}</p>
                  <h3 className="font-display text-foreground">{currentQuestion.question}</h3>
                  <div className="space-y-2">
                    {currentQuestion.options.map((option, index) => (
                      <button
                        key={index}
                        onClick={() => !showResult && setSelectedAnswer(index)}
                        disabled={showResult}
                        className={cn(
                          "w-full text-left p-3 rounded-xl border text-sm transition-colors",
                          selectedAnswer === index && !showResult && "border-gold bg-gold/10",
                          showResult && index === currentQuestion.correctIndex && "border-green-500 bg-green-500/10",
                          showResult && selectedAnswer === index && index !== currentQuestion.correctIndex && "border-red-500 bg-red-500/10",
                          !showResult && selectedAnswer !== index && "border-gold/10 hover:border-gold/30 bg-card/50"
                        )}
                      >
                        <div className="flex items-center justify-between">
                          <span>{option}</span>
                          {showResult && index === currentQuestion.correctIndex && <Check className="w-4 h-4 text-green-500" />}
                          {showResult && selectedAnswer === index && index !== currentQuestion.correctIndex && <X className="w-4 h-4 text-red-500" />}
                        </div>
                      </button>
                    ))}
                  </div>
                  {showResult && (
                    <div className="bg-card/50 rounded-xl p-3 border border-gold/20 text-sm text-foreground">
                      {currentQuestion.explanation}
                    </div>
                  )}
                  {!showResult ? (
                    <Button variant="mystical" className="w-full" onClick={handleCheckAnswer} disabled={selectedAnswer === null}>
                      {t('learn.checkAnswer')}
                    </Button>
                  ) : (
                    <Button variant="mystical" className="w-full" onClick={handleNextQuestion}>
                      {quizStep === block.quiz.length - 1 ? t('learn.seeResults') : t('learn.nextQuestion')}
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  )}
                </>
              )}
            </motion.div>
          )}

          {/* Practical tasks tab */}
          {activeTab === 'tasks' && (
            <motion.div key="tasks" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-4">
              {block.practicalTasks.map((task, i) => (
                <div key={i} className="p-4 rounded-xl bg-card/50 border border-gold/10 space-y-2">
                  <h3 className="font-display text-sm text-gold">{task.title}</h3>
                  <p className="text-sm text-foreground">{task.description}</p>
                  <ol className="list-decimal list-inside space-y-1 text-sm text-muted-foreground">
                    {task.steps.map((step, j) => (
                      <li key={j}>{step}</li>
                    ))}
                  </ol>
                </div>
              ))}
            </motion.div>
          )}

          {/* Case study tab */}
          {activeTab === 'case' && (
            <motion.div key="case" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-4">
              <div className="p-4 rounded-xl bg-card/50 border border-gold/10 space-y-3">
                <h3 className="font-display text-sm text-gold">{block.caseStudy.title}</h3>
                <p className="text-sm text-foreground whitespace-pre-line">{block.caseStudy.scenario}</p>
                <div className="space-y-2">
                  <h4 className="text-xs font-medium text-muted-foreground uppercase">{t('learn.question')}:</h4>
                  <ul className="list-disc list-inside space-y-1 text-sm text-foreground">
                    {block.caseStudy.questions.map((q, i) => (
                      <li key={i}>{q}</li>
                    ))}
                  </ul>
                </div>
                <details className="group">
                  <summary className="text-xs text-gold cursor-pointer hover:text-gold/80">{t('learn.sampleAnalysis')}</summary>
                  <p className="text-sm text-muted-foreground mt-2 whitespace-pre-line">{block.caseStudy.sampleAnalysis}</p>
                </details>
              </div>
            </motion.div>
          )}

          {/* Reflection tab */}
          {activeTab === 'reflection' && (
            <motion.div key="reflection" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-4">
              <div className="p-4 rounded-xl bg-cosmic-purple/5 border border-cosmic-purple/15 space-y-3">
                <div className="flex items-center gap-2 text-cosmic-purple">
                  <Sparkles className="w-5 h-5" />
                  <h3 className="font-display text-sm">{t('learn.reflection')}</h3>
                </div>
                <p className="text-sm text-foreground whitespace-pre-line leading-relaxed">{block.reflection}</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
