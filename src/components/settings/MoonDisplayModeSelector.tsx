import { motion } from 'framer-motion';
import { Eye, EyeOff } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useProfile, MoonDisplayMode } from '@/hooks/useProfile';
import { cn } from '@/lib/utils';

export function MoonDisplayModeSelector() {
  const { t } = useLanguage();
  const { profile, setMoonDisplayMode } = useProfile();

  if (!profile) return null;

  const currentMode = profile.moon_display_mode;

  const modes: { id: MoonDisplayMode; icon: React.ReactNode; labelKey: string; descKey: string }[] = [
    { id: 'simple', icon: <EyeOff className="w-4 h-4" />, labelKey: 'moonPhase.settings.simple', descKey: 'moonPhase.settings.simpleDesc' },
    { id: 'detailed', icon: <Eye className="w-4 h-4" />, labelKey: 'moonPhase.settings.detailed', descKey: 'moonPhase.settings.detailedDesc' },
  ];

  return (
    <div className="space-y-2">
      {modes.map((mode) => (
        <motion.button
          key={mode.id}
          whileHover={{ x: 2 }}
          onClick={() => setMoonDisplayMode(mode.id)}
          className={cn(
            'w-full flex items-center gap-3 p-3.5 rounded-xl text-left transition-all',
            'bg-card/50 border',
            currentMode === mode.id
              ? 'border-primary/40 bg-primary/5'
              : 'border-border/50 hover:border-border'
          )}
        >
          <div className={cn(
            'w-8 h-8 rounded-full flex items-center justify-center shrink-0',
            currentMode === mode.id ? 'bg-primary/20 text-primary' : 'bg-muted text-muted-foreground'
          )}>
            {mode.icon}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-foreground">{t(mode.labelKey)}</p>
            <p className="text-xs text-muted-foreground mt-0.5">{t(mode.descKey)}</p>
          </div>
          {currentMode === mode.id && (
            <div className="w-2 h-2 rounded-full bg-primary shrink-0" />
          )}
        </motion.button>
      ))}
    </div>
  );
}
