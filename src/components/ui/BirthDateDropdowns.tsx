import { useState, useEffect, useCallback } from 'react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useLanguage } from '@/contexts/LanguageContext';

const monthOptions = [
  { value: '1', labelKey: 'months.january' },
  { value: '2', labelKey: 'months.february' },
  { value: '3', labelKey: 'months.march' },
  { value: '4', labelKey: 'months.april' },
  { value: '5', labelKey: 'months.may' },
  { value: '6', labelKey: 'months.june' },
  { value: '7', labelKey: 'months.july' },
  { value: '8', labelKey: 'months.august' },
  { value: '9', labelKey: 'months.september' },
  { value: '10', labelKey: 'months.october' },
  { value: '11', labelKey: 'months.november' },
  { value: '12', labelKey: 'months.december' },
];

interface BirthDateDropdownsProps {
  value: string; // YYYY-MM-DD
  onChange: (val: string) => void;
  id?: string;
}

export function BirthDateDropdowns({ value, onChange, id }: BirthDateDropdownsProps) {
  const { t } = useLanguage();

  const [day, setDay] = useState('');
  const [month, setMonth] = useState('');
  const [year, setYear] = useState('');

  useEffect(() => {
    if (!value) return;
    const parts = value.split('-');
    if (parts.length !== 3) return;
    setYear(parts[0]);
    setMonth(String(parseInt(parts[1], 10)));
    setDay(String(parseInt(parts[2], 10)));
  }, [value]);

  const currentYear = new Date().getFullYear();

  const years = (() => {
    const arr: number[] = [];
    for (let y = currentYear; y >= 1920; y--) arr.push(y);
    return arr;
  })();

  const days = (() => {
    const arr: number[] = [];
    for (let d = 1; d <= 31; d++) arr.push(d);
    return arr;
  })();

  const buildDate = useCallback(
    (d: string, m: string, y: string) => {
      if (d && m && y) {
        const dd = d.padStart(2, '0');
        const mm = m.padStart(2, '0');
        onChange(`${y}-${mm}-${dd}`);
      }
    },
    [onChange],
  );

  return (
    <div className="grid grid-cols-3 gap-2" id={id}>
      {/* Day */}
      <Select value={day} onValueChange={(v) => { setDay(v); buildDate(v, month, year); }}>
        <SelectTrigger className="border-input">
          <SelectValue placeholder={t('onboarding.day')} />
        </SelectTrigger>
        <SelectContent className="z-[100] bg-popover">
          {days.map((d) => (
            <SelectItem key={d} value={String(d)}>
              {String(d).padStart(2, '0')}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {/* Month */}
      <Select value={month} onValueChange={(v) => { setMonth(v); buildDate(day, v, year); }}>
        <SelectTrigger className="border-input">
          <SelectValue placeholder={t('onboarding.month')} />
        </SelectTrigger>
        <SelectContent className="z-[100] bg-popover">
          {monthOptions.map((m) => (
            <SelectItem key={m.value} value={m.value}>
              {t(m.labelKey)}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {/* Year */}
      <Select value={year} onValueChange={(v) => { setYear(v); buildDate(day, month, v); }}>
        <SelectTrigger className="border-input">
          <SelectValue placeholder={t('onboarding.year')} />
        </SelectTrigger>
        <SelectContent className="z-[100] bg-popover max-h-60">
          {years.map((y) => (
            <SelectItem key={y} value={String(y)}>
              {y}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
