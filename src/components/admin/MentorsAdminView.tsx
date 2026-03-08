import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { PageHeader } from '@/components/PageHeader';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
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
import { 
  Users, 
  Star, 
  Calendar,
  Check,
  X,
  Edit,
  Trash2,
  Plus,
  RefreshCw,
  Search,
  ChevronRight,
  Clock,
  DollarSign,
  MessageSquare,
  Shield,
  UserPlus
} from 'lucide-react';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { cn } from '@/lib/utils';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

interface MentorProfile {
  id: string;
  user_id: string;
  display_name: string; // Comes from profiles table
  short_description: string | null;
  bio: string | null;
  avatar_url: string | null;
  specializations: string[] | null;
  languages: string[] | null;
  is_active: boolean | null;
  is_verified: boolean | null;
  rating_avg: number | null;
  rating_count: number | null;
  sessions_count: number | null;
  created_at: string | null;
}

interface MentorService {
  id: string;
  mentor_id: string;
  name: string;
  description: string | null;
  service_type: string;
  duration_minutes: number;
  price_pln: number;
  is_active: boolean | null;
  display_order: number | null;
}

interface MentorsAdminViewProps {
  onBack: () => void;
}

export function MentorsAdminView({ onBack }: MentorsAdminViewProps) {
  const { toast } = useToast();
  const [mentors, setMentors] = useState<MentorProfile[]>([]);
  const [services, setServices] = useState<MentorService[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMentor, setSelectedMentor] = useState<MentorProfile | null>(null);
  const [activeTab, setActiveTab] = useState<'list' | 'services'>('list');
  const [editingMentor, setEditingMentor] = useState<MentorProfile | null>(null);
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [mentorToDelete, setMentorToDelete] = useState<MentorProfile | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  
  // Create mentor states
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [isCreating, setIsCreating] = useState(false);
  const [availableUsers, setAvailableUsers] = useState<{ id: string; email: string; display_name: string | null }[]>([]);
  const [isLoadingUsers, setIsLoadingUsers] = useState(false);
  const [newMentor, setNewMentor] = useState({
    user_id: '',
    short_description: '',
    bio: '',
    specializations: '',
    languages: 'pl',
    is_active: true,
    is_verified: false
  });

  useEffect(() => {
    fetchMentors();
  }, []);

  const fetchMentors = async () => {
    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from('mentor_profiles')
        .select(`
          *,
          profiles!mentor_profiles_user_id_fkey(display_name)
        `)
        .order('created_at', { ascending: false });

      if (error) throw error;
      
      // Map to include display_name from profiles
      const mentorsWithNames = (data || []).map((mentor: any) => ({
        ...mentor,
        display_name: mentor.profiles?.display_name || 'Mentor',
        profiles: undefined,
      })) as MentorProfile[];
      
      setMentors(mentorsWithNames);
    } catch (error) {
      console.error('Error fetching mentors:', error);
      toast({
        title: 'Błąd',
        description: 'Nie udało się pobrać listy mentorów',
        variant: 'destructive'
      });
    } finally {
      setIsLoading(false);
    }
  };

  const fetchAvailableUsers = async () => {
    setIsLoadingUsers(true);
    try {
      // Get existing mentor user_ids
      const existingMentorUserIds = mentors.map(m => m.user_id);
      
      // Get users with their emails via edge function
      const { data, error } = await supabase.functions.invoke('get-users-with-emails');
      
      if (error) throw error;
      
      // Filter out users who already have mentor profiles
      const available = (data?.users || []).filter(
        (user: { id: string }) => !existingMentorUserIds.includes(user.id)
      );
      
      setAvailableUsers(available);
    } catch (error) {
      console.error('Error fetching users:', error);
      toast({
        title: 'Błąd',
        description: 'Nie udało się pobrać listy użytkowników',
        variant: 'destructive'
      });
    } finally {
      setIsLoadingUsers(false);
    }
  };

  const handleOpenCreateDialog = () => {
    setNewMentor({
      user_id: '',
      short_description: '',
      bio: '',
      specializations: '',
      languages: 'pl',
      is_active: true,
      is_verified: false
    });
    fetchAvailableUsers();
    setShowCreateDialog(true);
  };

  const handleCreateMentor = async () => {
    if (!newMentor.user_id) {
      toast({
        title: 'Błąd',
        description: 'Wybierz użytkownika',
        variant: 'destructive'
      });
      return;
    }

    setIsCreating(true);
    try {
      // First, grant the user the mentor role
      const { error: roleError } = await supabase
        .from('user_roles')
        .insert({
          user_id: newMentor.user_id,
          role: 'mentor'
        });

      if (roleError && !roleError.message.includes('duplicate')) {
        throw roleError;
      }

      // Get the user's display name from profiles
      const { data: userProfile } = await supabase
        .from('profiles')
        .select('display_name')
        .eq('user_id', newMentor.user_id)
        .single();

      const specializations = newMentor.specializations
        .split(',')
        .map(s => s.trim())
        .filter(s => s.length > 0);

      const languages = newMentor.languages
        .split(',')
        .map(l => l.trim())
        .filter(l => l.length > 0);

      // Create mentor profile (without display_name - it comes from profiles)
      const { data, error } = await supabase
        .from('mentor_profiles')
        .insert({
          user_id: newMentor.user_id,
          short_description: newMentor.short_description.trim() || null,
          bio: newMentor.bio.trim() || null,
          specializations: specializations.length > 0 ? specializations : null,
          languages: languages.length > 0 ? languages : ['pl'],
          is_active: newMentor.is_active,
          is_verified: newMentor.is_verified
        })
        .select()
        .single();

      if (error) throw error;

      // Add display_name from user profile to the returned data
      const mentorWithName: MentorProfile = {
        ...data,
        display_name: userProfile?.display_name || 'Mentor',
      };

      setMentors(prev => [mentorWithName, ...prev]);
      setShowCreateDialog(false);

      toast({
        title: 'Mentor utworzony',
        description: `Profil mentora został utworzony`
      });
    } catch (error) {
      console.error('Error creating mentor:', error);
      toast({
        title: 'Błąd',
        description: 'Nie udało się utworzyć profilu mentora',
        variant: 'destructive'
      });
    } finally {
      setIsCreating(false);
    }
  };

  const fetchServicesForMentor = async (mentorId: string) => {
    try {
      const { data, error } = await supabase
        .from('mentor_services')
        .select('*')
        .eq('mentor_id', mentorId)
        .order('display_order');

      if (error) throw error;
      setServices(data || []);
    } catch (error) {
      console.error('Error fetching services:', error);
    }
  };

  const handleSelectMentor = (mentor: MentorProfile) => {
    setSelectedMentor(mentor);
    fetchServicesForMentor(mentor.id);
  };

  const handleToggleActive = async (mentor: MentorProfile) => {
    try {
      const { error } = await supabase
        .from('mentor_profiles')
        .update({ is_active: !mentor.is_active })
        .eq('id', mentor.id);

      if (error) throw error;
      
      setMentors(prev => prev.map(m => 
        m.id === mentor.id ? { ...m, is_active: !m.is_active } : m
      ));
      
      if (selectedMentor?.id === mentor.id) {
        setSelectedMentor(prev => prev ? { ...prev, is_active: !prev.is_active } : null);
      }

      toast({
        title: mentor.is_active ? 'Mentor dezaktywowany' : 'Mentor aktywowany',
        description: `${mentor.display_name} został ${mentor.is_active ? 'dezaktywowany' : 'aktywowany'}`
      });
    } catch (error) {
      console.error('Error toggling mentor status:', error);
      toast({
        title: 'Błąd',
        description: 'Nie udało się zmienić statusu mentora',
        variant: 'destructive'
      });
    }
  };

  const handleToggleVerified = async (mentor: MentorProfile) => {
    try {
      const { error } = await supabase
        .from('mentor_profiles')
        .update({ is_verified: !mentor.is_verified })
        .eq('id', mentor.id);

      if (error) throw error;
      
      setMentors(prev => prev.map(m => 
        m.id === mentor.id ? { ...m, is_verified: !m.is_verified } : m
      ));
      
      if (selectedMentor?.id === mentor.id) {
        setSelectedMentor(prev => prev ? { ...prev, is_verified: !prev.is_verified } : null);
      }

      toast({
        title: mentor.is_verified ? 'Weryfikacja usunięta' : 'Mentor zweryfikowany',
        description: `${mentor.display_name} został ${mentor.is_verified ? 'pozbawiony weryfikacji' : 'zweryfikowany'}`
      });
    } catch (error) {
      console.error('Error toggling verification:', error);
      toast({
        title: 'Błąd',
        description: 'Nie udało się zmienić statusu weryfikacji',
        variant: 'destructive'
      });
    }
  };

  const handleSaveMentor = async () => {
    if (!editingMentor) return;

    try {
      // Note: display_name is not updated here - it comes from user profile
      const { error } = await supabase
        .from('mentor_profiles')
        .update({
          short_description: editingMentor.short_description,
          bio: editingMentor.bio,
          specializations: editingMentor.specializations,
          languages: editingMentor.languages
        })
        .eq('id', editingMentor.id);

      if (error) throw error;

      setMentors(prev => prev.map(m => 
        m.id === editingMentor.id ? editingMentor : m
      ));
      
      if (selectedMentor?.id === editingMentor.id) {
        setSelectedMentor(editingMentor);
      }

      setShowEditDialog(false);
      setEditingMentor(null);

      toast({
        title: 'Zapisano',
        description: 'Profil mentora został zaktualizowany'
      });
    } catch (error) {
      console.error('Error saving mentor:', error);
      toast({
        title: 'Błąd',
        description: 'Nie udało się zapisać zmian',
        variant: 'destructive'
      });
    }
  };

  const handleToggleServiceActive = async (service: MentorService) => {
    try {
      const { error } = await supabase
        .from('mentor_services')
        .update({ is_active: !service.is_active })
        .eq('id', service.id);

      if (error) throw error;

      setServices(prev => prev.map(s => 
        s.id === service.id ? { ...s, is_active: !s.is_active } : s
      ));

      toast({
        title: service.is_active ? 'Usługa dezaktywowana' : 'Usługa aktywowana'
      });
    } catch (error) {
      console.error('Error toggling service:', error);
      toast({
        title: 'Błąd',
        description: 'Nie udało się zmienić statusu usługi',
        variant: 'destructive'
      });
    }
  };

  const handleDeleteMentor = async (mentor: MentorProfile) => {
    setIsDeleting(true);
    try {
      // First delete related services
      const { error: servicesError } = await supabase
        .from('mentor_services')
        .delete()
        .eq('mentor_id', mentor.id);

      if (servicesError) throw servicesError;

      // Delete availability
      const { error: availabilityError } = await supabase
        .from('mentor_availability')
        .delete()
        .eq('mentor_id', mentor.id);

      if (availabilityError) throw availabilityError;

      // Delete bookings (or you might want to keep them for history)
      const { error: bookingsError } = await supabase
        .from('mentor_bookings')
        .delete()
        .eq('mentor_id', mentor.id);

      if (bookingsError) throw bookingsError;

      // Finally delete the mentor profile
      const { error: profileError } = await supabase
        .from('mentor_profiles')
        .delete()
        .eq('id', mentor.id);

      if (profileError) throw profileError;

      // Update local state
      setMentors(prev => prev.filter(m => m.id !== mentor.id));
      
      if (selectedMentor?.id === mentor.id) {
        setSelectedMentor(null);
      }

      setMentorToDelete(null);

      toast({
        title: 'Mentor usunięty',
        description: `${mentor.display_name} został usunięty z systemu`
      });
    } catch (error) {
      console.error('Error deleting mentor:', error);
      toast({
        title: 'Błąd',
        description: 'Nie udało się usunąć mentora. Sprawdź czy nie ma powiązanych danych.',
        variant: 'destructive'
      });
    } finally {
      setIsDeleting(false);
    }
  };

  const filteredMentors = mentors.filter(mentor =>
    mentor.display_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    mentor.short_description?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Detail view for selected mentor
  if (selectedMentor) {
    return (
      <div className="min-h-screen pb-24">
        <PageHeader 
          title={selectedMentor.display_name}
          onBack={() => setSelectedMentor(null)} 
        />

        <ScrollArea className="h-[calc(100vh-120px)]">
          <div className="px-4 space-y-6">
            {/* Mentor Header */}
            <div className="flex items-center gap-4 p-4 rounded-xl bg-card/50 border border-gold/10">
              <Avatar className="w-16 h-16">
                <AvatarImage src={selectedMentor.avatar_url || ''} />
                <AvatarFallback className="bg-gold/20 text-gold text-xl">
                  {selectedMentor.display_name.charAt(0)}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h3 className="font-display text-lg text-foreground">{selectedMentor.display_name}</h3>
                  {selectedMentor.is_verified && (
                    <Badge className="bg-blue-500/20 text-blue-400">
                      <Shield className="w-3 h-3 mr-1" />
                      Zweryfikowany
                    </Badge>
                  )}
                </div>
                <p className="text-sm text-muted-foreground">{selectedMentor.short_description}</p>
                <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Star className="w-3 h-3 text-yellow-400" />
                    {selectedMentor.rating_avg?.toFixed(1) || '0.0'} ({selectedMentor.rating_count || 0})
                  </span>
                  <span className="flex items-center gap-1">
                    <MessageSquare className="w-3 h-3" />
                    {selectedMentor.sessions_count || 0} sesji
                  </span>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="grid grid-cols-2 gap-2">
              <Button
                variant="outline"
                className={cn(
                  "border-gold/20",
                  selectedMentor.is_active ? "hover:bg-red-500/10" : "hover:bg-green-500/10"
                )}
                onClick={() => handleToggleActive(selectedMentor)}
              >
                {selectedMentor.is_active ? (
                  <>
                    <X className="w-4 h-4 mr-2" />
                    Dezaktywuj
                  </>
                ) : (
                  <>
                    <Check className="w-4 h-4 mr-2" />
                    Aktywuj
                  </>
                )}
              </Button>
              <Button
                variant="outline"
                className={cn(
                  "border-gold/20",
                  selectedMentor.is_verified ? "hover:bg-yellow-500/10" : "hover:bg-blue-500/10"
                )}
                onClick={() => handleToggleVerified(selectedMentor)}
              >
                <Shield className="w-4 h-4 mr-2" />
                {selectedMentor.is_verified ? 'Usuń weryfikację' : 'Zweryfikuj'}
              </Button>
              <Button
                variant="outline"
                className="border-gold/20"
                onClick={() => {
                  setEditingMentor(selectedMentor);
                  setShowEditDialog(true);
                }}
              >
                <Edit className="w-4 h-4 mr-2" />
                Edytuj profil
              </Button>
              <Button
                variant="outline"
                className="border-gold/20 hover:bg-destructive/10 hover:text-destructive hover:border-destructive/30"
                onClick={() => setMentorToDelete(selectedMentor)}
              >
                <Trash2 className="w-4 h-4 mr-2" />
                Usuń mentora
              </Button>
            </div>

            {/* Services */}
            <div className="space-y-3">
              <h3 className="text-xs font-display text-muted-foreground uppercase tracking-wider">
                Usługi ({services.length})
              </h3>
              {services.length > 0 ? (
                <div className="space-y-2">
                  {services.map(service => (
                    <div
                      key={service.id}
                      className={cn(
                        "p-4 rounded-xl border transition-all",
                        service.is_active 
                          ? "bg-card/50 border-gold/10" 
                          : "bg-card/30 border-gold/5 opacity-60"
                      )}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <h4 className="font-display text-sm text-foreground">{service.name}</h4>
                            <Badge variant="outline" className="text-[0.625rem]">
                              {service.service_type}
                            </Badge>
                          </div>
                          {service.description && (
                            <p className="text-xs text-muted-foreground mt-1">{service.description}</p>
                          )}
                          <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {service.duration_minutes} min
                            </span>
                            <span className="flex items-center gap-1">
                              <DollarSign className="w-3 h-3" />
                              {service.price_pln} PLN
                            </span>
                          </div>
                        </div>
                        <Switch
                          checked={service.is_active || false}
                          onCheckedChange={() => handleToggleServiceActive(service)}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  <Calendar className="w-8 h-8 mx-auto mb-2 opacity-50" />
                  <p className="text-sm">Brak zdefiniowanych usług</p>
                </div>
              )}
            </div>

            {/* Bio */}
            {selectedMentor.bio && (
              <div className="space-y-3">
                <h3 className="text-xs font-display text-muted-foreground uppercase tracking-wider">
                  Biografia
                </h3>
                <div className="p-4 rounded-xl bg-card/50 border border-gold/10">
                  <p className="text-sm text-muted-foreground whitespace-pre-wrap">{selectedMentor.bio}</p>
                </div>
              </div>
            )}

            {/* Specializations */}
            {selectedMentor.specializations && selectedMentor.specializations.length > 0 && (
              <div className="space-y-3">
                <h3 className="text-xs font-display text-muted-foreground uppercase tracking-wider">
                  Specjalizacje
                </h3>
                <div className="flex flex-wrap gap-2">
                  {selectedMentor.specializations.map((spec, idx) => (
                    <Badge key={idx} variant="secondary" className="bg-gold/10 text-gold">
                      {spec}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
          </div>
        </ScrollArea>

        {/* Edit Dialog */}
        <Dialog open={showEditDialog} onOpenChange={setShowEditDialog}>
          <DialogContent className="bg-card border-gold/20">
            <DialogHeader>
              <DialogTitle>Edytuj profil mentora</DialogTitle>
            </DialogHeader>
            {editingMentor && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm text-muted-foreground">Nazwa wyświetlana</label>
                  <Input
                    value={editingMentor.display_name}
                    disabled
                    className="bg-background/50 border-gold/20 opacity-60"
                  />
                  <p className="text-xs text-muted-foreground">
                    Nazwa pochodzi z profilu użytkownika i nie może być tutaj zmieniona
                  </p>
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-muted-foreground">Krótki opis</label>
                  <Input
                    value={editingMentor.short_description || ''}
                    onChange={(e) => setEditingMentor({ ...editingMentor, short_description: e.target.value })}
                    className="bg-background/50 border-gold/20"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-muted-foreground">Biografia</label>
                  <Textarea
                    value={editingMentor.bio || ''}
                    onChange={(e) => setEditingMentor({ ...editingMentor, bio: e.target.value })}
                    className="bg-background/50 border-gold/20 min-h-[100px]"
                  />
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" onClick={() => setShowEditDialog(false)} className="flex-1">
                    Anuluj
                  </Button>
                  <Button variant="mystical" onClick={handleSaveMentor} className="flex-1">
                    Zapisz
                  </Button>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>

        {/* Delete Confirmation Dialog */}
        <AlertDialog open={!!mentorToDelete} onOpenChange={(open) => !open && setMentorToDelete(null)}>
          <AlertDialogContent className="bg-card border-gold/20">
            <AlertDialogHeader>
              <AlertDialogTitle>Czy na pewno chcesz usunąć mentora?</AlertDialogTitle>
              <AlertDialogDescription>
                Ta operacja jest nieodwracalna. Usunięty zostanie profil mentora <strong>{mentorToDelete?.display_name}</strong> wraz ze wszystkimi powiązanymi usługami, dostępnością i rezerwacjami.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel disabled={isDeleting}>Anuluj</AlertDialogCancel>
              <AlertDialogAction
                onClick={() => mentorToDelete && handleDeleteMentor(mentorToDelete)}
                disabled={isDeleting}
                className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              >
                {isDeleting ? (
                  <>
                    <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin mr-2" />
                    Usuwanie...
                  </>
                ) : (
                  <>
                    <Trash2 className="w-4 h-4 mr-2" />
                    Usuń mentora
                  </>
                )}
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    );
  }

  // Main list view
  return (
    <div className="min-h-screen pb-24">
      <PageHeader title="Zarządzanie mentorami" onBack={onBack} />

      <div className="px-4 space-y-4">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Szukaj mentorów..."
            className="pl-10 bg-card/50 border-gold/20"
          />
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-2">
          <div className="p-3 rounded-xl bg-card/50 border border-gold/10 text-center">
            <p className="text-xl font-display text-gold">{mentors.length}</p>
            <p className="text-[0.625rem] text-muted-foreground">Wszyscy</p>
          </div>
          <div className="p-3 rounded-xl bg-card/50 border border-gold/10 text-center">
            <p className="text-xl font-display text-green-400">{mentors.filter(m => m.is_active).length}</p>
            <p className="text-[0.625rem] text-muted-foreground">Aktywni</p>
          </div>
          <div className="p-3 rounded-xl bg-card/50 border border-gold/10 text-center">
            <p className="text-xl font-display text-blue-400">{mentors.filter(m => m.is_verified).length}</p>
            <p className="text-[0.625rem] text-muted-foreground">Zweryfikowani</p>
          </div>
        </div>

        {/* Actions */}
        <div className="grid grid-cols-2 gap-2">
          <Button variant="outline" className="border-gold/20" onClick={fetchMentors} disabled={isLoading}>
            <RefreshCw className={cn("w-4 h-4 mr-2", isLoading && "animate-spin")} />
            Odśwież
          </Button>
          <Button variant="mystical" onClick={handleOpenCreateDialog}>
            <UserPlus className="w-4 h-4 mr-2" />
            Nowy mentor
          </Button>
        </div>

        {/* Mentors List */}
        <ScrollArea className="h-[calc(100vh-360px)]">
          <div className="space-y-2">
            {isLoading ? (
              <div className="flex items-center justify-center py-12">
                <div className="w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin" />
              </div>
            ) : filteredMentors.length > 0 ? (
              filteredMentors.map(mentor => (
                <motion.div
                  key={mentor.id}
                  whileHover={{ x: 2 }}
                  onClick={() => handleSelectMentor(mentor)}
                  className={cn(
                    "flex items-center gap-3 p-4 rounded-xl cursor-pointer transition-all",
                    "bg-card/50 border border-gold/10 hover:border-gold/30",
                    !mentor.is_active && "opacity-50"
                  )}
                >
                  <Avatar className="w-12 h-12">
                    <AvatarImage src={mentor.avatar_url || ''} />
                    <AvatarFallback className="bg-gold/20 text-gold">
                      {mentor.display_name.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <h4 className="font-display text-sm text-foreground truncate">{mentor.display_name}</h4>
                      {mentor.is_verified && (
                        <Shield className="w-3 h-3 text-blue-400" />
                      )}
                      {!mentor.is_active && (
                        <Badge variant="outline" className="text-[0.625rem] text-red-400 border-red-400/30">
                          Nieaktywny
                        </Badge>
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground truncate">{mentor.short_description || 'Brak opisu'}</p>
                    <div className="flex items-center gap-3 mt-1 text-[0.625rem] text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Star className="w-2.5 h-2.5 text-yellow-400" />
                        {mentor.rating_avg?.toFixed(1) || '0.0'}
                      </span>
                      <span>{mentor.sessions_count || 0} sesji</span>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-muted-foreground" />
                </motion.div>
              ))
            ) : (
              <div className="text-center py-12 text-muted-foreground">
                <Users className="w-8 h-8 mx-auto mb-2 opacity-50" />
                <p className="text-sm">
                  {searchQuery ? 'Nie znaleziono mentorów' : 'Brak mentorów w systemie'}
                </p>
              </div>
            )}
          </div>
        </ScrollArea>
      </div>

      {/* Create Mentor Dialog */}
      <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
        <DialogContent className="bg-card border-gold/20 max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <UserPlus className="w-5 h-5 text-gold" />
              Utwórz nowego mentora
            </DialogTitle>
          </DialogHeader>
          
          <div className="space-y-4">
            {/* User selection */}
            <div className="space-y-2">
              <Label>Użytkownik *</Label>
              {isLoadingUsers ? (
                <div className="flex items-center justify-center py-4">
                  <div className="w-5 h-5 border-2 border-gold border-t-transparent rounded-full animate-spin" />
                </div>
              ) : availableUsers.length > 0 ? (
                <Select
                  value={newMentor.user_id}
                  onValueChange={(value) => {
                    setNewMentor(prev => ({
                      ...prev,
                      user_id: value
                    }));
                  }}
                >
                  <SelectTrigger className="bg-background/50 border-gold/20">
                    <SelectValue placeholder="Wybierz użytkownika..." />
                  </SelectTrigger>
                  <SelectContent className="bg-card border-gold/20">
                    {availableUsers.map(user => (
                      <SelectItem key={user.id} value={user.id}>
                        {user.display_name || 'Brak nazwy'} ({user.email})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              ) : (
                <p className="text-sm text-muted-foreground py-2">
                  Brak dostępnych użytkowników bez profilu mentora
                </p>
              )}
              <p className="text-xs text-muted-foreground mt-1">
                Nazwa mentora zostanie pobrana z profilu wybranego użytkownika
              </p>
            </div>

            {/* Short description */}
            <div className="space-y-2">
              <Label>Krótki opis</Label>
              <Input
                value={newMentor.short_description}
                onChange={(e) => setNewMentor(prev => ({ ...prev, short_description: e.target.value }))}
                placeholder="np. Ekspert tarot i numerologii"
                className="bg-background/50 border-gold/20"
              />
            </div>

            {/* Bio */}
            <div className="space-y-2">
              <Label>Biografia</Label>
              <Textarea
                value={newMentor.bio}
                onChange={(e) => setNewMentor(prev => ({ ...prev, bio: e.target.value }))}
                placeholder="Opisz doświadczenie i umiejętności mentora..."
                className="bg-background/50 border-gold/20 min-h-[80px]"
              />
            </div>

            {/* Specializations */}
            <div className="space-y-2">
              <Label>Specjalizacje (oddzielone przecinkami)</Label>
              <Input
                value={newMentor.specializations}
                onChange={(e) => setNewMentor(prev => ({ ...prev, specializations: e.target.value }))}
                placeholder="np. Tarot, Numerologia, Astrologia"
                className="bg-background/50 border-gold/20"
              />
            </div>

            {/* Languages */}
            <div className="space-y-2">
              <Label>Języki (oddzielone przecinkami)</Label>
              <Input
                value={newMentor.languages}
                onChange={(e) => setNewMentor(prev => ({ ...prev, languages: e.target.value }))}
                placeholder="np. pl, en"
                className="bg-background/50 border-gold/20"
              />
            </div>

            {/* Status switches */}
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <Switch
                  checked={newMentor.is_active}
                  onCheckedChange={(checked) => setNewMentor(prev => ({ ...prev, is_active: checked }))}
                />
                <Label className="cursor-pointer">Aktywny</Label>
              </div>
              <div className="flex items-center gap-3">
                <Switch
                  checked={newMentor.is_verified}
                  onCheckedChange={(checked) => setNewMentor(prev => ({ ...prev, is_verified: checked }))}
                />
                <Label className="cursor-pointer">Zweryfikowany</Label>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-2 pt-2">
              <Button 
                variant="outline" 
                onClick={() => setShowCreateDialog(false)} 
                className="flex-1"
                disabled={isCreating}
              >
                Anuluj
              </Button>
              <Button 
                variant="mystical" 
                onClick={handleCreateMentor} 
                className="flex-1"
                disabled={isCreating || !newMentor.user_id}
              >
                {isCreating ? (
                  <>
                    <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin mr-2" />
                    Tworzenie...
                  </>
                ) : (
                  <>
                    <UserPlus className="w-4 h-4 mr-2" />
                    Utwórz mentora
                  </>
                )}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
