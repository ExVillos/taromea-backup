import { motion } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';
import { AstroEvent } from '@/data/astrologicalEvents';
import { getEventMarker } from '@/utils/astrologicalCalendar';
import { zodiacSigns } from '@/utils/zodiacUtils';
import { Badge } from '@/components/ui/badge';

interface AstroEventCardProps {
  event: AstroEvent;
  showDate?: boolean;
}

export function AstroEventCard({ event, showDate }: AstroEventCardProps) {
  const { language } = useLanguage();
  const marker = getEventMarker(event.type);
  
  const name = event.name[language] || event.name.en;
  const description = event.description[language] || event.description.en;
  const impact = event.impact[language] || event.impact.en;
  
  const dateStr = showDate
    ? new Date(event.date).toLocaleDateString(language === 'pl' ? 'pl-PL' : language, {
        day: 'numeric', month: 'short',
      })
    : null;

  const intensityLabel = event.intensity === 3 ? '🔥' : event.intensity === 2 ? '⚡' : '✨';

  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      className="bg-card/80 backdrop-blur-sm rounded-xl p-3 border border-border/30"
    >
      <div className="flex items-start gap-2.5">
        <span className="text-lg">{marker.symbol}</span>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <p className="text-sm font-medium text-foreground truncate">{name}</p>
            <span className="text-xs">{intensityLabel}</span>
          </div>
          {dateStr && (
            <p className="text-[0.625rem] text-muted-foreground/70 mb-1">{dateStr}</p>
          )}
          <p className="text-xs text-muted-foreground leading-relaxed mb-2">{description}</p>
          <p className="text-[0.625rem] text-muted-foreground/60 italic">{impact}</p>
          {event.affectedSigns.length > 0 && (
            <div className="flex flex-wrap gap-1 mt-2">
              {event.affectedSigns.slice(0, 4).map(sign => {
                const signInfo = zodiacSigns.find(s => s.id === sign);
                const signName = signInfo ? (signInfo.name[language] || signInfo.name.en) : sign;
                return (
                <Badge key={sign} variant="outline" className="text-[9px] px-1.5 py-0 h-4 border-border/30">
                  {signName}
                </Badge>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
