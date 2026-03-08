import { Heart, Briefcase, Brain, Sprout, Star } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { cn } from '@/lib/utils';

export type ThematicFocus = 'general' | 'love' | 'career' | 'emotions' | 'growth';

interface HoroscopeThemeTabsProps {
  theme: ThematicFocus;
  onThemeChange: (theme: ThematicFocus) => void;
}

const themes: { id: ThematicFocus; icon: typeof Star; labelKey: string }[] = [
  { id: 'general', icon: Star, labelKey: 'horoscope.themeGeneral' },
  { id: 'love', icon: Heart, labelKey: 'horoscope.themeLove' },
  { id: 'career', icon: Briefcase, labelKey: 'horoscope.themeCareer' },
  { id: 'emotions', icon: Brain, labelKey: 'horoscope.themeEmotions' },
  { id: 'growth', icon: Sprout, labelKey: 'horoscope.themeGrowth' },
];

export function HoroscopeThemeTabs({ theme, onThemeChange }: HoroscopeThemeTabsProps) {
  const { t } = useLanguage();

  return (
    <div className="flex flex-wrap gap-1.5">
      {themes.map(({ id, icon: Icon, labelKey }) => (
        <button
          key={id}
          onClick={() => onThemeChange(id)}
          className={cn(
            'flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all',
            theme === id
              ? 'bg-gold/15 text-gold border border-gold/30'
              : 'bg-card/40 text-muted-foreground border border-border/30 hover:border-gold/20 hover:text-foreground'
          )}
        >
          <Icon className="w-3.5 h-3.5" />
          {t(labelKey)}
        </button>
      ))}
    </div>
  );
}
