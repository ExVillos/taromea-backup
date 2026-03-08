import { useState, useEffect, useCallback } from 'react';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import { useToast } from '@/hooks/use-toast';

export interface MentorProfile {
  id: string;
  user_id: string;
  display_name: string; // Comes from profiles table via JOIN
  bio: string | null;
  short_description: string | null;
  avatar_url: string | null;
  specializations: string[];
  languages: string[];
  is_active: boolean;
  is_verified: boolean;
  rating_avg: number;
  rating_count: number;
  sessions_count: number;
  created_at: string;
  updated_at: string;
}

export interface MentorService {
  id: string;
  mentor_id: string;
  service_type: 'chat' | 'tarot_reading';
  name: string;
  description: string | null;
  duration_minutes: number;
  price_pln: number;
  is_active: boolean;
  display_order: number;
  created_at: string;
}

export interface MentorAvailability {
  id: string;
  mentor_id: string;
  day_of_week: number | null;
  start_time: string;
  end_time: string;
  is_recurring: boolean;
  specific_date: string | null;
  is_available: boolean;
  created_at: string;
}

export interface MentorBooking {
  id: string;
  user_id: string;
  mentor_id: string;
  service_id: string | null;
  scheduled_at: string;
  duration_minutes: number;
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed' | 'no_show';
  notes: string | null;
  cancellation_reason: string | null;
  price_pln: number | null;
  created_at: string;
  updated_at: string;
  // Joined data
  mentor?: MentorProfile;
  service?: MentorService;
}

export interface MentorFilters {
  specializations?: string[];
  language?: string;
  availableNow?: boolean;
  minRating?: number;
  maxPrice?: number;
  searchQuery?: string;
}

export interface CreateBookingData {
  mentor_id: string;
  service_id: string;
  scheduled_at: string;
  duration_minutes: number;
  notes?: string;
  price_pln: number;
}

export function useMentorHub() {
  const { user } = useAuth();
  const { toast } = useToast();
  
  const { data: mentors = [], isLoading: mentorsLoading } = useQuery({
    queryKey: ['mentors'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('mentor_profiles')
        .select(`
          *,
          profiles!mentor_profiles_user_id_fkey(display_name)
        `)
        .eq('is_active', true)
        .order('rating_avg', { ascending: false });

      if (error) throw error;
      
      return (data || []).map((mentor: any) => ({
        ...mentor,
        display_name: mentor.profiles?.display_name || 'Mentor',
        profiles: undefined,
      })) as MentorProfile[];
    },
    staleTime: 5 * 60 * 1000,
  });

  const [services, setServices] = useState<MentorService[]>([]);
  const [availability, setAvailability] = useState<MentorAvailability[]>([]);
  const [bookings, setBookings] = useState<MentorBooking[]>([]);
  const loading = mentorsLoading;
  const [filters, setFilters] = useState<MentorFilters>({});

  // Fetch single mentor profile
  const getMentorProfile = useCallback(async (mentorId: string): Promise<MentorProfile | null> => {
    try {
      const { data, error } = await supabase
        .from('mentor_profiles')
        .select(`
          *,
          profiles!mentor_profiles_user_id_fkey(display_name)
        `)
        .eq('id', mentorId)
        .single();

      if (error) throw error;
      
      return {
        ...data,
        display_name: (data as any).profiles?.display_name || 'Mentor',
        profiles: undefined,
      } as MentorProfile;
    } catch (error) {
      console.error('Error fetching mentor profile:', error);
      return null;
    }
  }, []);

  // Fetch mentor services
  const fetchMentorServices = useCallback(async (mentorId: string) => {
    try {
      const { data, error } = await supabase
        .from('mentor_services')
        .select('*')
        .eq('mentor_id', mentorId)
        .eq('is_active', true)
        .order('display_order');

      if (error) throw error;
      setServices((data as MentorService[]) || []);
      return (data as MentorService[]) || [];
    } catch (error) {
      console.error('Error fetching mentor services:', error);
      return [];
    }
  }, []);

  // Fetch mentor availability
  const fetchMentorAvailability = useCallback(async (mentorId: string) => {
    try {
      const { data, error } = await supabase
        .from('mentor_availability')
        .select('*')
        .eq('mentor_id', mentorId)
        .eq('is_available', true);

      if (error) throw error;
      setAvailability((data as MentorAvailability[]) || []);
      return (data as MentorAvailability[]) || [];
    } catch (error) {
      console.error('Error fetching mentor availability:', error);
      return [];
    }
  }, []);

  // Get available time slots for a specific date
  const getAvailableSlots = useCallback((date: Date, mentorId: string): string[] => {
    const dayOfWeek = date.getDay();
    const dateStr = date.toISOString().split('T')[0];
    
    // Find matching availability
    const matchingAvailability = availability.filter(a => 
      a.mentor_id === mentorId && (
        (a.is_recurring && a.day_of_week === dayOfWeek) ||
        (!a.is_recurring && a.specific_date === dateStr)
      )
    );

    const slots: string[] = [];
    
    matchingAvailability.forEach(av => {
      const startHour = parseInt(av.start_time.split(':')[0]);
      const endHour = parseInt(av.end_time.split(':')[0]);
      
      for (let hour = startHour; hour < endHour; hour++) {
        slots.push(`${hour.toString().padStart(2, '0')}:00`);
        slots.push(`${hour.toString().padStart(2, '0')}:30`);
      }
    });

    return slots.sort();
  }, [availability]);

  // Fetch user bookings
  const fetchUserBookings = useCallback(async () => {
    if (!user) return;

    try {
      const { data, error } = await supabase
        .from('mentor_bookings')
        .select('*')
        .eq('user_id', user.id)
        .order('scheduled_at', { ascending: false });

      if (error) throw error;
      setBookings((data as MentorBooking[]) || []);
    } catch (error) {
      console.error('Error fetching bookings:', error);
    }
  }, [user]);

  // Create a new booking
  const createBooking = useCallback(async (data: CreateBookingData): Promise<MentorBooking | null> => {
    if (!user) {
      toast({
        title: 'Wymagane logowanie',
        description: 'Zaloguj się, aby zarezerwować sesję',
        variant: 'destructive',
      });
      return null;
    }

    try {
      const { data: booking, error } = await supabase
        .from('mentor_bookings')
        .insert({
          user_id: user.id,
          mentor_id: data.mentor_id,
          service_id: data.service_id,
          scheduled_at: data.scheduled_at,
          duration_minutes: data.duration_minutes,
          notes: data.notes || null,
          price_pln: data.price_pln,
          status: 'pending',
        })
        .select()
        .single();

      if (error) throw error;

      toast({
        title: 'Rezerwacja utworzona',
        description: 'Oczekuj na potwierdzenie od mentora',
      });

      await fetchUserBookings();
      return booking as MentorBooking;
    } catch (error) {
      console.error('Error creating booking:', error);
      toast({
        title: 'Błąd',
        description: 'Nie udało się utworzyć rezerwacji',
        variant: 'destructive',
      });
      return null;
    }
  }, [user, toast, fetchUserBookings]);

  // Cancel booking
  const cancelBooking = useCallback(async (bookingId: string, reason?: string): Promise<boolean> => {
    try {
      const { error } = await supabase
        .from('mentor_bookings')
        .update({
          status: 'cancelled',
          cancellation_reason: reason || null,
        })
        .eq('id', bookingId);

      if (error) throw error;

      toast({
        title: 'Rezerwacja anulowana',
        description: 'Twoja rezerwacja została anulowana',
      });

      await fetchUserBookings();
      return true;
    } catch (error) {
      console.error('Error cancelling booking:', error);
      toast({
        title: 'Błąd',
        description: 'Nie udało się anulować rezerwacji',
        variant: 'destructive',
      });
      return false;
    }
  }, [toast, fetchUserBookings]);

  // Confirm booking (for mentors)
  const confirmBooking = useCallback(async (bookingId: string): Promise<boolean> => {
    try {
      const { error } = await supabase
        .from('mentor_bookings')
        .update({ status: 'confirmed' })
        .eq('id', bookingId);

      if (error) throw error;

      toast({
        title: 'Rezerwacja potwierdzona',
        description: 'Rezerwacja została potwierdzona',
      });

      return true;
    } catch (error) {
      console.error('Error confirming booking:', error);
      toast({
        title: 'Błąd',
        description: 'Nie udało się potwierdzić rezerwacji',
        variant: 'destructive',
      });
      return false;
    }
  }, [toast]);

  // Filter mentors based on current filters
  const filteredMentors = mentors.filter(mentor => {
    if (filters.specializations && filters.specializations.length > 0) {
      const hasMatchingSpec = filters.specializations.some(spec => 
        mentor.specializations?.includes(spec)
      );
      if (!hasMatchingSpec) return false;
    }
    if (filters.language && !mentor.languages?.includes(filters.language)) {
      return false;
    }
    if (filters.minRating && mentor.rating_avg < filters.minRating) {
      return false;
    }
    if (filters.searchQuery) {
      const query = filters.searchQuery.toLowerCase();
      const matchesName = mentor.display_name.toLowerCase().includes(query);
      const matchesBio = mentor.bio?.toLowerCase().includes(query) || false;
      const matchesDesc = mentor.short_description?.toLowerCase().includes(query) || false;
      if (!matchesName && !matchesBio && !matchesDesc) {
        return false;
      }
    }
    return true;
  });

  // fetchMentors is now handled by useQuery above

  useEffect(() => {
    if (user) {
      fetchUserBookings();
    }
  }, [user, fetchUserBookings]);

  return {
    // Data
    mentors,
    filteredMentors,
    services,
    availability,
    bookings,
    loading,
    
    // Filters
    filters,
    setFilters,
    
    // Actions
    fetchMentors: () => {}, // no-op, handled by React Query
    getMentorProfile,
    fetchMentorServices,
    fetchMentorAvailability,
    getAvailableSlots,
    fetchUserBookings,
    createBooking,
    cancelBooking,
    confirmBooking,
  };
}
