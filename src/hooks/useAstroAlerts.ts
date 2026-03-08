import { useEffect, useRef } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from './useAuth';
import { useProfile } from './useProfile';
import { getUpcomingEvents } from '@/utils/astrologicalCalendar';
import { AstroEvent } from '@/data/astrologicalEvents';

const ALERT_STORAGE_KEY = 'astro_alerts_last_check';
const ALERT_WINDOW_DAYS = 2; // Alert for events within next 2 days

/**
 * Hook that checks for upcoming astrological events on app load
 * and creates notifications for the user (max once per day).
 */
export function useAstroAlerts() {
  const { user } = useAuth();
  const { profile } = useProfile();
  const hasCheckedRef = useRef(false);

  useEffect(() => {
    if (!user || !profile || hasCheckedRef.current) return;
    
    // Check if astro alerts are enabled
    const astroEnabled = profile.notification_preferences?.astro_alerts ?? true;
    const notificationsEnabled = profile.notifications_enabled ?? true;
    if (!astroEnabled || !notificationsEnabled) return;

    // Only check once per day
    const lastCheck = localStorage.getItem(ALERT_STORAGE_KEY);
    const today = new Date().toISOString().slice(0, 10);
    if (lastCheck === today) return;

    hasCheckedRef.current = true;
    localStorage.setItem(ALERT_STORAGE_KEY, today);

    checkAndNotify(user.id, profile.preferred_language || 'en');
  }, [user, profile]);
}

async function checkAndNotify(userId: string, language: string) {
  try {
    const upcoming = getUpcomingEvents(10);
    const now = new Date();
    const cutoff = new Date(now.getTime() + ALERT_WINDOW_DAYS * 24 * 60 * 60 * 1000);
    const cutoffStr = cutoff.toISOString().slice(0, 10);
    const todayStr = now.toISOString().slice(0, 10);

    // Filter events within alert window (today + next 2 days)
    const alertEvents = upcoming.filter(e => e.date >= todayStr && e.date <= cutoffStr);
    if (alertEvents.length === 0) return;

    // Check which events we already notified about
    const { data: existing } = await (supabase
      .from('user_notifications' as any)
      .select('metadata')
      .eq('user_id', userId)
      .eq('type', 'astro_alert')
      .gte('created_at', new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000).toISOString()) as any);

    const notifiedIds = new Set(
      (existing || []).map((n: any) => n.metadata?.event_id).filter(Boolean)
    );

    // Create notifications for new events
    const newEvents = alertEvents.filter(e => !notifiedIds.has(e.id));
    if (newEvents.length === 0) return;

    const notifications = newEvents.map(event => ({
      user_id: userId,
      type: 'astro_alert',
      title: buildTitle(event, language),
      description: buildDescription(event, language),
      metadata: { event_id: event.id, event_type: event.type, event_date: event.date },
    }));

    await (supabase.from('user_notifications' as any).insert(notifications) as any);
  } catch (err) {
    console.error('Astro alerts check failed:', err);
  }
}

function buildTitle(event: AstroEvent, lang: string): string {
  const name = event.name[lang] || event.name.en;
  const isToday = event.date === new Date().toISOString().slice(0, 10);
  
  const prefixes: Record<string, [string, string]> = {
    pl: ['Dziś:', 'Wkrótce:'],
    en: ['Today:', 'Coming up:'],
    de: ['Heute:', 'Demnächst:'],
    nl: ['Vandaag:', 'Binnenkort:'],
    ru: ['Сегодня:', 'Скоро:'],
    uk: ['Сьогодні:', 'Незабаром:'],
    pt: ['Hoje:', 'Em breve:'],
    it: ['Oggi:', 'In arrivo:'],
    es: ['Hoy:', 'Próximamente:'],
    fr: ["Aujourd'hui:", 'Bientôt:'],
    sv: ['Idag:', 'Snart:'],
    no: ['I dag:', 'Snart:'],
  };

  const [todayPrefix, soonPrefix] = prefixes[lang] || prefixes.en;
  return `${isToday ? todayPrefix : soonPrefix} ${name}`;
}

function buildDescription(event: AstroEvent, lang: string): string {
  const desc = event.description[lang] || event.description.en;
  const dateStr = new Date(event.date + 'T12:00:00').toLocaleDateString(
    lang === 'pl' ? 'pl-PL' : lang, { day: 'numeric', month: 'long' }
  );
  return `📅 ${dateStr} — ${desc}`;
}
