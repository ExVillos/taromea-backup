import { useLanguage } from '@/contexts/LanguageContext';
import { AstroContextSnapshot } from '@/utils/astroContext';
import { getEventMarker } from '@/utils/astrologicalCalendar';
import { AstroEventType } from '@/data/astrologicalEvents';

interface AstroContextDetailProps {
  context: AstroContextSnapshot;
}

const PLANET_EMOJI: Record<string, string> = {
  mercury: '☿',
  venus: '♀',
  mars: '♂',
  jupiter: '♃',
  saturn: '♄',
};

/**
 * Detailed astrological context panel shown in journal entry detail view
 */
export function AstroContextDetail({ context }: AstroContextDetailProps) {
  const { t } = useLanguage();

  if (!context) return null;

  return (
    <div className="rounded-xl bg-card/50 border border-border/30 p-3 space-y-2.5">
      <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
        {t('journal.astro.context')}
      </p>

      {/* Moon Phase */}
      <div className="flex items-center gap-2">
        <span className="text-base">{context.moonPhase.emoji}</span>
        <div>
          <p className="text-xs text-foreground">{t('journal.astro.moonPhase')}</p>
          <p className="text-[0.625rem] text-muted-foreground">
            {context.moonPhase.name} • {Math.round(context.moonPhase.illumination * 100)}%
          </p>
        </div>
      </div>

      {/* Retrogrades */}
      {context.retrogrades.length > 0 && (
        <div>
          <p className="text-xs text-foreground mb-1">{t('journal.astro.retrogrades')}</p>
          <div className="flex flex-wrap gap-1">
            {context.retrogrades.map(planet => (
              <span
                key={planet}
                className="text-[0.625rem] px-2 py-0.5 rounded-full bg-red-500/10 text-red-400 border border-red-500/20"
              >
                {PLANET_EMOJI[planet] || ''} {planet} ℞
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Nearby Events */}
      {context.nearbyEvents.length > 0 && (
        <div>
          <p className="text-xs text-foreground mb-1">{t('journal.astro.events')}</p>
          <div className="space-y-1">
            {context.nearbyEvents.map(event => {
              const marker = getEventMarker(event.type as AstroEventType);
              return (
                <div key={event.id} className="flex items-center gap-1.5 text-[0.625rem] text-muted-foreground">
                  <span className={marker.color}>{marker.symbol}</span>
                  <span>{event.name}</span>
                  <span className="text-muted-foreground/50">({event.date})</span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
