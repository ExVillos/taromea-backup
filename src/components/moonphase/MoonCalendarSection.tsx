import { useState, useMemo, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';
import { getMoonPhaseForDate, MoonPhase } from '@/utils/moonPhaseUtils';
import { moonPhaseDetails } from '@/data/moonPhaseContent';
import { Collapsible, CollapsibleTrigger, CollapsibleContent } from '@/components/ui/collapsible';
import { PremiumGate } from '@/components/premium/PremiumGate';
import { ChevronLeft, ChevronRight, ChevronDown, Brain, HelpCircle, Ban, Sparkles } from 'lucide-react';

export function MoonCalendarSection() {
  const { language, t } = useLanguage();
  const [currentMonth, setCurrentMonth] = useState(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  });

  const today = useMemo(() => {
    const d = new Date();
    return new Date(d.getFullYear(), d.getMonth(), d.getDate());
  }, []);

  const calendarData = useMemo(() => {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();

    let startDow = firstDay.getDay() - 1;
    if (startDow < 0) startDow = 6;

    const days: { date: Date; phase: ReturnType<typeof getMoonPhaseForDate>; isCurrentMonth: boolean }[] = [];

    for (let i = startDow - 1; i >= 0; i--) {
      const d = new Date(year, month, -i);
      days.push({ date: d, phase: getMoonPhaseForDate(d), isCurrentMonth: false });
    }

    for (let i = 1; i <= daysInMonth; i++) {
      const d = new Date(year, month, i);
      days.push({ date: d, phase: getMoonPhaseForDate(d), isCurrentMonth: true });
    }

    const remaining = 7 - (days.length % 7);
    if (remaining < 7) {
      for (let i = 1; i <= remaining; i++) {
        const d = new Date(year, month + 1, i);
        days.push({ date: d, phase: getMoonPhaseForDate(d), isCurrentMonth: false });
      }
    }

    return days;
  }, [currentMonth]);

  const monthName = useMemo(() => {
    return currentMonth.toLocaleDateString(language === 'pl' ? 'pl-PL' : language, {
      month: 'long',
      year: 'numeric',
    });
  }, [currentMonth, language]);

  const dayLabels = useMemo(() => {
    const labels: string[] = [];
    for (let i = 1; i <= 7; i++) {
      const d = new Date(2024, 0, i);
      labels.push(d.toLocaleDateString(language === 'pl' ? 'pl-PL' : language, { weekday: 'narrow' }));
    }
    return labels;
  }, [language]);

  const prevMonth = () => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1));
  const nextMonth = () => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1));

  const [selectedDay, setSelectedDay] = useState<{ date: Date; phase: ReturnType<typeof getMoonPhaseForDate> } | null>(null);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const phaseDetailsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (selectedDay) {
      setDetailsOpen(true);
      // Scroll to phase details after animation starts
      setTimeout(() => {
        phaseDetailsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 300);
    } else {
      setDetailsOpen(false);
    }
  }, [selectedDay]);

  const isToday = (date: Date) =>
    date.getFullYear() === today.getFullYear() &&
    date.getMonth() === today.getMonth() &&
    date.getDate() === today.getDate();

  const isKeyPhase = (phaseId: MoonPhase) => phaseId === 'new_moon' || phaseId === 'full_moon';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4, duration: 0.4 }}
      className="mx-4 mb-6"
    >
      <h3 className="font-display text-sm text-foreground mb-4 text-center">
        {t('moonPhase.calendar')}
      </h3>

      <div className="bg-card/60 backdrop-blur-sm rounded-2xl border border-border/40 overflow-hidden shadow-sm">
        {/* Month navigation */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-border/20">
          <button onClick={prevMonth} className="p-2 rounded-lg hover:bg-muted/50 active:scale-95 transition-all">
            <ChevronLeft className="w-4 h-4 text-muted-foreground" />
          </button>
          <span className="font-display text-sm text-foreground capitalize">{monthName}</span>
          <button onClick={nextMonth} className="p-2 rounded-lg hover:bg-muted/50 active:scale-95 transition-all">
            <ChevronRight className="w-4 h-4 text-muted-foreground" />
          </button>
        </div>

        {/* Day headers */}
        <div className="grid grid-cols-7 px-2 pt-2.5">
          {dayLabels.map((label, i) => (
            <div key={i} className="text-center text-[0.625rem] text-muted-foreground/50 uppercase tracking-wider py-1 font-medium">
              {label}
            </div>
          ))}
        </div>

        {/* Calendar grid */}
        <div className="grid grid-cols-7 px-2 pb-2.5 gap-y-0.5">
          {calendarData.map((day, i) => {
            const dayIsToday = isToday(day.date);
            const keyPhase = isKeyPhase(day.phase.id);
            const isSelected = selectedDay?.date.getTime() === day.date.getTime();

            return (
              <button
                key={i}
                onClick={() => {
                  if (day.isCurrentMonth) {
                    setSelectedDay(isSelected ? null : day);
                  }
                }}
                className={`
                  relative flex flex-col items-center justify-center py-1.5 rounded-lg transition-all duration-150 text-xs
                  ${!day.isCurrentMonth ? 'opacity-20 pointer-events-none' : 'hover:bg-muted/30 active:scale-95'}
                  ${dayIsToday ? 'ring-2 ring-primary bg-primary/15' : ''}
                  ${isSelected && !dayIsToday ? 'bg-primary/12 ring-1.5 ring-primary/40' : ''}
                  ${isSelected && dayIsToday ? 'ring-2 ring-primary bg-primary/25' : ''}
                `}
              >
                <span className={`text-[0.625rem] leading-none font-medium ${dayIsToday ? 'text-primary font-bold' : 'text-muted-foreground'}`}>
                  {day.date.getDate()}
                </span>
                <span className={`text-sm leading-none mt-0.5 transition-transform ${keyPhase ? 'scale-110' : ''}`}>
                  {day.phase.emoji}
                </span>
                {dayIsToday && (
                  <span className="absolute -bottom-0.5 w-1 h-1 rounded-full bg-primary" />
                )}
              </button>
            );
          })}
        </div>

        {/* Selected day detail */}
        <AnimatePresence>
          {selectedDay && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="px-4 py-3.5 border-t border-border/20 bg-muted/15">
                <div className="flex items-center gap-2.5 mb-2">
                  <span className="text-lg">{selectedDay.phase.emoji}</span>
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      {selectedDay.phase.name[language] || selectedDay.phase.name.en}
                    </p>
                    <p className="text-[0.625rem] text-muted-foreground mt-0.5">
                      {selectedDay.date.toLocaleDateString(language === 'pl' ? 'pl-PL' : language, {
                        weekday: 'long',
                        day: 'numeric',
                        month: 'long',
                      })}
                    </p>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed mb-2.5">
                  {moonPhaseDetails[selectedDay.phase.id]?.essence[language] ||
                    moonPhaseDetails[selectedDay.phase.id]?.essence.en}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Phase details collapsible */}
      {selectedDay && (() => {
        const detail = moonPhaseDetails[selectedDay.phase.id];
        if (!detail) return null;
        const essence = detail.essence[language] || detail.essence.en;
        const psychology = detail.psychology[language] || detail.psychology.en;
        const bestQuestions = detail.bestQuestions[language] || detail.bestQuestions.en;
        const dontAsk = detail.dontAsk[language] || detail.dontAsk.en;
        const cardMeaning = detail.cardMeaning[language] || detail.cardMeaning.en;

        return (
          <Collapsible ref={phaseDetailsRef} open={detailsOpen} onOpenChange={setDetailsOpen} className="mt-3">
            <CollapsibleTrigger asChild>
              <button className="w-full flex items-center gap-2 rounded-2xl p-4 border shadow-sm transition-all bg-card/60 backdrop-blur-sm border-border/40">
                <Sparkles className="w-4 h-4 text-primary" />
                <h3 className="font-display text-sm text-foreground flex-1 text-left">{t('moonPhase.spreadsForPhase')}</h3>
                <ChevronDown className={`w-4 h-4 text-muted-foreground transition-transform duration-200 ${detailsOpen ? 'rotate-180' : ''}`} />
              </button>
            </CollapsibleTrigger>
            <CollapsibleContent className="overflow-hidden data-[state=open]:animate-collapsible-down data-[state=closed]:animate-collapsible-up">
              <div className="rounded-b-2xl p-4 border border-t-0 shadow-sm -mt-2 pt-6 bg-card/40 border-border/30">
                <PremiumGate feature="full_horoscope" showLockOverlay>
                  <div className="space-y-4">
                    <p className="text-sm text-muted-foreground italic leading-relaxed">{essence}</p>

                    <div className="bg-card/60 backdrop-blur-sm rounded-xl p-4 border border-border/40 shadow-sm">
                      <div className="flex items-center gap-2 mb-3">
                        <Brain className="w-4 h-4 text-primary" />
                        <h4 className="font-display text-sm text-foreground">{t('moonPhase.psychology')}</h4>
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed">{psychology}</p>
                    </div>

                    <div className="bg-card/60 backdrop-blur-sm rounded-xl p-4 border border-border/40 shadow-sm">
                      <div className="flex items-center gap-2 mb-3">
                        <HelpCircle className="w-4 h-4 text-primary" />
                        <h4 className="font-display text-sm text-foreground">{t('moonPhase.bestQuestions')}</h4>
                      </div>
                      <ul className="space-y-2">
                        {bestQuestions.map((q, i) => (
                          <li key={i} className="text-sm text-muted-foreground flex items-start gap-2.5">
                            <span className="text-primary mt-0.5 shrink-0">•</span>
                            <span>{q}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="bg-card/60 backdrop-blur-sm rounded-xl p-4 border border-border/40 shadow-sm">
                      <div className="flex items-center gap-2 mb-3">
                        <Ban className="w-4 h-4 text-destructive/70" />
                        <h4 className="font-display text-sm text-foreground">{t('moonPhase.dontAsk')}</h4>
                      </div>
                      <ul className="space-y-2">
                        {dontAsk.map((q, i) => (
                          <li key={i} className="text-sm text-muted-foreground flex items-start gap-2.5">
                            <span className="text-destructive/60 mt-0.5 shrink-0">✕</span>
                            <span>{q}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="bg-card/60 backdrop-blur-sm rounded-xl p-4 border border-border/40 shadow-sm">
                      <div className="flex items-center gap-2 mb-3">
                        <Sparkles className="w-4 h-4 text-primary" />
                        <h4 className="font-display text-sm text-foreground">{t('moonPhase.cardMeaning')}</h4>
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed italic">{cardMeaning}</p>
                    </div>
                  </div>
                </PremiumGate>
              </div>
            </CollapsibleContent>
          </Collapsible>
        );
      })()}
    </motion.div>
  );
}
