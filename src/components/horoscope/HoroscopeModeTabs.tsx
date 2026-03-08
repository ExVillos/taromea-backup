import { useLanguage } from '@/contexts/LanguageContext';
import { cn } from '@/lib/utils';
import type { HoroscopeMode } from '@/hooks/useHoroscope';

interface HoroscopeModeTabsProps {
  mode: HoroscopeMode;
  onModeChange: (mode: HoroscopeMode) => void;
}

const modes: { id: HoroscopeMode; labelKey: string }[] = [
  { id: 'daily', labelKey: 'horoscope.modeDaily' },
  { id: 'tomorrow', labelKey: 'horoscope.modeTomorrow' },
  { id: 'weekly', labelKey: 'horoscope.modeWeekly' },
  { id: 'monthly', labelKey: 'horoscope.modeMonthly' },
  { id: 'yearly', labelKey: 'horoscope.modeYearly' },
];

export function HoroscopeModeTabs({ mode, onModeChange }: HoroscopeModeTabsProps) {
  const { t } = useLanguage();

  return (
    <div className="flex gap-1 overflow-x-auto scrollbar-hide pb-1 bg-card/60 border border-gold/15 rounded-2xl p-1">
      {modes.map(({ id, labelKey }) => (
        <button
          key={id}
          onClick={() => onModeChange(id)}
          className={cn(
            'flex-1 min-w-0 px-2.5 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition-all',
            mode === id
              ? 'bg-background text-gold shadow-sm'
              : 'text-muted-foreground hover:text-foreground'
          )}
        >
          {t(labelKey)}
        </button>
      ))}
    </div>
  );
}
