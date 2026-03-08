import * as React from 'react';
import { format, parse } from 'date-fns';
import { pl, enUS, de, nl, ru, uk, pt, it, es, fr, sv, nb, type Locale } from 'date-fns/locale';
import { CalendarIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { useLanguage } from '@/contexts/LanguageContext';

const localeMap: Record<string, Locale> = {
  pl, en: enUS, de, nl, ru, uk, pt, it, es, fr, sv, no: nb,
};

interface BirthDatePickerProps {
  value: string; // YYYY-MM-DD
  onChange: (val: string) => void;
  id?: string;
}

export function BirthDatePicker({ value, onChange, id }: BirthDatePickerProps) {
  const { language, t } = useLanguage();
  const [open, setOpen] = React.useState(false);

  const locale = localeMap[language] || enUS;
  const currentYear = new Date().getFullYear();

  const selectedDate = React.useMemo(() => {
    if (!value) return undefined;
    const d = parse(value, 'yyyy-MM-dd', new Date());
    return isNaN(d.getTime()) ? undefined : d;
  }, [value]);

  const displayValue = React.useMemo(() => {
    if (!selectedDate) return null;
    return format(selectedDate, 'd MMMM yyyy', { locale });
  }, [selectedDate, locale]);

  const handleSelect = React.useCallback((date: Date | undefined) => {
    if (date) {
      onChange(format(date, 'yyyy-MM-dd'));
      setOpen(false);
    }
  }, [onChange]);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          id={id}
          variant="outline"
          className={cn(
            'w-full justify-start text-left font-normal h-10 border border-input bg-background px-3 py-2 text-base ring-offset-background hover:bg-background focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 md:text-sm overflow-hidden',
            !selectedDate && 'text-muted-foreground'
          )}
        >
          <CalendarIcon className="mr-2 h-4 w-4 shrink-0" />
          <span className="truncate">{displayValue || t('loveMatch.selectDate')}</span>
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0" align="start">
        <Calendar
          mode="single"
          selected={selectedDate}
          onSelect={handleSelect}
          disabled={(date) => date > new Date() || date < new Date('1920-01-01')}
          initialFocus
          captionLayout="dropdown-buttons"
          fromYear={1920}
          toYear={currentYear}
          locale={locale}
          className="p-3 pointer-events-auto"
        />
      </PopoverContent>
    </Popover>
  );
}
