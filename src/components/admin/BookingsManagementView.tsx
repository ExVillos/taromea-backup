import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { PageHeader } from '@/components/PageHeader';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { 
  Calendar, 
  Clock, 
  User,
  Check,
  X,
  RefreshCw,
  Search,
  Filter,
  DollarSign,
  MessageSquare,
  ChevronRight,
  AlertCircle
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { format } from 'date-fns';
import { pl } from 'date-fns/locale';
import { useLanguage } from '@/contexts/LanguageContext';

interface Booking {
  id: string;
  user_id: string;
  mentor_id: string;
  service_id: string | null;
  scheduled_at: string;
  duration_minutes: number;
  status: string | null;
  notes: string | null;
  price_pln: number | null;
  cancellation_reason: string | null;
  created_at: string | null;
  // Joined data
  mentor?: {
    display_name: string;
    avatar_url: string | null;
  };
  service?: {
    name: string;
    service_type: string;
  };
  user_profile?: {
    display_name: string | null;
  };
}

interface BookingsManagementViewProps {
  onBack: () => void;
}

export function BookingsManagementView({ onBack }: BookingsManagementViewProps) {
  const { toast } = useToast();
  const { t } = useLanguage();
  const [bookings, setBookings] = useState<Booking[]>([]);

  const statusConfig: Record<string, { label: string; color: string; bgColor: string }> = {
    pending: { label: t('admin.bookings.pending'), color: 'text-yellow-400', bgColor: 'bg-yellow-500/20' },
    confirmed: { label: t('admin.bookings.confirmed'), color: 'text-blue-400', bgColor: 'bg-blue-500/20' },
    completed: { label: t('admin.bookings.completed'), color: 'text-green-400', bgColor: 'bg-green-500/20' },
    cancelled: { label: t('admin.bookings.cancelled'), color: 'text-red-400', bgColor: 'bg-red-500/20' }
  };
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const [showDetailDialog, setShowDetailDialog] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);

  useEffect(() => {
    fetchBookings();
  }, [statusFilter]);

  const fetchBookings = async () => {
    setIsLoading(true);
    try {
      let query = supabase
        .from('mentor_bookings')
        .select(`
          *,
          mentor:mentor_profiles!mentor_bookings_mentor_id_fkey(avatar_url, user_id),
          service:mentor_services!mentor_bookings_service_id_fkey(name, service_type)
        `)
        .order('scheduled_at', { ascending: false });

      if (statusFilter !== 'all') {
        query = query.eq('status', statusFilter);
      }

      const { data, error } = await query;

      if (error) throw error;

      // Fetch user profiles and mentor profiles separately
      const userIds = [...new Set((data || []).map(b => b.user_id))];
      const mentorUserIds = [...new Set((data || []).map(b => (b.mentor as any)?.user_id).filter(Boolean))];
      const allUserIds = [...new Set([...userIds, ...mentorUserIds])];
      
      const { data: profiles } = await supabase
        .from('profiles')
        .select('user_id, display_name')
        .in('user_id', allUserIds);

      const profileMap = new Map(profiles?.map(p => [p.user_id, p]) || []);

      const bookingsWithProfiles = (data || []).map(booking => {
        const mentorUserId = (booking.mentor as any)?.user_id;
        const mentorProfile = mentorUserId ? profileMap.get(mentorUserId) : null;
        
        return {
          ...booking,
          mentor: {
            display_name: mentorProfile?.display_name || 'Mentor',
            avatar_url: (booking.mentor as any)?.avatar_url || null,
          },
          user_profile: profileMap.get(booking.user_id) || null
        };
      });

      setBookings(bookingsWithProfiles as Booking[]);
    } catch (error) {
      console.error('Error fetching bookings:', error);
      toast({
        title: t('admin.common.error'),
        description: t('admin.bookings.fetchError'),
        variant: 'destructive'
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleUpdateStatus = async (bookingId: string, newStatus: string) => {
    setIsUpdating(true);
    try {
      const { error } = await supabase
        .from('mentor_bookings')
        .update({ status: newStatus })
        .eq('id', bookingId);

      if (error) throw error;

      setBookings(prev => prev.map(b => 
        b.id === bookingId ? { ...b, status: newStatus } : b
      ));

      if (selectedBooking?.id === bookingId) {
        setSelectedBooking(prev => prev ? { ...prev, status: newStatus } : null);
      }

      toast({
        title: t('admin.bookings.statusUpdated'),
        description: `${t('admin.bookings.statusUpdateDesc')}: ${statusConfig[newStatus]?.label || newStatus}`
      });
    } catch (error) {
      console.error('Error updating booking status:', error);
      toast({
        title: t('admin.common.error'),
        description: t('admin.bookings.updateError'),
        variant: 'destructive'
      });
    } finally {
      setIsUpdating(false);
    }
  };

  const filteredBookings = bookings.filter(booking => {
    const mentorName = booking.mentor?.display_name?.toLowerCase() || '';
    const userName = booking.user_profile?.display_name?.toLowerCase() || '';
    const serviceName = booking.service?.name?.toLowerCase() || '';
    const query = searchQuery.toLowerCase();
    
    return mentorName.includes(query) || userName.includes(query) || serviceName.includes(query);
  });

  const stats = {
    total: bookings.length,
    pending: bookings.filter(b => b.status === 'pending').length,
    confirmed: bookings.filter(b => b.status === 'confirmed').length,
    completed: bookings.filter(b => b.status === 'completed').length,
    cancelled: bookings.filter(b => b.status === 'cancelled').length
  };

  return (
    <div className="min-h-screen pb-24">
      <PageHeader title={t('admin.bookings.title')} onBack={onBack} />

      <div className="px-4 space-y-4">
        {/* Stats */}
        <div className="grid grid-cols-4 gap-2">
          <div className="p-2 rounded-xl bg-card/50 border border-gold/10 text-center">
            <p className="text-lg font-display text-gold">{stats.total}</p>
            <p className="text-[9px] text-muted-foreground">{t('admin.bookings.total')}</p>
          </div>
          <div className="p-2 rounded-xl bg-card/50 border border-gold/10 text-center">
            <p className="text-lg font-display text-yellow-400">{stats.pending}</p>
            <p className="text-[9px] text-muted-foreground">{t('admin.bookings.pending')}</p>
          </div>
          <div className="p-2 rounded-xl bg-card/50 border border-gold/10 text-center">
            <p className="text-lg font-display text-blue-400">{stats.confirmed}</p>
            <p className="text-[9px] text-muted-foreground">{t('admin.bookings.confirmed')}</p>
          </div>
          <div className="p-2 rounded-xl bg-card/50 border border-gold/10 text-center">
            <p className="text-lg font-display text-green-400">{stats.completed}</p>
            <p className="text-[9px] text-muted-foreground">{t('admin.bookings.completed')}</p>
          </div>
        </div>

        {/* Filters */}
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t('admin.bookings.searchPlaceholder')}
              className="pl-10 bg-card/50 border-gold/20"
            />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-[140px] bg-card/50 border-gold/20">
              <Filter className="w-4 h-4 mr-2" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t('admin.bookings.filterAll')}</SelectItem>
              <SelectItem value="pending">{t('admin.bookings.filterPending')}</SelectItem>
              <SelectItem value="confirmed">{t('admin.bookings.filterConfirmed')}</SelectItem>
              <SelectItem value="completed">{t('admin.bookings.filterCompleted')}</SelectItem>
              <SelectItem value="cancelled">{t('admin.bookings.filterCancelled')}</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Refresh */}
        <Button variant="outline" className="w-full border-gold/20" onClick={fetchBookings} disabled={isLoading}>
          <RefreshCw className={cn("w-4 h-4 mr-2", isLoading && "animate-spin")} />
          {t('admin.bookings.refreshList')}
        </Button>

        {/* Bookings List */}
        <ScrollArea className="h-[calc(100vh-400px)]">
          <div className="space-y-2">
            {isLoading ? (
              <div className="flex items-center justify-center py-12">
                <div className="w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin" />
              </div>
            ) : filteredBookings.length > 0 ? (
              filteredBookings.map(booking => {
                const statusInfo = statusConfig[booking.status || 'pending'];
                const scheduledDate = new Date(booking.scheduled_at);
                const isPast = scheduledDate < new Date();
                
                return (
                  <motion.div
                    key={booking.id}
                    whileHover={{ x: 2 }}
                    onClick={() => {
                      setSelectedBooking(booking);
                      setShowDetailDialog(true);
                    }}
                    className={cn(
                      "p-4 rounded-xl cursor-pointer transition-all",
                      "bg-card/50 border border-gold/10 hover:border-gold/30",
                      isPast && booking.status !== 'completed' && booking.status !== 'cancelled' && "border-yellow-500/30"
                    )}
                  >
                    <div className="flex items-start gap-3">
                      <Avatar className="w-10 h-10">
                        <AvatarImage src={booking.mentor?.avatar_url || ''} />
                        <AvatarFallback className="bg-gold/20 text-gold text-sm">
                          {booking.mentor?.display_name?.charAt(0) || 'M'}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <h4 className="font-display text-sm text-foreground truncate">
                            {booking.service?.name || 'Sesja'}
                          </h4>
                          <Badge className={cn("text-[0.625rem]", statusInfo.bgColor, statusInfo.color)}>
                            {statusInfo.label}
                          </Badge>
                        </div>
                        <p className="text-xs text-muted-foreground">
                          {t('admin.bookings.mentor')}: {booking.mentor?.display_name || t('admin.bookings.unknown')}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {t('admin.bookings.client')}: {booking.user_profile?.display_name || t('admin.bookings.unknown')}
                        </p>
                        <div className="flex items-center gap-4 mt-2 text-[0.625rem] text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {format(scheduledDate, 'd MMM yyyy', { locale: pl })}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {format(scheduledDate, 'HH:mm')}
                          </span>
                          {booking.price_pln && (
                            <span className="flex items-center gap-1">
                              <DollarSign className="w-3 h-3" />
                              {booking.price_pln} PLN
                            </span>
                          )}
                        </div>
                      </div>
                      <ChevronRight className="w-5 h-5 text-muted-foreground" />
                    </div>
                  </motion.div>
                );
              })
            ) : (
              <div className="text-center py-12 text-muted-foreground">
                <Calendar className="w-8 h-8 mx-auto mb-2 opacity-50" />
                <p className="text-sm">
                  {searchQuery ? t('admin.bookings.noSearchResults') : t('admin.bookings.noBookings')}
                </p>
              </div>
            )}
          </div>
        </ScrollArea>
      </div>

      {/* Detail Dialog */}
      <Dialog open={showDetailDialog} onOpenChange={setShowDetailDialog}>
        <DialogContent className="bg-card border-gold/20 max-w-md">
          <DialogHeader>
            <DialogTitle>{t('admin.bookings.details')}</DialogTitle>
          </DialogHeader>
          {selectedBooking && (
            <div className="space-y-4">
              {/* Service Info */}
              <div className="p-4 rounded-xl bg-background/50 space-y-2">
                <h4 className="font-display text-foreground">{selectedBooking.service?.name || t('admin.bookings.session')}</h4>
                <Badge className={cn(
                  "text-xs",
                  statusConfig[selectedBooking.status || 'pending'].bgColor,
                  statusConfig[selectedBooking.status || 'pending'].color
                )}>
                  {statusConfig[selectedBooking.status || 'pending'].label}
                </Badge>
              </div>

              {/* Details */}
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">{t('admin.bookings.mentor')}</span>
                  <span className="text-foreground">{selectedBooking.mentor?.display_name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">{t('admin.bookings.client')}</span>
                  <span className="text-foreground">{selectedBooking.user_profile?.display_name || t('admin.bookings.unknown')}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">{t('admin.bookings.date')}</span>
                  <span className="text-foreground">
                    {format(new Date(selectedBooking.scheduled_at), 'd MMMM yyyy, HH:mm', { locale: pl })}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">{t('admin.bookings.duration')}</span>
                  <span className="text-foreground">{selectedBooking.duration_minutes} {t('admin.bookings.minutes')}</span>
                </div>
                {selectedBooking.price_pln && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">{t('admin.bookings.price')}</span>
                    <span className="text-gold font-display">{selectedBooking.price_pln} PLN</span>
                  </div>
                )}
                {selectedBooking.notes && (
                  <div className="pt-2 border-t border-gold/10">
                    <span className="text-muted-foreground block mb-1">{t('admin.bookings.notes')}:</span>
                    <p className="text-foreground text-xs">{selectedBooking.notes}</p>
                  </div>
                )}
                {selectedBooking.cancellation_reason && (
                  <div className="pt-2 border-t border-gold/10">
                    <span className="text-red-400 block mb-1">{t('admin.bookings.cancellationReason')}:</span>
                    <p className="text-foreground text-xs">{selectedBooking.cancellation_reason}</p>
                  </div>
                )}
              </div>

              {/* Actions */}
              {selectedBooking.status !== 'completed' && selectedBooking.status !== 'cancelled' && (
                <div className="grid grid-cols-2 gap-2 pt-4 border-t border-gold/10">
                  {selectedBooking.status === 'pending' && (
                    <Button
                      variant="outline"
                      className="border-blue-500/30 hover:bg-blue-500/10 text-blue-400"
                      onClick={() => handleUpdateStatus(selectedBooking.id, 'confirmed')}
                      disabled={isUpdating}
                    >
                      <Check className="w-4 h-4 mr-2" />
                      {t('admin.bookings.confirm')}
                    </Button>
                  )}
                  <Button
                    variant="outline"
                    className="border-green-500/30 hover:bg-green-500/10 text-green-400"
                    onClick={() => handleUpdateStatus(selectedBooking.id, 'completed')}
                    disabled={isUpdating}
                  >
                    <Check className="w-4 h-4 mr-2" />
                    {t('admin.bookings.complete')}
                  </Button>
                  <Button
                    variant="outline"
                    className="border-red-500/30 hover:bg-red-500/10 text-red-400"
                    onClick={() => handleUpdateStatus(selectedBooking.id, 'cancelled')}
                    disabled={isUpdating}
                  >
                    <X className="w-4 h-4 mr-2" />
                    {t('admin.bookings.cancel')}
                  </Button>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
