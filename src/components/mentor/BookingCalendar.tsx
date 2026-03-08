import { useState, useMemo, useCallback, useEffect } from 'react';
import { ArrowLeft, Calendar as CalendarIcon, Clock, Check } from 'lucide-react';
import { format, startOfDay, Locale } from 'date-fns';
import { pl, enUS, de, nl, ru, uk, pt, it, es, fr, sv, nb } from 'date-fns/locale';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Calendar } from '@/components/ui/calendar';
import { useLanguage, Language } from '@/contexts/LanguageContext';
import { MentorProfile, MentorService, useMentorHub } from '@/hooks/useMentorHub';
import { getLocalizedServiceName } from '@/utils/mentorServiceTranslation';

const dateLocales: Record<Language, Locale> = {
  pl, en: enUS, de, nl, ru, uk, pt, it, es, fr, sv, no: nb
};

interface BookingCalendarProps {
  mentor: MentorProfile;
  service: MentorService;
  onBack: () => void;
}

export function BookingCalendar({ mentor, service, onBack }: BookingCalendarProps) {
  const { language, t } = useLanguage();
  const { getAvailableSlots, createBooking, availability, fetchMentorAvailability } = useMentorHub();
  
  // Fetch mentor availability on mount
  useEffect(() => {
    fetchMentorAvailability(mentor.id);
  }, [mentor.id, fetchMentorAvailability]);
  
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bookingComplete, setBookingComplete] = useState(false);

  const dateLocale = dateLocales[language] || dateLocales.pl;

  // Get available days of week from mentor's availability
  const availableDaysOfWeek = useMemo(() => {
    const days = new Set<number>();
    availability
      .filter(a => a.is_recurring)
      .forEach(a => {
        if (a.day_of_week !== null) {
          days.add(a.day_of_week);
        }
      });
    return days;
  }, [availability]);

  // Check if a date is available based on mentor's availability
  const isDateAvailable = useCallback((date: Date): boolean => {
    const dayOfWeek = date.getDay();
    const dateStr = date.toISOString().split('T')[0];
    
    // Check recurring availability (day of week)
    if (availableDaysOfWeek.has(dayOfWeek)) return true;
    
    // Check specific date availability
    return availability.some(a => 
      !a.is_recurring && 
      a.specific_date === dateStr
    );
  }, [availability, availableDaysOfWeek]);

  // Get available slots for selected date
  const availableSlots = selectedDate ? getAvailableSlots(selectedDate, mentor.id) : [];
  const displaySlots = availableSlots;

  const handleConfirm = async () => {
    if (!selectedDate || !selectedTime) return;

    setIsSubmitting(true);
    try {
      const scheduledAt = new Date(selectedDate);
      const [hours, minutes] = selectedTime.split(':');
      scheduledAt.setHours(parseInt(hours), parseInt(minutes), 0, 0);

      await createBooking({
        mentor_id: mentor.id,
        service_id: service.id,
        scheduled_at: scheduledAt.toISOString(),
        duration_minutes: service.duration_minutes,
        notes: notes || undefined,
        price_pln: service.price_pln,
      });

      setBookingComplete(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Success state
  if (bookingComplete) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={onBack}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-xl font-bold">{t('bookingCalendar.success')}</h1>
        </div>

        <Card className="border-primary/50 bg-primary/5">
          <CardContent className="py-8 text-center space-y-4">
            <div className="mx-auto w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
              <Check className="h-8 w-8 text-primary" />
            </div>
            <h2 className="text-xl font-semibold">{t('bookingCalendar.success')}</h2>
            <p className="text-muted-foreground">{t('bookingCalendar.successMessage')}</p>
            <Button onClick={onBack} className="mt-4">
              {t('bookingCalendar.backToMentor')}
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" onClick={onBack}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div>
          <h1 className="text-xl font-bold">{t('bookingCalendar.title')}</h1>
          <p className="text-sm text-muted-foreground">{getLocalizedServiceName(service.name, service.service_type, t)} · {mentor.display_name}</p>
        </div>
      </div>

      {/* Date selection */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base flex items-center gap-2">
            <CalendarIcon className="h-4 w-4" />
            {t('bookingCalendar.selectDate')}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Calendar
            mode="single"
            selected={selectedDate}
            onSelect={(date) => {
              setSelectedDate(date);
              setSelectedTime(null);
            }}
            locale={dateLocale}
            disabled={(date) => {
              if (date < startOfDay(new Date())) return true;
              if (!isDateAvailable(date)) return true;
              return false;
            }}
            className="w-full"
            classNames={{
              months: "flex flex-col w-full",
              month: "space-y-4 w-full",
              table: "w-full border-collapse",
              head_row: "flex w-full",
              head_cell: "text-muted-foreground flex-1 font-normal text-sm",
              row: "flex w-full mt-2",
              cell: "flex-1 text-center text-sm p-0 relative h-12",
              day: "h-12 w-full p-0 font-normal aria-selected:opacity-100 hover:bg-accent rounded-md",
            }}
          />
        </CardContent>
      </Card>

      {/* Time selection */}
      {selectedDate && (
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base flex items-center gap-2">
              <Clock className="h-4 w-4" />
              {t('bookingCalendar.selectTime')}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {displaySlots.length === 0 ? (
              <p className="text-center text-muted-foreground py-4">{t('bookingCalendar.noSlots')}</p>
            ) : (
              <div className="grid grid-cols-4 gap-2">
                {displaySlots.map(slot => (
                  <Button
                    key={slot}
                    variant={selectedTime === slot ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setSelectedTime(slot)}
                    className="text-sm"
                  >
                    {slot}
                  </Button>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Notes */}
      {selectedDate && selectedTime && (
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base">{t('bookingCalendar.notes')}</CardTitle>
          </CardHeader>
          <CardContent>
            <Textarea
              placeholder={t('bookingCalendar.notesPlaceholder')}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={3}
            />
          </CardContent>
        </Card>
      )}

      {/* Summary */}
      {selectedDate && selectedTime && (
        <Card className="border-primary/50 bg-primary/5">
          <CardHeader className="pb-2">
            <CardTitle className="text-base">{t('bookingCalendar.summary')}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="flex justify-between">
              <span className="text-muted-foreground">{t('bookingCalendar.date')}</span>
              <span className="font-medium">
                {format(selectedDate, 'd MMMM yyyy', { locale: dateLocale })}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">{t('bookingCalendar.time')}</span>
              <span className="font-medium">{selectedTime}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">{t('bookingCalendar.duration')}</span>
              <span className="font-medium">{service.duration_minutes} {t('bookingCalendar.minutes')}</span>
            </div>
            <div className="flex justify-between pt-2 border-t">
              <span className="text-muted-foreground">{t('bookingCalendar.price')}</span>
              <span className="font-bold text-lg">{service.price_pln} zł</span>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Confirm button */}
      {selectedDate && selectedTime && (
        <Button 
          className="w-full" 
          size="lg"
          onClick={handleConfirm}
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <span className="flex items-center gap-2">
              <span className="animate-spin">⏳</span>
              {t('bookingCalendar.submitting')}
            </span>
          ) : (
            t('bookingCalendar.confirm')
          )}
        </Button>
      )}
    </div>
  );
}
