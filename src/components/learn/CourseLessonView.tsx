import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Target, Brain, PenLine, AlertTriangle, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PageHeader } from '@/components/PageHeader';
import { Progress } from '@/components/ui/progress';

import { cn } from '@/lib/utils';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/hooks/useAuth';
import { useLearnProgress } from '@/hooks/useLearnProgress';
import type { TarotCourseLesson } from '@/data/tarotCourse';

interface CourseLessonViewProps {
  lesson: TarotCourseLesson;
  onBack: () => void;
}

type LessonTab = 'theory' | 'practice' | 'homework' | 'mistakes' | 'summary';

const TABS: { key: LessonTab; icon: typeof BookOpen; labelKey: string }[] = [
  { key: 'theory', icon: BookOpen, labelKey: 'learn.theory' },
  { key: 'practice', icon: Brain, labelKey: 'learn.practice' },
  { key: 'homework', icon: PenLine, labelKey: 'learn.homework' },
  { key: 'mistakes', icon: AlertTriangle, labelKey: 'learn.commonMistakes' },
  { key: 'summary', icon: CheckCircle, labelKey: 'learn.summary' },
];

export function CourseLessonView({ lesson, onBack }: CourseLessonViewProps) {
  const { t } = useLanguage();
  const { user } = useAuth();
  const { markLessonCompleted, isLessonCompleted } = useLearnProgress();
  const [activeTab, setActiveTab] = useState<LessonTab>('theory');
  const completed = isLessonCompleted(lesson.id);

  const getTabContent = (tab: LessonTab): string => {
    switch (tab) {
      case 'theory': return lesson.theory;
      case 'practice': return lesson.practice;
      case 'homework': return lesson.homework;
      case 'mistakes': return lesson.commonMistakes;
      case 'summary': return lesson.summary;
    }
  };

  const handleComplete = async () => {
    if (user) {
      await markLessonCompleted(lesson.id);
    }
    onBack();
  };

  const tabIndex = TABS.findIndex(t => t.key === activeTab);
  const progressValue = ((tabIndex + 1) / TABS.length) * 100;

  return (
    <div className="flex-1">
      <PageHeader
        title={`${lesson.icon} ${lesson.title}`}
        subtitle={`#${lesson.number}`}
        onBack={onBack}
      />

      <div className="px-4 space-y-4">
        {/* Objective */}
        <div className="p-3 rounded-xl bg-gold/5 border border-gold/15">
          <div className="flex items-start gap-2">
            <Target className="w-4 h-4 text-gold mt-0.5 shrink-0" />
            <div>
              <span className="text-xs font-medium text-gold">{t('learn.lessonObjective')}</span>
              <p className="text-sm text-foreground mt-0.5">{lesson.objective}</p>
            </div>
          </div>
        </div>

        {/* Progress */}
        <Progress value={progressValue} className="h-1" />

        {/* Tab buttons */}
        <div className="flex flex-wrap gap-1.5">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={cn(
                  "flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors shrink-0",
                  isActive
                    ? "bg-gold/20 text-gold border border-gold/30"
                    : "bg-card/50 text-muted-foreground border border-transparent hover:bg-card/80"
                )}
              >
                <Icon className="w-3.5 h-3.5" />
                {t(tab.labelKey)}
              </button>
            );
          })}
        </div>

        {/* Tab content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="text-foreground leading-relaxed whitespace-pre-line text-sm min-h-[200px]"
          >
            {getTabContent(activeTab)}
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        <div className="flex gap-3 pb-4">
          {tabIndex > 0 && (
            <Button
              variant="outline"
              className="flex-1"
              onClick={() => setActiveTab(TABS[tabIndex - 1].key)}
            >
              {t('learn.back')}
            </Button>
          )}
          {tabIndex < TABS.length - 1 ? (
            <Button
              variant="mystical"
              className="flex-1"
              onClick={() => setActiveTab(TABS[tabIndex + 1].key)}
            >
              {t('learn.next')}
            </Button>
          ) : (
            <Button
              variant="mystical"
              className="flex-1"
              onClick={handleComplete}
            >
              {completed ? t('learn.backToLearning') : t('learn.completeLesson')}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
