import { useState, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import { useToast } from '@/hooks/use-toast';

interface MentorProfile {
  id: string;
  user_id: string;
  display_name: string; // Comes from profiles table via JOIN
  bio: string | null;
  short_description: string | null;
  specializations: string[];
  languages: string[];
  is_active: boolean;
  is_verified: boolean;
  rating_avg: number;
  rating_count: number;
  sessions_count: number;
}

interface MentorService {
  id: string;
  mentor_id: string;
  name: string;
  description: string | null;
  service_type: string;
  duration_minutes: number;
  price_pln: number;
  is_active: boolean;
  display_order: number;
}

interface MentorAvailability {
  id: string;
  mentor_id: string;
  day_of_week: number | null;
  start_time: string;
  end_time: string;
  is_recurring: boolean;
  is_available: boolean;
}

interface MentorBooking {
  id: string;
  user_id: string;
  mentor_id: string;
  service_id: string | null;
  scheduled_at: string;
  duration_minutes: number;
  status: string | null;
  notes: string | null;
  price_pln: number | null;
  service?: MentorService;
  user_display_name?: string;
  user_avatar_url?: string | null;
}

export function useMentorDashboard() {
  const { user } = useAuth();
  const { toast } = useToast();

  const [profile, setProfile] = useState<MentorProfile | null>(null);
  const [services, setServices] = useState<MentorService[]>([]);
  const [availability, setAvailability] = useState<MentorAvailability[]>([]);
  const [bookings, setBookings] = useState<MentorBooking[]>([]);
  const [loading, setLoading] = useState(true);
  const [isMentor, setIsMentor] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  // Check user roles
  const checkUserRoles = useCallback(async () => {
    if (!user) return { isMentor: false, isAdmin: false };
    
    const { data } = await supabase
      .from('user_roles')
      .select('role')
      .eq('user_id', user.id);
    
    const roles = data?.map(r => r.role) || [];
    return {
      isMentor: roles.includes('mentor'),
      isAdmin: roles.includes('admin'),
    };
  }, [user]);

  // Fetch mentor profile
  const fetchMentorProfile = useCallback(async () => {
    if (!user) return null;
    
    const { data, error } = await supabase
      .from('mentor_profiles')
      .select(`
        *,
        profiles!mentor_profiles_user_id_fkey(display_name)
      `)
      .eq('user_id', user.id)
      .single();
    
    if (error && error.code !== 'PGRST116') {
      console.error('Error fetching mentor profile:', error);
    }
    
    if (!data) return null;
    
    return {
      ...data,
      display_name: (data as any).profiles?.display_name || 'Mentor',
      profiles: undefined,
    } as MentorProfile;
  }, [user]);

  // Fetch mentor services
  const fetchMentorServices = useCallback(async (mentorId: string) => {
    const { data, error } = await supabase
      .from('mentor_services')
      .select('*')
      .eq('mentor_id', mentorId)
      .eq('is_active', true)
      .order('display_order');
    
    if (error) {
      console.error('Error fetching services:', error);
      return [];
    }
    
    return data as MentorService[];
  }, []);

  // Fetch mentor availability
  const fetchMentorAvailability = useCallback(async (mentorId: string) => {
    const { data, error } = await supabase
      .from('mentor_availability')
      .select('*')
      .eq('mentor_id', mentorId)
      .eq('is_available', true)
      .order('day_of_week');
    
    if (error) {
      console.error('Error fetching availability:', error);
      return [];
    }
    
    return data as MentorAvailability[];
  }, []);

  // Fetch mentor bookings
  const fetchMentorBookings = useCallback(async (mentorId: string) => {
    const { data, error } = await supabase
      .from('mentor_bookings')
      .select(`
        *,
        service:mentor_services(*)
      `)
      .eq('mentor_id', mentorId)
      .gte('scheduled_at', new Date().toISOString())
      .order('scheduled_at');
    
    if (error) {
      console.error('Error fetching bookings:', error);
      return [];
    }
    
    if (!data || data.length === 0) return [];
    
    // Fetch user profiles for all bookings
    const userIds = [...new Set(data.map(b => b.user_id))];
    const { data: profiles } = await supabase
      .from('profiles')
      .select('user_id, display_name, avatar_url')
      .in('user_id', userIds);
    
    const profileMap = new Map(profiles?.map(p => [p.user_id, p]) || []);
    
    return data.map(booking => ({
      ...booking,
      user_display_name: profileMap.get(booking.user_id)?.display_name || 'Nieznany użytkownik',
      user_avatar_url: profileMap.get(booking.user_id)?.avatar_url || null,
    })) as MentorBooking[];
  }, []);

  // Main fetch function
  const fetchMentorData = useCallback(async () => {
    setLoading(true);
    
    const roles = await checkUserRoles();
    setIsMentor(roles.isMentor);
    setIsAdmin(roles.isAdmin);
    
    // Allow access if user is mentor OR admin
    if (!roles.isMentor && !roles.isAdmin) {
      setLoading(false);
      return;
    }
    
    const mentorProfile = await fetchMentorProfile();
    setProfile(mentorProfile);
    
    if (mentorProfile) {
      const [servicesData, availabilityData, bookingsData] = await Promise.all([
        fetchMentorServices(mentorProfile.id),
        fetchMentorAvailability(mentorProfile.id),
        fetchMentorBookings(mentorProfile.id),
      ]);
      
      setServices(servicesData);
      setAvailability(availabilityData);
      setBookings(bookingsData);
    }
    
    setLoading(false);
  }, [checkUserRoles, fetchMentorProfile, fetchMentorServices, fetchMentorAvailability, fetchMentorBookings]);

  // Update profile (note: display_name is read from user profile, so we don't update it here)
  const updateProfile = useCallback(async (updates: Partial<MentorProfile>) => {
    if (!profile) return;
    
    // Remove display_name from updates as it comes from profiles table
    const { display_name: newDisplayName, ...mentorUpdates } = updates;
    
    // Update display_name in profiles table if changed
    if (newDisplayName && user) {
      const { error: profileError } = await supabase
        .from('profiles')
        .update({ display_name: newDisplayName })
        .eq('user_id', user.id);
      
      if (profileError) {
        toast({
          title: 'Błąd',
          description: 'Nie udało się zaktualizować nazwy wyświetlanej',
          variant: 'destructive',
        });
        return;
      }
    }
    
    // Update mentor_profiles table with remaining fields
    if (Object.keys(mentorUpdates).length > 0) {
      const { error } = await supabase
        .from('mentor_profiles')
        .update(mentorUpdates)
        .eq('id', profile.id);
      
      if (error) {
        toast({
          title: 'Błąd',
          description: 'Nie udało się zaktualizować profilu',
          variant: 'destructive',
        });
        return;
      }
    }
    
    setProfile({ ...profile, ...mentorUpdates, ...(newDisplayName ? { display_name: newDisplayName } : {}) });
    toast({
      title: 'Zapisano',
      description: 'Profil został zaktualizowany',
    });
  }, [profile, user, toast]);

  // Add service
  const addService = useCallback(async (service: Omit<MentorService, 'id' | 'mentor_id' | 'is_active' | 'display_order'>) => {
    if (!profile) return;
    
    const { data, error } = await supabase
      .from('mentor_services')
      .insert({
        ...service,
        mentor_id: profile.id,
        is_active: true,
        display_order: services.length,
      })
      .select()
      .single();
    
    if (error) {
      toast({
        title: 'Błąd',
        description: 'Nie udało się dodać usługi',
        variant: 'destructive',
      });
      return;
    }
    
    setServices([...services, data as MentorService]);
    toast({
      title: 'Dodano',
      description: 'Usługa została dodana',
    });
  }, [profile, services, toast]);

  // Update service
  const updateService = useCallback(async (serviceId: string, updates: Partial<MentorService>) => {
    const { error } = await supabase
      .from('mentor_services')
      .update(updates)
      .eq('id', serviceId);
    
    if (error) {
      toast({
        title: 'Błąd',
        description: 'Nie udało się zaktualizować usługi',
        variant: 'destructive',
      });
      return;
    }
    
    setServices(services.map(s => s.id === serviceId ? { ...s, ...updates } : s));
    toast({
      title: 'Zapisano',
      description: 'Usługa została zaktualizowana',
    });
  }, [services, toast]);

  // Delete service
  const deleteService = useCallback(async (serviceId: string) => {
    const { error } = await supabase
      .from('mentor_services')
      .update({ is_active: false })
      .eq('id', serviceId);
    
    if (error) {
      toast({
        title: 'Błąd',
        description: 'Nie udało się usunąć usługi',
        variant: 'destructive',
      });
      return;
    }
    
    setServices(services.filter(s => s.id !== serviceId));
    toast({
      title: 'Usunięto',
      description: 'Usługa została usunięta',
    });
  }, [services, toast]);

  // Add availability
  const addAvailability = useCallback(async (slot: { day_of_week: number; start_time: string; end_time: string }) => {
    if (!profile) return;
    
    const { data, error } = await supabase
      .from('mentor_availability')
      .insert({
        mentor_id: profile.id,
        day_of_week: slot.day_of_week,
        start_time: slot.start_time,
        end_time: slot.end_time,
        is_recurring: true,
        is_available: true,
      })
      .select()
      .single();
    
    if (error) {
      toast({
        title: 'Błąd',
        description: 'Nie udało się dodać godzin',
        variant: 'destructive',
      });
      return;
    }
    
    setAvailability([...availability, data as MentorAvailability]);
    toast({
      title: 'Dodano',
      description: 'Godziny zostały dodane',
    });
  }, [profile, availability, toast]);

  // Delete availability
  const deleteAvailability = useCallback(async (slotId: string) => {
    const { error } = await supabase
      .from('mentor_availability')
      .delete()
      .eq('id', slotId);
    
    if (error) {
      toast({
        title: 'Błąd',
        description: 'Nie udało się usunąć godzin',
        variant: 'destructive',
      });
      return;
    }
    
    setAvailability(availability.filter(a => a.id !== slotId));
    toast({
      title: 'Usunięto',
      description: 'Godziny zostały usunięte',
    });
  }, [availability, toast]);

  // Confirm booking
  const confirmBooking = useCallback(async (bookingId: string) => {
    const { error } = await supabase
      .from('mentor_bookings')
      .update({ status: 'confirmed' })
      .eq('id', bookingId);
    
    if (error) {
      toast({
        title: 'Błąd',
        description: 'Nie udało się potwierdzić rezerwacji',
        variant: 'destructive',
      });
      return;
    }
    
    setBookings(bookings.map(b => b.id === bookingId ? { ...b, status: 'confirmed' } : b));
    toast({
      title: 'Potwierdzono',
      description: 'Rezerwacja została potwierdzona',
    });
  }, [bookings, toast]);

  // Cancel booking
  const cancelBooking = useCallback(async (bookingId: string) => {
    const { error } = await supabase
      .from('mentor_bookings')
      .update({ status: 'cancelled' })
      .eq('id', bookingId);
    
    if (error) {
      toast({
        title: 'Błąd',
        description: 'Nie udało się anulować rezerwacji',
        variant: 'destructive',
      });
      return;
    }
    
    setBookings(bookings.map(b => b.id === bookingId ? { ...b, status: 'cancelled' } : b));
    toast({
      title: 'Anulowano',
      description: 'Rezerwacja została anulowana',
    });
  }, [bookings, toast]);

  return {
    profile,
    services,
    availability,
    bookings,
    loading,
    isMentor,
    isAdmin,
    fetchMentorData,
    updateProfile,
    addService,
    updateService,
    deleteService,
    addAvailability,
    deleteAvailability,
    confirmBooking,
    cancelBooking,
  };
}
