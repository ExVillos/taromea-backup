import { getMoonPhaseForDate, getMoonIllumination } from '@/utils/moonPhaseUtils';
import { getActiveRetrogrades, getEventsForDateRange } from '@/utils/astrologicalCalendar';

export interface AstroContextSnapshot {
  moonPhase: {
    name: string;
    illumination: number;
    emoji: string;
  };
  retrogrades: string[]; // planet names
  nearbyEvents: {
    id: string;
    name: string;
    type: string;
    date: string;
  }[];
  capturedAt: string; // ISO date
}

/**
 * Captures current astrological context snapshot for journal entries
 */
export function captureAstroContext(date: Date = new Date()): AstroContextSnapshot {
  // Moon phase
  const moon = getMoonPhaseForDate(date);
  const illumination = getMoonIllumination();
  
  // Active retrogrades
  const activeRetros = getActiveRetrogrades(date);
  const retrogradePlanets = activeRetros.map(r => r.planet).filter(Boolean) as string[];
  
  // Events nearby (±2 days)
  const start = new Date(date);
  start.setDate(start.getDate() - 1);
  const end = new Date(date);
  end.setDate(end.getDate() + 2);
  
  const nearbyEvents = getEventsForDateRange(start, end).slice(0, 5).map(e => ({
    id: e.id,
    name: e.name.en || Object.values(e.name)[0] || '',
    type: e.type,
    date: e.date,
  }));

  return {
    moonPhase: {
      name: moon.name.en,
      illumination,
      emoji: moon.emoji,
    },
    retrogrades: retrogradePlanets,
    nearbyEvents,
    capturedAt: date.toISOString(),
  };
}
