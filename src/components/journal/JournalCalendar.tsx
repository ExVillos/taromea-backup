import { useMemo, useState, memo } from 'react';
import { Locale, format, startOfMonth, endOfMonth, eachDayOfInterval } from 'date-fns';
import { pl, enUS, de, ru, uk, es, fr, it, pt, nl, sv, nb } from 'date-fns/locale';
import { Calendar } from '@/components/ui/calendar';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight, List } from 'lucide-react';
import { cn } from '@/lib/utils';
import { JournalEntry } from '@/types/journal';
import { useLanguage, Language } from '@/contexts/LanguageContext';
import { DayEntriesSheet } from './DayEntriesSheet';

interface JournalCalendarProps {
  entries: JournalEntry[];
  onSelectEntry: (entry: JournalEntry) => void;
  onViewModeChange: () => void;
}

const localeMap: Record<Language, Locale> = {
  pl, en: enUS, de, ru, uk, es, fr, it, pt, nl, sv, no: nb
};

function JournalCalendarComponent({ entries, onSelectEntry, onViewModeChange }: JournalCalendarProps) {
  const { t, language } = useLanguage();
  const [currentMonth, setCurrentMonth] = useState<Date>(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);

  // Group entries by date
  const entriesByDate = useMemo(() => {
    const grouped = new Map<string, JournalEntry[]>();
    entries.forEach(entry => {
      const dateKey = format(entry.date, 'yyyy-MM-dd');
      if (!grouped.has(dateKey)) {
        grouped.set(dateKey, []);
      }
      grouped.get(dateKey)!.push(entry);
    });
    return grouped;
  }, [entries]);

  // Get dates with entries for the current month
  const datesWithEntries = useMemo(() => {
    const monthStart = startOfMonth(currentMonth);
    const monthEnd = endOfMonth(currentMonth);
    const days = eachDayOfInterval({ start: monthStart, end: monthEnd });
    
    return days.filter(day => {
      const dateKey = format(day, 'yyyy-MM-dd');
      return entriesByDate.has(dateKey);
    });
  }, [currentMonth, entriesByDate]);

  // Get entry types for a specific date
  const getEntryTypesForDate = (date: Date) => {
    const dateKey = format(date, 'yyyy-MM-dd');
    const dayEntries = entriesByDate.get(dateKey) || [];
    return {
      hasCardOfDay: dayEntries.some(e => e.type === 'card-of-day'),
      hasSpread: dayEntries.some(e => e.type === 'spread' || !e.type),
      hasConversation: dayEntries.some(e => e.type === 'conversation'),
      count: dayEntries.length
    };
  };

  // Get entries for selected date
  const selectedDateEntries = useMemo(() => {
    if (!selectedDate) return [];
    const dateKey = format(selectedDate, 'yyyy-MM-dd');
    return entriesByDate.get(dateKey) || [];
  }, [selectedDate, entriesByDate]);

  const handleDayClick = (date: Date) => {
    const dateKey = format(date, 'yyyy-MM-dd');
    if (entriesByDate.has(dateKey)) {
      setSelectedDate(date);
    }
  };

  const handlePreviousMonth = () => {
    setCurrentMonth(prev => new Date(prev.getFullYear(), prev.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentMonth(prev => new Date(prev.getFullYear(), prev.getMonth() + 1, 1));
  };

  // Custom day content with entry indicators
  const renderDay = (day: Date) => {
    const types = getEntryTypesForDate(day);
    const hasEntries = types.count > 0;

    return (
      <div className="relative w-full h-full flex flex-col items-center justify-center">
        <span>{format(day, 'd')}</span>
        {hasEntries && (
          <div className="absolute bottom-0.5 flex gap-0.5">
            {types.hasCardOfDay && (
              <div className="w-1.5 h-1.5 rounded-full bg-gold" />
            )}
            {types.hasSpread && (
              <div className="w-1.5 h-1.5 rounded-full bg-mystic" />
            )}
            {types.hasConversation && (
              <div className="w-1.5 h-1.5 rounded-full bg-cosmic" />
            )}
          </div>
        )}
      </div>
    );
  };

  // Create modifiers for days with entries
  const modifiers = useMemo(() => ({
    hasEntries: datesWithEntries
  }), [datesWithEntries]);

  const modifiersStyles = {
    hasEntries: {
      fontWeight: 'bold' as const
    }
  };

  return (
    <div className="space-y-4">
      {/* Calendar header with navigation */}
      <div className="flex items-center justify-between px-2">
        <Button
          variant="ghost"
          size="icon"
          onClick={handlePreviousMonth}
          className="h-8 w-8"
        >
          <ChevronLeft className="h-4 w-4" />
        </Button>
        
        <h3 className="font-display text-lg text-gold">
          {format(currentMonth, 'LLLL yyyy', { locale: localeMap[language] })}
        </h3>
        
        <div className="flex gap-1">
          <Button
            variant="ghost"
            size="icon"
            onClick={handleNextMonth}
            className="h-8 w-8"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={onViewModeChange}
            className="h-8 w-8"
            title={t('journal.listView')}
          >
            <List className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Legend */}
      <div className="flex items-center justify-center gap-4 text-xs text-muted-foreground">
        <div className="flex items-center gap-1">
          <div className="w-2 h-2 rounded-full bg-gold" />
          <span>{t('journal.cardOfDay')}</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-2 h-2 rounded-full bg-mystic" />
          <span>{t('journal.spreads')}</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-2 h-2 rounded-full bg-cosmic" />
          <span>{t('journal.conversations')}</span>
        </div>
      </div>

      {/* Calendar */}
      <div className="flex justify-center">
        <Calendar
          mode="single"
          month={currentMonth}
          onMonthChange={setCurrentMonth}
          locale={localeMap[language]}
          modifiers={modifiers}
          modifiersStyles={modifiersStyles}
          onDayClick={handleDayClick}
          className="rounded-xl border border-gold/20 bg-card/50 backdrop-blur-sm"
          classNames={{
            months: "flex flex-col sm:flex-row space-y-4 sm:space-x-4 sm:space-y-0",
            month: "space-y-4",
            caption: "hidden", // We use our own header
            nav: "hidden",
            table: "w-full border-collapse space-y-1",
            head_row: "flex",
            head_cell: "text-muted-foreground rounded-md w-10 font-normal text-[0.8rem]",
            row: "flex w-full mt-2",
            cell: cn(
              "h-10 w-10 text-center text-sm p-0 relative",
              "[&:has([aria-selected])]:bg-gold/20",
              "first:[&:has([aria-selected])]:rounded-l-md",
              "last:[&:has([aria-selected])]:rounded-r-md",
              "focus-within:relative focus-within:z-20"
            ),
            day: cn(
              "h-10 w-10 p-0 font-normal",
              "hover:bg-gold/10 rounded-md transition-colors",
              "aria-selected:bg-gold/20 aria-selected:text-gold"
            ),
            day_selected: "bg-gold/20 text-gold hover:bg-gold/30 focus:bg-gold/30",
            day_today: "bg-accent text-accent-foreground ring-1 ring-gold/30",
            day_outside: "text-muted-foreground opacity-50",
            day_disabled: "text-muted-foreground opacity-50",
            day_hidden: "invisible",
          }}
          components={{
            DayContent: ({ date }) => renderDay(date)
          }}
        />
      </div>

      {/* Entries count for current month */}
      <div className="text-center text-sm text-muted-foreground">
        {datesWithEntries.length} {t('journal.daysWithEntriesThisMonth')}
      </div>

      {/* Day entries sheet */}
      <DayEntriesSheet
        date={selectedDate}
        entries={selectedDateEntries}
        onClose={() => setSelectedDate(null)}
        onSelectEntry={(entry) => {
          setSelectedDate(null);
          onSelectEntry(entry);
        }}
      />
    </div>
  );
}

export const JournalCalendar = memo(JournalCalendarComponent);
