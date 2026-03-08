import { useState, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, XCircle, ArrowRight, Award, RotateCcw, ChevronLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/contexts/LanguageContext';
import { useLearnProgress } from '@/hooks/useLearnProgress';
import type { QuizQuestion50 } from '@/data/tarotCourse';

interface MiniExamViewProps {
  moduleIndex: number;
  questions: QuizQuestion50[];
  onBack: () => void;
  onPassed: () => void;
}

const EXAM_QUESTION_COUNT = 20;
const PASS_THRESHOLD = 16;

export function MiniExamView({ moduleIndex, questions, onBack, onPassed }: MiniExamViewProps) {
  const { t } = useLanguage();
  const { saveExamResult } = useLearnProgress();

  const examQuestions = useMemo(() => {
    const shuffled = [...questions].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, EXAM_QUESTION_COUNT);
  }, [questions]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [showResults, setShowResults] = useState(false);
  const [saving, setSaving] = useState(false);

  const currentQuestion = examQuestions[currentIndex];
  const isLastQuestion = currentIndex === examQuestions.length - 1;

  const handleSelectAnswer = useCallback((index: number) => {
    if (isAnswered) return;
    setSelectedAnswer(index);
  }, [isAnswered]);

  const handleCheckAnswer = useCallback(() => {
    if (selectedAnswer === null) return;
    setIsAnswered(true);
    if (selectedAnswer === currentQuestion.correctIndex) {
      setCorrectCount(prev => prev + 1);
    }
  }, [selectedAnswer, currentQuestion]);

  const handleNext = useCallback(() => {
    if (isLastQuestion) {
      setShowResults(true);
    } else {
      setCurrentIndex(prev => prev + 1);
      setSelectedAnswer(null);
      setIsAnswered(false);
    }
  }, [isLastQuestion, correctCount, selectedAnswer, currentQuestion]);

  const handleSaveAndContinue = useCallback(async () => {
    setSaving(true);
    await saveExamResult(moduleIndex, correctCount);
    setSaving(false);
    if (correctCount >= PASS_THRESHOLD) {
      onPassed();
    }
  }, [saveExamResult, moduleIndex, correctCount, onPassed]);

  const handleRetry = useCallback(() => {
    setCurrentIndex(0);
    setSelectedAnswer(null);
    setIsAnswered(false);
    setCorrectCount(0);
    setShowResults(false);
  }, []);

  const passed = correctCount >= PASS_THRESHOLD;

  // Results screen
  if (showResults) {
    return (
      <div className="flex-1 px-4 py-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md mx-auto text-center space-y-6"
        >
          <div className={cn(
            "w-20 h-20 rounded-full mx-auto flex items-center justify-center",
            passed ? "bg-green-500/20" : "bg-red-500/20"
          )}>
            {passed ? (
              <Award className="w-10 h-10 text-green-500" />
            ) : (
              <XCircle className="w-10 h-10 text-red-500" />
            )}
          </div>

          <div>
            <h2 className="font-display text-xl mb-2">
              {t('learn.examResult')} – {t('learn.courseModule')} {moduleIndex}
            </h2>
            <p className={cn(
              "text-lg font-bold",
              passed ? "text-green-500" : "text-red-500"
            )}>
              {correctCount}/{EXAM_QUESTION_COUNT}
            </p>
            <p className="text-sm text-muted-foreground mt-2">
              {passed ? t('learn.examPassedMsg') : t('learn.examFailedMsg')}
            </p>
          </div>

          <div className="flex flex-col gap-3">
            {passed ? (
              <Button onClick={handleSaveAndContinue} disabled={saving} className="w-full">
                {saving ? '...' : t('learn.examContinue')}
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            ) : (
              <>
                <Button onClick={handleRetry} variant="outline" className="w-full">
                  <RotateCcw className="w-4 h-4 mr-2" />
                  {t('learn.examRetry')}
                </Button>
                <Button onClick={async () => {
                  setSaving(true);
                  await saveExamResult(moduleIndex, correctCount);
                  setSaving(false);
                  onBack();
                }} variant="ghost" className="w-full text-muted-foreground">
                  {t('learn.back')}
                </Button>
              </>
            )}
          </div>
        </motion.div>
      </div>
    );
  }

  // Question screen
  return (
    <div className="flex-1 px-4 py-6">
      <button onClick={onBack} className="flex items-center gap-2 text-muted-foreground hover:text-foreground mb-4 text-sm">
        <ChevronLeft className="w-4 h-4" />
        {t('learn.back')}
      </button>

      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <h2 className="font-display text-lg">
            {t('learn.miniExam')} – {t('learn.courseModule')} {moduleIndex}
          </h2>
          <span className="text-sm text-muted-foreground">
            {currentIndex + 1}/{examQuestions.length}
          </span>
        </div>
        <Progress value={((currentIndex + 1) / examQuestions.length) * 100} className="h-1.5" />
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="space-y-4"
        >
          <p className="font-display text-base leading-relaxed">
            {currentQuestion.question}
          </p>

          <div className="space-y-2">
            {currentQuestion.options.map((option, idx) => {
              const isCorrect = idx === currentQuestion.correctIndex;
              const isSelected = idx === selectedAnswer;

              return (
                <button
                  key={idx}
                  onClick={() => handleSelectAnswer(idx)}
                  disabled={isAnswered}
                  className={cn(
                    "w-full text-left p-3 rounded-lg border transition-all text-sm",
                    !isAnswered && isSelected && "border-gold bg-gold/10",
                    !isAnswered && !isSelected && "border-border hover:border-gold/30",
                    isAnswered && isCorrect && "border-green-500 bg-green-500/10",
                    isAnswered && isSelected && !isCorrect && "border-red-500 bg-red-500/10",
                    isAnswered && !isSelected && !isCorrect && "opacity-50"
                  )}
                >
                  <div className="flex items-center gap-2">
                    {isAnswered && isCorrect && <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0" />}
                    {isAnswered && isSelected && !isCorrect && <XCircle className="w-4 h-4 text-red-500 shrink-0" />}
                    <span>{option}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {isAnswered && currentQuestion.explanation && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-3 rounded-lg bg-muted/30 border border-border text-sm text-muted-foreground"
            >
              {currentQuestion.explanation}
            </motion.div>
          )}

          <div className="pt-2">
            {!isAnswered ? (
              <Button
                onClick={handleCheckAnswer}
                disabled={selectedAnswer === null}
                className="w-full"
              >
                {t('learn.checkAnswer')}
              </Button>
            ) : (
              <Button onClick={handleNext} className="w-full">
                {isLastQuestion ? t('learn.seeResults') : t('learn.nextQuestion')}
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            )}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
