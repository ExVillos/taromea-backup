import { astrologicalEvents, AstroEvent, AstroEventType } from '@/data/astrologicalEvents';

/**
 * Event type categories for filtering
 */
export const EVENT_CATEGORIES = {
  moons: ['new_moon', 'full_moon'] as AstroEventType[],
  retrogrades: ['retrograde_start', 'retrograde_end'] as AstroEventType[],
  eclipses: ['eclipse'] as AstroEventType[],
  aspects: ['conjunction', 'opposition', 'square', 'trine', 'sextile'] as AstroEventType[],
  other: ['transit', 'ingress', 'station', 'season'] as AstroEventType[],
};

/**
 * Get all astrological events for a given month
 */
export function getEventsForMonth(year: number, month: number): AstroEvent[] {
  return astrologicalEvents.filter(event => {
    const d = new Date(event.date);
    return d.getFullYear() === year && d.getMonth() === month;
  });
}

/**
 * Get events for a specific date
 */
export function getEventsForDate(date: Date): AstroEvent[] {
  const dateStr = formatDateStr(date);
  return astrologicalEvents.filter(e => e.date === dateStr);
}

/**
 * Get upcoming events from today, limited to count
 */
export function getUpcomingEvents(count: number = 5): AstroEvent[] {
  const today = formatDateStr(new Date());
  return astrologicalEvents
    .filter(e => e.date >= today)
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(0, count);
}

/**
 * Get events for a date range
 */
export function getEventsForDateRange(start: Date, end: Date): AstroEvent[] {
  const startStr = formatDateStr(start);
  const endStr = formatDateStr(end);
  return astrologicalEvents.filter(e => e.date >= startStr && e.date <= endStr);
}

/**
 * Get events by type
 */
export function getEventsByType(types: AstroEventType[]): AstroEvent[] {
  return astrologicalEvents.filter(e => types.includes(e.type));
}

/**
 * Check if a planet is retrograde on a given date
 */
export function isRetrograde(planet: string, date: Date): boolean {
  const dateStr = formatDateStr(date);
  
  const retros = astrologicalEvents.filter(
    e => e.planet === planet && (e.type === 'retrograde_start' || e.type === 'retrograde_end')
  ).sort((a, b) => a.date.localeCompare(b.date));

  for (let i = 0; i < retros.length - 1; i += 2) {
    const start = retros[i];
    const end = retros[i + 1];
    if (start?.type === 'retrograde_start' && end?.type === 'retrograde_end') {
      if (dateStr >= start.date && dateStr <= end.date) {
        return true;
      }
    }
  }
  return false;
}

/**
 * Get currently active retrogrades
 */
export function getActiveRetrogrades(date: Date = new Date()): AstroEvent[] {
  const planets = ['mercury', 'venus', 'mars', 'jupiter', 'saturn'];
  return planets
    .filter(p => isRetrograde(p, date))
    .map(p => {
      const dateStr = formatDateStr(date);
      const retros = astrologicalEvents.filter(
        e => e.planet === p && e.type === 'retrograde_start' && e.date <= dateStr
      ).sort((a, b) => b.date.localeCompare(a.date));
      return retros[0];
    })
    .filter(Boolean) as AstroEvent[];
}

/**
 * Get event type marker info for calendar display
 */
export function getEventMarker(type: AstroEventType): { color: string; symbol: string } {
  switch (type) {
    case 'new_moon': return { color: 'text-muted-foreground', symbol: '🌑' };
    case 'full_moon': return { color: 'text-yellow-300', symbol: '🌕' };
    case 'retrograde_start': return { color: 'text-red-400', symbol: '℞' };
    case 'retrograde_end': return { color: 'text-green-400', symbol: '℞' };
    case 'eclipse': return { color: 'text-purple-400', symbol: '◐' };
    case 'transit': return { color: 'text-amber-400', symbol: '⚡' };
    case 'conjunction': return { color: 'text-amber-300', symbol: '☌' };
    case 'opposition': return { color: 'text-red-300', symbol: '☍' };
    case 'square': return { color: 'text-orange-400', symbol: '□' };
    case 'trine': return { color: 'text-emerald-400', symbol: '△' };
    case 'sextile': return { color: 'text-blue-400', symbol: '⚹' };
    case 'ingress': return { color: 'text-cyan-400', symbol: '→' };
    case 'station': return { color: 'text-amber-400', symbol: '⊙' };
    case 'season': return { color: 'text-yellow-400', symbol: '☀' };
    default: return { color: 'text-muted-foreground', symbol: '•' };
  }
}

function formatDateStr(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}
