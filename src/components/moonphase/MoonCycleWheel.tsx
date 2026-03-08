import { motion } from 'framer-motion';
import { moonPhases, MoonPhase, getMoonPhaseDay } from '@/utils/moonPhaseUtils';
import { useLanguage } from '@/contexts/LanguageContext';
import { Moon3DScene } from './Moon3DScene';
import { MoonDateTimeOverlay } from './MoonDateTimeOverlay';

interface MoonCycleWheelProps {
  currentPhaseId: MoonPhase;
  onSelectPhase: (phaseId: MoonPhase) => void;
}

export function MoonCycleWheel({ currentPhaseId, onSelectPhase }: MoonCycleWheelProps) {
  const { language } = useLanguage();
  const phaseDay = getMoonPhaseDay();

  return (
    <div className="w-full max-w-[400px] mx-auto">
      <Moon3DScene phaseDay={phaseDay} />
      <MoonDateTimeOverlay currentPhaseId={currentPhaseId} />

      {/* Phase navigation bar */}
      <div className="flex justify-center gap-1.5 pt-1 pb-2">
        {moonPhases.map((phase) => {
          const isCurrent = phase.id === currentPhaseId;
          return (
            <motion.button
              key={phase.id}
              whileHover={{ scale: 1.15 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => onSelectPhase(phase.id)}
              className={`
                w-9 h-9 rounded-full flex items-center justify-center text-base transition-colors
                ${isCurrent
                  ? 'bg-primary/20 border-2 border-primary'
                  : 'bg-card/60 border border-border/40 hover:border-primary/40'
                }
              `}
              aria-label={phase.name[language] || phase.name.en}
            >
              {phase.emoji}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
