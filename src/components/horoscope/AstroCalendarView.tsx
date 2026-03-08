import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { getEventsForMonth, getEventsForDate, getEventMarker, getUpcomingEvents, EVENT_CATEGORIES } from '@/utils/astrologicalCalendar';
import { AstroEvent, AstroEventType } from '@/data/astrologicalEvents';
import { AstroEventCard } from './AstroEventCard';
import { AstroCalendarFilters } from './AstroCalendarFilters';

export function AstroCalendarView() {
  const { language, t } = useLanguage();
  const [currentMonth, setCurrentMonth] = useState(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  });
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [activeFilters, setActiveFilters] = useState<Set<string>>(new Set(['moons', 'retrogrades', 'eclipses', 'aspects', 'other']));

  const today = useMemo(() => {
    const d = new Date();
    return new Date(d.getFullYear(), d.getMonth(), d.getDate());
  }, []);

  // Build allowed types from active filters
  const allowedTypes = useMemo(() => {
    const types = new Set<AstroEventType>();
    activeFilters.forEach(filter => {
      const category = EVENT_CATEGORIES[filter as keyof typeof EVENT_CATEGORIES];
      if (category) category.forEach(t => types.add(t));
    });
    return types;
  }, [activeFilters]);

  const monthEvents = useMemo(
    () => getEventsForMonth(currentMonth.getFullYear(), currentMonth.getMonth())
      .filter(e => allowedTypes.has(e.type)),
    [currentMonth, allowedTypes]
  );

  const eventsByDay = useMemo(() => {
    const map = new Map<number, AstroEvent[]>();
    monthEvents.forEach(event => {
      const day = new Date(event.date).getDate();
      if (!map.has(day)) map.set(day, []);
      map.get(day)!.push(event);
    });
    return map;
  }, [monthEvents]);

  const selectedEvents = useMemo(() => {
    if (!selectedDate) return [];
    return getEventsForDate(selectedDate).filter(e => allowedTypes.has(e.type));
  }, [selectedDate, allowedTypes]);

  const calendarDays = useMemo(() => {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    let startDow = firstDay.getDay() - 1;
    if (startDow < 0) startDow = 6;

    const days: { date: Date; isCurrentMonth: boolean }[] = [];
    for (let i = startDow - 1; i >= 0; i--) {
      days.push({ date: new Date(year, month, -i), isCurrentMonth: false });
    }
    for (let i = 1; i <= daysInMonth; i++) {
      days.push({ date: new Date(year, month, i), isCurrentMonth: true });
    }
    const remaining = 7 - (days.length % 7);
    if (remaining < 7) {
      for (let i = 1; i <= remaining; i++) {
        days.push({ date: new Date(year, month + 1, i), isCurrentMonth: false });
      }
    }
    return days;
  }, [currentMonth]);

  const monthName = useMemo(() => {
    return currentMonth.toLocaleDateString(language === 'pl' ? 'pl-PL' : language, {
      month: 'long', year: 'numeric',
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

  const isToday = (date: Date) =>
    date.getFullYear() === today.getFullYear() &&
    date.getMonth() === today.getMonth() &&
    date.getDate() === today.getDate();

  const isSelected = (date: Date) =>
    selectedDate &&
    date.getFullYear() === selectedDate.getFullYear() &&
    date.getMonth() === selectedDate.getMonth() &&
    date.getDate() === selectedDate.getDate();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <h3 className="font-display text-sm text-foreground mb-4 text-center">
        {t('astroCalendar.title')}
      </h3>

      {/* Filters */}
      <AstroCalendarFilters activeFilters={activeFilters} onToggle={(key) => {
        setActiveFilters(prev => {
          const next = new Set(prev);
          if (next.has(key)) next.delete(key);
          else next.add(key);
          return next;
        });
      }} />

      <div className="bg-card/60 backdrop-blur-sm rounded-2xl border border-border/40 overflow-hidden shadow-sm mt-3">
        {/* Month nav */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-border/20">
          <button onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1))} className="p-2 rounded-lg hover:bg-muted/50 active:scale-95 transition-all">
            <ChevronLeft className="w-4 h-4 text-muted-foreground" />
          </button>
          <span className="font-display text-sm text-foreground capitalize">{monthName}</span>
          <button onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1))} className="p-2 rounded-lg hover:bg-muted/50 active:scale-95 transition-all">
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
          {calendarDays.map((day, i) => {
            const dayNum = day.date.getDate();
            const events = day.isCurrentMonth ? (eventsByDay.get(dayNum) || []) : [];
            const dayIsToday = isToday(day.date);
            const dayIsSelected = isSelected(day.date);

            return (
              <button
                key={i}
                onClick={() => {
                  if (day.isCurrentMonth) {
                    setSelectedDate(dayIsSelected ? null : day.date);
                  }
                }}
                className={`
                  relative flex flex-col items-center justify-center py-1.5 rounded-lg transition-all duration-150 text-xs min-h-[40px]
                  ${!day.isCurrentMonth ? 'opacity-20 pointer-events-none' : 'hover:bg-muted/30 active:scale-95'}
                  ${dayIsToday ? 'ring-2 ring-primary bg-primary/15' : ''}
                  ${dayIsSelected && !dayIsToday ? 'bg-primary/12 ring-1.5 ring-primary/40' : ''}
                  ${dayIsSelected && dayIsToday ? 'ring-2 ring-primary bg-primary/25' : ''}
                `}
              >
                <span className={`text-[0.625rem] leading-none font-medium ${dayIsToday ? 'text-primary font-bold' : 'text-muted-foreground'}`}>
                  {dayNum}
                </span>
                {events.length > 0 && (
                  <div className="flex gap-0.5 mt-0.5">
                    {events.slice(0, 3).map((event, ei) => {
                      const marker = getEventMarker(event.type);
                      return (
                        <span key={ei} className={`text-[0.5rem] leading-none ${marker.color}`}>
                          {marker.symbol}
                        </span>
                      );
                    })}
                    {events.length > 3 && (
                      <span className="text-[0.4375rem] leading-none text-muted-foreground/50">+{events.length - 3}</span>
                    )}
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* Legend */}
        <div className="px-4 py-2 border-t border-border/20 flex flex-wrap gap-3 text-[0.625rem] text-muted-foreground/60">
          <span>🌑 {t('astroCalendar.newMoon')}</span>
          <span>🌕 {t('astroCalendar.fullMoon')}</span>
          <span className="text-red-400">℞ {t('astroCalendar.retrograde')}</span>
          <span className="text-purple-400">◐ {t('astroCalendar.eclipse')}</span>
          <span className="text-amber-300">☌ {t('astroCalendar.conjunction')}</span>
          <span className="text-yellow-400">☀ {t('astroCalendar.season')}</span>
        </div>

        {/* Selected date events */}
        <AnimatePresence>
          {selectedDate && selectedEvents.length > 0 && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="px-4 py-3.5 border-t border-border/20 bg-muted/15 space-y-3">
                {selectedEvents.map(event => (
                  <AstroEventCard key={event.id} event={event} />
                ))}
              </div>
            </motion.div>
          )}
          {selectedDate && selectedEvents.length === 0 && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden"
            >
              <div className="px-4 py-3 border-t border-border/20 bg-muted/15">
                <p className="text-xs text-muted-foreground text-center">{t('astroCalendar.noEvents')}</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Upcoming events */}
      <UpcomingEventsSection allowedTypes={allowedTypes} />
    </motion.div>
  );
}

function UpcomingEventsSection({ allowedTypes }: { allowedTypes: Set<AstroEventType> }) {
  const { t } = useLanguage();
  const upcoming = useMemo(() => getUpcomingEvents(8).filter(e => allowedTypes.has(e.type)), [allowedTypes]);

  if (upcoming.length === 0) return null;

  return (
    <div className="mt-4">
      <h4 className="font-display text-xs text-muted-foreground mb-3 text-center uppercase tracking-wider">
        {t('astroCalendar.upcoming')}
      </h4>
      <div className="space-y-2">
        {upcoming.map((event: AstroEvent) => (
          <AstroEventCard key={event.id} event={event} showDate />
        ))}
      </div>
    </div>
  );
}
