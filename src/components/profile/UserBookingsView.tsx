import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { PageHeader } from '@/components/PageHeader';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Calendar, 
  Clock, 
  User, 
  X, 
  AlertCircle,
  RefreshCw,
  Video,
  MessageCircle,
  Phone,
  Sparkles
} from 'lucide-react';
import { LoadingSpinner } from '@/components/ui/loading-spinner';
import { EmptyState } from '@/components/ui/empty-state';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/contexts/LanguageContext';
import { useMentorHub, MentorBooking } from '@/hooks/useMentorHub';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { Textarea } from '@/components/ui/textarea';

interface UserBookingsViewProps {
  onBack: () => void;
}

export function UserBookingsView({ onBack }: UserBookingsViewProps) {
  const { language, t } = useLanguage();
  const { bookings, loading, fetchUserBookings, cancelBooking } = useMentorHub();
  
  const [filter, setFilter] = useState<'upcoming' | 'history'>('upcoming');
  const [showCancelDialog, setShowCancelDialog] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState<MentorBooking | null>(null);
  const [cancelReason, setCancelReason] = useState('');
  const [isCancelling, setIsCancelling] = useState(false);

  useEffect(() => {
    fetchUserBookings();
  }, [fetchUserBookings]);

  const upcomingBookings = bookings.filter(b => {
    const isUpcoming = new Date(b.scheduled_at) > new Date();
    return isUpcoming && ['pending', 'confirmed'].includes(b.status || '');
  });

  const historyBookings = bookings.filter(b => {
    const isPast = new Date(b.scheduled_at) <= new Date();
    return isPast || ['completed', 'cancelled'].includes(b.status || '');
  });

  const getStatusBadge = (status: string | null) => {
    switch (status) {
      case 'pending':
        return <Badge variant="outline" className="text-amber-500 border-amber-500/30">{t('booking.pending')}</Badge>;
      case 'confirmed':
        return <Badge variant="outline" className="text-emerald-500 border-emerald-500/30">{t('booking.confirmed')}</Badge>;
      case 'completed':
        return <Badge variant="secondary">{t('booking.completed')}</Badge>;
      case 'cancelled':
        return <Badge variant="destructive">{t('booking.cancelled')}</Badge>;
      default:
        return null;
    }
  };

  const getServiceIcon = (serviceType?: string) => {
    switch (serviceType) {
      case 'video':
        return <Video className="w-4 h-4" />;
      case 'chat':
        return <MessageCircle className="w-4 h-4" />;
      case 'voice':
        return <Phone className="w-4 h-4" />;
      case 'tarot_reading':
        return <Sparkles className="w-4 h-4" />;
      default:
        return <Calendar className="w-4 h-4" />;
    }
  };

  const handleCancelBooking = async () => {
    if (!selectedBooking) return;
    
    setIsCancelling(true);
    await cancelBooking(selectedBooking.id, cancelReason || undefined);
    setIsCancelling(false);
    setShowCancelDialog(false);
    setSelectedBooking(null);
    setCancelReason('');
    await fetchUserBookings();
  };

  const renderBookingCard = (booking: MentorBooking, showCancelButton: boolean = false) => (
    <motion.div
      key={booking.id}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-4 rounded-xl bg-card/50 border border-gold/10 space-y-3"
    >
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center text-gold">
            {getServiceIcon(booking.service?.service_type)}
          </div>
          <div>
            <h4 className="font-display text-foreground">
              {booking.service?.name || 'Sesja'}
            </h4>
            <p className="text-sm text-muted-foreground flex items-center gap-1">
              <User className="w-3 h-3" />
              {t('booking.with')} {booking.mentor?.display_name || 'Mentor'}
            </p>
          </div>
        </div>
        {getStatusBadge(booking.status)}
      </div>

      <div className="flex items-center gap-4 text-sm text-muted-foreground">
        <span className="flex items-center gap-1">
          <Calendar className="w-4 h-4" />
          {new Date(booking.scheduled_at).toLocaleDateString(language, {
            weekday: 'short',
            day: 'numeric',
            month: 'short',
          })}
        </span>
        <span className="flex items-center gap-1">
          <Clock className="w-4 h-4" />
          {new Date(booking.scheduled_at).toLocaleTimeString(language, {
            hour: '2-digit',
            minute: '2-digit',
          })}
        </span>
        <span>
          {booking.duration_minutes} {t('booking.min')}
        </span>
      </div>

      {booking.price_pln && (
        <div className="text-sm font-medium text-gold">
          {booking.price_pln} PLN
        </div>
      )}

      {booking.notes && (
        <p className="text-sm text-muted-foreground border-t border-gold/10 pt-2">
          {booking.notes}
        </p>
      )}

      {booking.cancellation_reason && (
        <p className="text-sm text-red-400 border-t border-gold/10 pt-2">
          <AlertCircle className="w-4 h-4 inline mr-1" />
          {booking.cancellation_reason}
        </p>
      )}

      {showCancelButton && ['pending', 'confirmed'].includes(booking.status || '') && (
        <Button
          variant="outline"
          size="sm"
          className="w-full border-red-500/30 text-red-400 hover:bg-red-500/10"
          onClick={() => {
            setSelectedBooking(booking);
            setShowCancelDialog(true);
          }}
        >
          <X className="w-4 h-4 mr-2" />
          {t('booking.cancelBooking')}
        </Button>
      )}
    </motion.div>
  );

  return (
    <div className="min-h-screen pb-24">
      <PageHeader title={t('booking.title')} onBack={onBack} />
      
      <div className="px-4 space-y-4">
        {/* Refresh button */}
        <Button
          onClick={() => fetchUserBookings()}
          variant="outline"
          size="sm"
          className="w-full border-gold/20"
          disabled={loading}
        >
          <RefreshCw className={cn("w-4 h-4 mr-2", loading && "animate-spin")} />
          {t('booking.refresh')}
        </Button>

        {/* Tabs */}
        <Tabs value={filter} onValueChange={(v) => setFilter(v as 'upcoming' | 'history')}>
          <TabsList className="w-full grid grid-cols-2">
            <TabsTrigger value="upcoming" className="relative">
              {t('booking.upcoming')}
              {upcomingBookings.length > 0 && (
                <span className="ml-2 px-1.5 py-0.5 text-xs bg-gold/20 text-gold rounded-full">
                  {upcomingBookings.length}
                </span>
              )}
            </TabsTrigger>
            <TabsTrigger value="history">{t('booking.history')}</TabsTrigger>
          </TabsList>

          <TabsContent value="upcoming" className="mt-4">
            {loading ? (
              <LoadingSpinner centered size="md" />
            ) : upcomingBookings.length === 0 ? (
              <EmptyState
                icon={Calendar}
                message={t('booking.noUpcoming')}
                description={t('booking.noBookingsDesc')}
              />
            ) : (
              <ScrollArea className="h-[calc(100vh-320px)]">
                <div className="space-y-3">
                  {upcomingBookings.map((booking) => renderBookingCard(booking, true))}
                </div>
              </ScrollArea>
            )}
          </TabsContent>

          <TabsContent value="history" className="mt-4">
            {loading ? (
              <LoadingSpinner centered size="md" />
            ) : historyBookings.length === 0 ? (
              <EmptyState
                icon={Clock}
                message={t('booking.noHistory')}
              />
            ) : (
              <ScrollArea className="h-[calc(100vh-320px)]">
                <div className="space-y-3">
                  {historyBookings.map((booking) => renderBookingCard(booking, false))}
                </div>
              </ScrollArea>
            )}
          </TabsContent>
        </Tabs>
      </div>

      {/* Cancel confirmation dialog */}
      <AlertDialog open={showCancelDialog} onOpenChange={setShowCancelDialog}>
        <AlertDialogContent className="bg-card border-gold/20">
          <AlertDialogHeader>
            <AlertDialogTitle>{t('booking.cancelBooking')}</AlertDialogTitle>
            <AlertDialogDescription>
              {t('booking.cancelConfirm')}
            </AlertDialogDescription>
          </AlertDialogHeader>
          
          <div className="space-y-2">
            <label className="text-sm text-muted-foreground">{t('booking.cancelReason')}</label>
            <Textarea
              value={cancelReason}
              onChange={(e) => setCancelReason(e.target.value)}
              placeholder="..."
              className="bg-transparent border-gold/20"
            />
          </div>

          <AlertDialogFooter>
            <AlertDialogCancel className="border-gold/20">{t('booking.cancel')}</AlertDialogCancel>
            <AlertDialogAction 
              onClick={handleCancelBooking} 
              className="bg-red-500 hover:bg-red-600"
              disabled={isCancelling}
            >
              {isCancelling ? (
                <LoadingSpinner size="xs" className="mr-2" />
              ) : null}
              {t('booking.confirm')}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
