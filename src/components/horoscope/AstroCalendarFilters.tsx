import { useLanguage } from '@/contexts/LanguageContext';
import { cn } from '@/lib/utils';

interface AstroCalendarFiltersProps {
  activeFilters: Set<string>;
  onToggle: (key: string) => void;
}

const FILTER_CONFIG = [
  { key: 'moons', emoji: '🌙', labelKey: 'astroCalendar.filter.moons' },
  { key: 'retrogrades', emoji: '℞', labelKey: 'astroCalendar.filter.retrogrades', color: 'text-red-400' },
  { key: 'eclipses', emoji: '◐', labelKey: 'astroCalendar.filter.eclipses', color: 'text-purple-400' },
  { key: 'aspects', emoji: '☌', labelKey: 'astroCalendar.filter.aspects', color: 'text-amber-300' },
  { key: 'other', emoji: '☀', labelKey: 'astroCalendar.filter.other', color: 'text-yellow-400' },
];

export function AstroCalendarFilters({ activeFilters, onToggle }: AstroCalendarFiltersProps) {
  const { t } = useLanguage();

  return (
    <div className="flex flex-wrap gap-1.5 justify-center">
      {FILTER_CONFIG.map(({ key, emoji, labelKey, color }) => {
        const isActive = activeFilters.has(key);
        return (
          <button
            key={key}
            onClick={() => onToggle(key)}
            className={cn(
              'flex items-center gap-1 px-2.5 py-1 rounded-full text-[0.625rem] font-medium transition-all duration-150 border',
              isActive
                ? 'bg-primary/15 border-primary/30 text-foreground'
                : 'bg-card/40 border-border/20 text-muted-foreground/50 opacity-60'
            )}
          >
            <span className={cn('text-xs', color)}>{emoji}</span>
            <span>{t(labelKey)}</span>
          </button>
        );
      })}
    </div>
  );
}
