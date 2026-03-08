import { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { format } from 'date-fns';
import { pl, enUS, de, nl, ru, uk, pt, it, es, fr, sv, nb } from 'date-fns/locale';
import { useLanguage, Language } from '@/contexts/LanguageContext';
import { moonPhases, MoonPhase, getMoonIllumination } from '@/utils/moonPhaseUtils';

const localeMap: Record<Language, typeof pl> = {
  pl, en: enUS, de, nl, ru, uk, pt, it, es, fr, sv, no: nb,
};

interface MoonDateTimeOverlayProps {
  currentPhaseId: MoonPhase;
}

export function MoonDateTimeOverlay({ currentPhaseId }: MoonDateTimeOverlayProps) {
  const { language } = useLanguage();
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 60_000);
    return () => clearInterval(timer);
  }, []);

  const locale = localeMap[language];
  const dateStr = format(now, 'd MMMM yyyy', { locale });
  const timeStr = format(now, 'HH:mm', { locale });
  const phase = moonPhases.find(p => p.id === currentPhaseId);
  const phaseName = phase?.name[language] || phase?.name.en || '';
  const illumination = useMemo(() => getMoonIllumination(), []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="flex flex-col items-center gap-1 py-3"
    >
      <span className="text-lg font-semibold text-foreground">{phaseName} {phase?.emoji}</span>
      <span className="text-sm text-muted-foreground">{dateStr} · {timeStr}</span>
      <span className="text-xs text-muted-foreground/70">
        {language === 'pl' ? 'Iluminacja' : 'Illumination'}: {illumination}%
      </span>
    </motion.div>
  );
}
