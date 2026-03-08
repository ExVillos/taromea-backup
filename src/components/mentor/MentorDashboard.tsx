import { useState, useEffect } from 'react';
import { PageHeader } from '@/components/PageHeader';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { 
  User, 
  Briefcase, 
  Calendar, 
  Clock, 
  Plus, 
  Trash2,
  Edit,
  Save,
  Loader2,
  Check,
  X,
  AlertCircle,
  ChevronRight,
  MessageSquare
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/contexts/LanguageContext';
import { useMentorDashboard } from '@/hooks/useMentorDashboard';
import { GUIDE_SPECIALIZATIONS, GUIDE_LANGUAGES, Language } from '@/data/guideSpecializations';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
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
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { UserAvatar } from '@/components/UserAvatar';
import { UserProfileDialog } from '@/components/profile/UserProfileDialog';
import { useAuth } from '@/hooks/useAuth';
interface MentorDashboardProps {
  onBack: () => void;
  initialTab?: 'profile' | 'services' | 'schedule' | 'bookings';
  onNavigateToInbox?: (userId: string) => void;
}

export function MentorDashboard({ onBack, initialTab = 'profile', onNavigateToInbox }: MentorDashboardProps) {
  const { language, t } = useLanguage();
  const { user } = useAuth();
  const {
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
  } = useMentorDashboard();

  const [activeTab, setActiveTab] = useState(initialTab);
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isTogglingStatus, setIsTogglingStatus] = useState(false);
  
  // Profile form state
  
  const [bio, setBio] = useState('');
  const [shortDescription, setShortDescription] = useState('');
  const [selectedSpecs, setSelectedSpecs] = useState<string[]>([]);
  const [selectedLangs, setSelectedLangs] = useState<string[]>([]);

  // Currency mapping based on language
  const getCurrencyForLanguage = (lang: string): string => {
    const currencyMap: Record<string, string> = {
      pl: 'PLN',
      en: 'USD',
      de: 'EUR',
      fr: 'EUR',
      es: 'EUR',
      it: 'EUR',
      pt: 'EUR',
      nl: 'EUR',
      ru: 'RUB',
      uk: 'UAH',
      sv: 'SEK',
      no: 'NOK',
    };
    return currencyMap[lang] || 'EUR';
  };

  // New service form state
  const [showAddService, setShowAddService] = useState(false);
  const [newService, setNewService] = useState({
    name: '',
    description: '',
    service_type: 'chat',
    duration_minutes: 30,
    price_pln: 79,
    currency: getCurrencyForLanguage(language),
  });

  // Weekly schedule state
  const [weeklySchedule, setWeeklySchedule] = useState([
    { dayIndex: 1, enabled: false, startTime: '09:00', endTime: '17:00' }, // Poniedziałek
    { dayIndex: 2, enabled: false, startTime: '09:00', endTime: '17:00' }, // Wtorek
    { dayIndex: 3, enabled: false, startTime: '09:00', endTime: '17:00' }, // Środa
    { dayIndex: 4, enabled: false, startTime: '09:00', endTime: '17:00' }, // Czwartek
    { dayIndex: 5, enabled: false, startTime: '09:00', endTime: '17:00' }, // Piątek
    { dayIndex: 6, enabled: false, startTime: '09:00', endTime: '17:00' }, // Sobota
    { dayIndex: 0, enabled: false, startTime: '09:00', endTime: '17:00' }, // Niedziela
  ]);
  const [savingSchedule, setSavingSchedule] = useState(false);

  // Booking action state
  const [selectedBooking, setSelectedBooking] = useState<string | null>(null);
  const [showBookingAction, setShowBookingAction] = useState<'confirm' | 'cancel' | null>(null);
  
  // Booking detail view state
  const [viewingBooking, setViewingBooking] = useState<typeof bookings[0] | null>(null);
  const [showUserProfile, setShowUserProfile] = useState<string | null>(null);

  // Day names helper
  const getDayName = (dayIndex: number): string => {
    const dayKeys = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
    return t(`mentorDashboard.${dayKeys[dayIndex]}`);
  };

  useEffect(() => {
    fetchMentorData();
  }, [fetchMentorData]);

  // Sync weekly schedule with availability from database
  useEffect(() => {
    if (availability.length > 0) {
      setWeeklySchedule(prev => prev.map(day => {
        const existing = availability.find(a => a.day_of_week === day.dayIndex);
        if (existing) {
          return {
            ...day,
            enabled: true,
            startTime: existing.start_time,
            endTime: existing.end_time,
          };
        }
        return { ...day, enabled: false };
      }));
    } else {
      // Reset to defaults when no availability
      setWeeklySchedule([
        { dayIndex: 1, enabled: false, startTime: '09:00', endTime: '17:00' },
        { dayIndex: 2, enabled: false, startTime: '09:00', endTime: '17:00' },
        { dayIndex: 3, enabled: false, startTime: '09:00', endTime: '17:00' },
        { dayIndex: 4, enabled: false, startTime: '09:00', endTime: '17:00' },
        { dayIndex: 5, enabled: false, startTime: '09:00', endTime: '17:00' },
        { dayIndex: 6, enabled: false, startTime: '09:00', endTime: '17:00' },
        { dayIndex: 0, enabled: false, startTime: '09:00', endTime: '17:00' },
      ]);
    }
  }, [availability]);

  useEffect(() => {
    if (profile) {
      setBio(profile.bio || '');
      setShortDescription(profile.short_description || '');
      setSelectedSpecs(profile.specializations || []);
      setSelectedLangs(profile.languages || []);
    }
  }, [profile]);

  const handleSaveProfile = async () => {
    setIsSaving(true);
    await updateProfile({
      bio,
      short_description: shortDescription,
      specializations: selectedSpecs,
      languages: selectedLangs,
    });
    setIsSaving(false);
    setIsEditing(false);
  };

  const handleToggleActiveStatus = async () => {
    if (!profile) return;
    setIsTogglingStatus(true);
    await updateProfile({ is_active: !profile.is_active });
    setIsTogglingStatus(false);
  };

  // Helper to update a single day in the schedule
  const updateDaySchedule = (index: number, field: string, value: any) => {
    setWeeklySchedule(prev => prev.map((day, i) => 
      i === index ? { ...day, [field]: value } : day
    ));
  };

  // Save the entire weekly schedule
  const handleSaveSchedule = async () => {
    setSavingSchedule(true);
    try {
      // Delete all existing availability slots
      for (const slot of availability) {
        await deleteAvailability(slot.id);
      }
      // Add only enabled days
      for (const day of weeklySchedule) {
        if (day.enabled) {
          await addAvailability({
            day_of_week: day.dayIndex,
            start_time: day.startTime,
            end_time: day.endTime,
          });
        }
      }
    } finally {
      setSavingSchedule(false);
    }
  };

  const handleAddService = async () => {
    await addService(newService);
    setShowAddService(false);
    setNewService({
      name: '',
      description: '',
      service_type: 'chat',
      duration_minutes: 30,
      price_pln: 79,
      currency: getCurrencyForLanguage(language),
    });
  };

  const handleConfirmBooking = async () => {
    if (selectedBooking) {
      await confirmBooking(selectedBooking);
      setSelectedBooking(null);
      setShowBookingAction(null);
    }
  };

  const handleCancelBooking = async () => {
    if (selectedBooking) {
      await cancelBooking(selectedBooking);
      setSelectedBooking(null);
      setShowBookingAction(null);
    }
  };

  const toggleSpec = (specId: string) => {
    setSelectedSpecs(prev => 
      prev.includes(specId) 
        ? prev.filter(s => s !== specId)
        : [...prev, specId]
    );
  };

  const toggleLang = (langId: string) => {
    setSelectedLangs(prev => 
      prev.includes(langId) 
        ? prev.filter(l => l !== langId)
        : [...prev, langId]
    );
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-gold" />
      </div>
    );
  }

  // Not a mentor and not an admin
  if (!isMentor && !isAdmin) {
    return (
      <div className="min-h-screen pb-24">
        <PageHeader title={t('mentorDashboard.title')} onBack={onBack} />
        <div className="flex flex-col items-center justify-center px-4 py-12 text-center">
          <AlertCircle className="w-16 h-16 text-muted-foreground mb-4" />
          <h2 className="text-xl font-display text-foreground mb-2">{t('mentorDashboard.notMentor')}</h2>
          <p className="text-muted-foreground">{t('mentorDashboard.notMentorDesc')}</p>
        </div>
      </div>
    );
  }

  // Admin without mentor profile - show info with option to create
  const showAdminNoProfileMessage = isAdmin && !profile;

  const pendingBookings = bookings.filter(b => b.status === 'pending');
  const confirmedBookings = bookings.filter(b => b.status === 'confirmed');

  return (
    <div className="min-h-screen pb-24">
      <PageHeader title={t('mentorDashboard.title')} onBack={onBack} />
      
      <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as 'profile' | 'services' | 'schedule' | 'bookings')} className="px-4">
        <TabsList className="w-full grid grid-cols-4 mb-4">
          <TabsTrigger value="profile" className="text-xs">
            <User className="w-4 h-4 mr-1" />
            {t('mentorDashboard.profile')}
          </TabsTrigger>
          <TabsTrigger value="services" className="text-xs">
            <Briefcase className="w-4 h-4 mr-1" />
            {t('mentorDashboard.services')}
          </TabsTrigger>
          <TabsTrigger value="schedule" className="text-xs">
            <Calendar className="w-4 h-4 mr-1" />
            {t('mentorDashboard.schedule')}
          </TabsTrigger>
          <TabsTrigger value="bookings" className="text-xs relative">
            <Clock className="w-4 h-4 mr-1" />
            {t('mentorDashboard.bookings')}
            {pendingBookings.length > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-gold text-background text-xs rounded-full flex items-center justify-center">
                {pendingBookings.length}
              </span>
            )}
          </TabsTrigger>
        </TabsList>

        {/* Profile Tab */}
        <TabsContent value="profile">
          <div className="space-y-6">
              {/* Admin without profile message */}
              {showAdminNoProfileMessage && (
                <Card className="bg-amber-500/10 border-amber-500/20">
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      <AlertCircle className="w-5 h-5 text-amber-500 mt-0.5" />
                      <div>
                        <h4 className="font-medium text-foreground">{t('mentorDashboard.adminNoProfile')}</h4>
                        <p className="text-sm text-muted-foreground mt-1">{t('mentorDashboard.adminNoProfileDesc')}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Active Status Toggle */}
              <Card className={cn(
                "border",
                profile?.is_active ? "bg-emerald-500/10 border-emerald-500/20" : "bg-amber-500/10 border-amber-500/20"
              )}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <h4 className="font-medium text-foreground">{t('mentorDashboard.activeStatus')}</h4>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {profile?.is_active ? t('mentorDashboard.activeStatusDesc') : t('mentorDashboard.inactiveStatusDesc')}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      {isTogglingStatus && <Loader2 className="w-4 h-4 animate-spin" />}
                      <Switch
                        checked={profile?.is_active ?? false}
                        onCheckedChange={handleToggleActiveStatus}
                        disabled={isTogglingStatus}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Profile form */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-display text-muted-foreground uppercase tracking-wider">
                    {t('mentorDashboard.profile')}
                  </h3>
                  {isEditing ? (
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" onClick={() => setIsEditing(false)}>
                        <X className="w-4 h-4 mr-1" />
                        {t('mentorDashboard.cancel')}
                      </Button>
                      <Button size="sm" onClick={handleSaveProfile} disabled={isSaving}>
                        {isSaving ? <Loader2 className="w-4 h-4 mr-1 animate-spin" /> : <Save className="w-4 h-4 mr-1" />}
                        {t('mentorDashboard.save')}
                      </Button>
                    </div>
                  ) : (
                    <Button size="sm" variant="outline" onClick={() => setIsEditing(true)}>
                      <Edit className="w-4 h-4 mr-1" />
                      {t('mentorDashboard.edit')}
                    </Button>
                  )}
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="text-xs text-muted-foreground">{t('mentorDashboard.shortDesc')}</label>
                    <Input
                      value={shortDescription}
                      onChange={(e) => setShortDescription(e.target.value)}
                      disabled={!isEditing}
                      className="bg-card/50 border-gold/20 mt-1"
                    />
                  </div>

                  <div>
                    <label className="text-xs text-muted-foreground">{t('mentorDashboard.bio')}</label>
                    <Textarea
                      value={bio}
                      onChange={(e) => setBio(e.target.value)}
                      disabled={!isEditing}
                      className="bg-card/50 border-gold/20 mt-1 min-h-[100px]"
                    />
                  </div>

                  <div>
                    <label className="text-xs text-muted-foreground">{t('mentorDashboard.specializations')}</label>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {GUIDE_SPECIALIZATIONS.map(spec => (
                        <Badge
                          key={spec.id}
                          variant={selectedSpecs.includes(spec.id) ? 'default' : 'outline'}
                          className={cn(
                            'cursor-pointer',
                            !isEditing && 'pointer-events-none',
                            selectedSpecs.includes(spec.id) && 'bg-gold text-background'
                          )}
                          onClick={() => isEditing && toggleSpec(spec.id)}
                        >
                          {spec.icon} {spec.labels[language as Language] || spec.labels.en}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="text-xs text-muted-foreground">{t('mentorDashboard.languages')}</label>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {GUIDE_LANGUAGES.map(lang => (
                        <Badge
                          key={lang.id}
                          variant={selectedLangs.includes(lang.id) ? 'default' : 'outline'}
                          className={cn(
                            'cursor-pointer',
                            !isEditing && 'pointer-events-none',
                            selectedLangs.includes(lang.id) && 'bg-gold text-background'
                          )}
                          onClick={() => isEditing && toggleLang(lang.id)}
                        >
                          {lang.flag} {lang.labels[language as Language] || lang.labels.en}
                        </Badge>
                      ))}
                    </div>
                </div>
              </div>
            </div>
          </div>
        </TabsContent>

        {/* Services Tab */}
        <TabsContent value="services">
          <div className="space-y-4">
              <Button
                onClick={() => setShowAddService(true)}
                variant="outline"
                className="w-full border-gold/20"
              >
                <Plus className="w-4 h-4 mr-2" />
                {t('mentorDashboard.addService')}
              </Button>

              {showAddService && (
                <Card className="bg-card/50 border-gold/20">
                  <CardContent className="p-4 space-y-3">
                    <Input
                      placeholder={t('mentorDashboard.serviceName')}
                      value={newService.name}
                      onChange={(e) => setNewService({...newService, name: e.target.value})}
                      className="bg-transparent border-gold/20"
                    />
                    <Textarea
                      placeholder={t('mentorDashboard.serviceDesc')}
                      value={newService.description}
                      onChange={(e) => setNewService({...newService, description: e.target.value})}
                      className="bg-transparent border-gold/20"
                    />
                    <div className="grid grid-cols-2 gap-2">
                      <Select 
                        value={newService.service_type}
                        onValueChange={(v) => setNewService({...newService, service_type: v})}
                      >
                        <SelectTrigger className="bg-transparent border-gold/20">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="chat">💬 Chat</SelectItem>
                          <SelectItem value="tarot_reading">🔮 Tarot</SelectItem>
                        </SelectContent>
                      </Select>
                      <Input
                        type="number"
                        placeholder={t('mentorDashboard.duration')}
                        value={newService.duration_minutes}
                        onChange={(e) => setNewService({...newService, duration_minutes: parseInt(e.target.value)})}
                        className="bg-transparent border-gold/20"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <Input
                        type="number"
                        placeholder={t('mentorDashboard.price')}
                        value={newService.price_pln}
                        onChange={(e) => setNewService({...newService, price_pln: parseInt(e.target.value)})}
                        className="bg-transparent border-gold/20"
                      />
                      <Select 
                        value={newService.currency}
                        onValueChange={(v) => setNewService({...newService, currency: v})}
                      >
                        <SelectTrigger className="bg-transparent border-gold/20">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="PLN">PLN (zł)</SelectItem>
                          <SelectItem value="EUR">EUR (€)</SelectItem>
                          <SelectItem value="USD">USD ($)</SelectItem>
                          <SelectItem value="GBP">GBP (£)</SelectItem>
                          <SelectItem value="RUB">RUB (₽)</SelectItem>
                          <SelectItem value="UAH">UAH (₴)</SelectItem>
                          <SelectItem value="SEK">SEK (kr)</SelectItem>
                          <SelectItem value="NOK">NOK (kr)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" onClick={() => setShowAddService(false)}>
                        {t('mentorDashboard.cancel')}
                      </Button>
                      <Button size="sm" onClick={handleAddService}>
                        <Plus className="w-4 h-4 mr-1" />
                        {t('mentorDashboard.addService')}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )}

              {services.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  {t('mentorDashboard.noServices')}
                </div>
              ) : (
                services.map(service => (
                  <Card key={service.id} className="bg-card/50 border-gold/10">
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between">
                        <div>
                          <h4 className="font-medium text-foreground">{service.name}</h4>
                          <p className="text-sm text-muted-foreground">{service.description}</p>
                          <div className="flex items-center gap-3 mt-2 text-sm">
                            <span>{service.duration_minutes} min</span>
                            <span className="text-gold font-medium">{service.price_pln} PLN</span>
                          </div>
                        </div>
                        <Button
                          size="icon"
                          variant="ghost"
                          className="text-red-400 hover:text-red-300"
                          onClick={() => deleteService(service.id)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
        </TabsContent>

        {/* Schedule Tab */}
        <TabsContent value="schedule">
          <div className="space-y-4">
            <h3 className="text-sm font-display text-muted-foreground uppercase tracking-wider">
              {t('mentorDashboard.weeklySchedule')}
            </h3>
            
            <div className="space-y-2">
              {weeklySchedule.map((day, index) => (
                <div 
                  key={day.dayIndex} 
                  className="flex items-center gap-4 p-3 bg-card/50 rounded-lg border border-gold/10"
                >
                  <Checkbox
                    checked={day.enabled}
                    onCheckedChange={(checked) => updateDaySchedule(index, 'enabled', checked)}
                  />
                  <span className="w-28 font-medium text-foreground">
                    {getDayName(day.dayIndex)}
                  </span>
                  <Input
                    type="time"
                    value={day.startTime}
                    onChange={(e) => updateDaySchedule(index, 'startTime', e.target.value)}
                    disabled={!day.enabled}
                    className={cn(
                      "w-28 bg-transparent border-gold/20",
                      !day.enabled && "opacity-50"
                    )}
                  />
                  <span className="text-muted-foreground">-</span>
                  <Input
                    type="time"
                    value={day.endTime}
                    onChange={(e) => updateDaySchedule(index, 'endTime', e.target.value)}
                    disabled={!day.enabled}
                    className={cn(
                      "w-28 bg-transparent border-gold/20",
                      !day.enabled && "opacity-50"
                    )}
                  />
                </div>
              ))}
            </div>

            <Button 
              onClick={handleSaveSchedule} 
              disabled={savingSchedule}
              className="w-full"
            >
              {savingSchedule ? (
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              ) : (
                <Save className="w-4 h-4 mr-2" />
              )}
              {t('mentorDashboard.saveSchedule')}
            </Button>
          </div>
        </TabsContent>

        {/* Bookings Tab */}
        <TabsContent value="bookings">
          <div className="space-y-6">
              {/* Pending bookings */}
              <div>
                <h3 className="text-sm font-display text-amber-500 uppercase tracking-wider mb-3">
                  {t('mentorDashboard.pendingBookings')} ({pendingBookings.length})
                </h3>
                {pendingBookings.length === 0 ? (
                  <p className="text-sm text-muted-foreground">{t('mentorDashboard.noBookings')}</p>
                ) : (
                  <div className="space-y-2">
                    {pendingBookings.map(booking => (
                      <Card 
                        key={booking.id} 
                        className="bg-card/50 border-amber-500/20 cursor-pointer hover:bg-card/70 transition-colors"
                        onClick={() => setViewingBooking(booking)}
                      >
                        <CardContent className="p-4">
                          <div className="flex items-center gap-3">
                            <UserAvatar 
                              avatarUrl={booking.user_avatar_url || undefined}
                              displayName={booking.user_display_name || t('mentorDashboard.unknownUser')}
                              size="sm"
                            />
                            <div className="flex-1 min-w-0">
                              <p className="font-medium truncate">{booking.user_display_name || t('mentorDashboard.unknownUser')}</p>
                              <p className="text-sm text-muted-foreground">{booking.service?.name}</p>
                              <p className="text-xs text-muted-foreground">
                                {new Date(booking.scheduled_at).toLocaleDateString(language)} - {new Date(booking.scheduled_at).toLocaleTimeString(language, { hour: '2-digit', minute: '2-digit' })}
                              </p>
                            </div>
                            <div className="flex gap-2" onClick={(e) => e.stopPropagation()}>
                              <Button
                                size="sm"
                                onClick={() => {
                                  setSelectedBooking(booking.id);
                                  setShowBookingAction('confirm');
                                }}
                              >
                                <Check className="w-4 h-4" />
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                className="border-red-500/30 text-red-400"
                                onClick={() => {
                                  setSelectedBooking(booking.id);
                                  setShowBookingAction('cancel');
                                }}
                              >
                                <X className="w-4 h-4" />
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </div>

              {/* Confirmed bookings */}
              <div>
                <h3 className="text-sm font-display text-emerald-500 uppercase tracking-wider mb-3">
                  {t('mentorDashboard.confirmedBookings')} ({confirmedBookings.length})
                </h3>
                {confirmedBookings.length === 0 ? (
                  <p className="text-sm text-muted-foreground">{t('mentorDashboard.noBookings')}</p>
                ) : (
                  <div className="space-y-2">
                    {confirmedBookings.map(booking => (
                      <Card 
                        key={booking.id} 
                        className="bg-card/50 border-emerald-500/20 cursor-pointer hover:bg-card/70 transition-colors"
                        onClick={() => setViewingBooking(booking)}
                      >
                        <CardContent className="p-4">
                          <div className="flex items-center gap-3">
                            <UserAvatar 
                              avatarUrl={booking.user_avatar_url || undefined}
                              displayName={booking.user_display_name || t('mentorDashboard.unknownUser')}
                              size="sm"
                            />
                            <div className="flex-1 min-w-0">
                              <p className="font-medium truncate">{booking.user_display_name || t('mentorDashboard.unknownUser')}</p>
                              <p className="text-sm text-muted-foreground">{booking.service?.name}</p>
                              <p className="text-xs text-muted-foreground">
                                {new Date(booking.scheduled_at).toLocaleDateString(language)} - {new Date(booking.scheduled_at).toLocaleTimeString(language, { hour: '2-digit', minute: '2-digit' })}
                              </p>
                            </div>
                            <Badge variant="outline" className="text-emerald-500 border-emerald-500/30">
                              ✓
                            </Badge>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </div>
            </div>
        </TabsContent>
      </Tabs>

      {/* Booking action dialog */}
      <AlertDialog open={showBookingAction !== null} onOpenChange={() => setShowBookingAction(null)}>
        <AlertDialogContent className="bg-card border-gold/20">
          <AlertDialogHeader>
            <AlertDialogTitle>
              {showBookingAction === 'confirm' ? t('mentorDashboard.confirmBooking') : t('mentorDashboard.cancelBooking')}
            </AlertDialogTitle>
            <AlertDialogDescription>
              {showBookingAction === 'confirm' 
                ? 'Czy na pewno chcesz potwierdzić tę rezerwację?' 
                : 'Czy na pewno chcesz anulować tę rezerwację?'}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="border-gold/20">{t('mentorDashboard.cancel')}</AlertDialogCancel>
            <AlertDialogAction 
              onClick={showBookingAction === 'confirm' ? handleConfirmBooking : handleCancelBooking}
              className={showBookingAction === 'confirm' ? 'bg-emerald-500 hover:bg-emerald-600' : 'bg-red-500 hover:bg-red-600'}
            >
              {showBookingAction === 'confirm' ? t('mentorDashboard.confirmBooking') : t('mentorDashboard.cancelBooking')}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Booking detail dialog */}
      <Dialog open={viewingBooking !== null} onOpenChange={() => setViewingBooking(null)}>
        <DialogContent className="bg-card border-gold/20">
          <DialogHeader>
            <DialogTitle>{t('mentorDashboard.bookingDetails')}</DialogTitle>
          </DialogHeader>
          
          {viewingBooking && (
            <div className="space-y-4">
              {/* User section - clickable to view profile */}
              <div 
                className="flex items-center gap-3 p-3 rounded-lg bg-background/50 cursor-pointer hover:bg-background/70 transition-colors"
                onClick={() => setShowUserProfile(viewingBooking.user_id)}
              >
                <UserAvatar 
                  avatarUrl={viewingBooking.user_avatar_url || undefined}
                  displayName={viewingBooking.user_display_name || t('mentorDashboard.unknownUser')}
                  size="md"
                />
                <div className="flex-1">
                  <p className="font-medium">{viewingBooking.user_display_name || t('mentorDashboard.unknownUser')}</p>
                  <p className="text-xs text-muted-foreground">{t('mentorDashboard.clickToViewProfile')}</p>
                </div>
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
              </div>
              
              {/* Date and time */}
              <div className="flex items-center gap-2 text-sm">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <span>
                  {new Date(viewingBooking.scheduled_at).toLocaleDateString(language)} - {new Date(viewingBooking.scheduled_at).toLocaleTimeString(language, { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
              
              {/* Service */}
              {viewingBooking.service && (
                <div className="flex items-center gap-2 text-sm">
                  <Briefcase className="h-4 w-4 text-muted-foreground" />
                  <span>{viewingBooking.service.name}</span>
                  <Badge variant="outline">{viewingBooking.duration_minutes} min</Badge>
                </div>
              )}
              
              {/* Price */}
              {viewingBooking.price_pln && (
                <div className="flex items-center gap-2 text-sm">
                  <span className="font-medium">{viewingBooking.price_pln} PLN</span>
                </div>
              )}
              
              {/* Notes/Description */}
              {viewingBooking.notes && (
                <div className="p-3 rounded-lg bg-muted/50">
                  <p className="text-xs text-muted-foreground mb-1">{t('mentorDashboard.notes')}</p>
                  <p className="text-sm">{viewingBooking.notes}</p>
                </div>
              )}
              
              {/* Send message button */}
              <Button 
                className="w-full"
                onClick={() => {
                  setViewingBooking(null);
                  if (onNavigateToInbox) {
                    onNavigateToInbox(viewingBooking.user_id);
                  }
                }}
              >
                <MessageSquare className="h-4 w-4 mr-2" />
                {t('mentorDashboard.sendMessage')}
              </Button>
              
              {/* Booking action buttons */}
              {viewingBooking.status === 'pending' && (
                <div className="flex gap-2">
                  <Button 
                    className="flex-1 bg-emerald-500 hover:bg-emerald-600"
                    onClick={() => {
                      setSelectedBooking(viewingBooking.id);
                      setShowBookingAction('confirm');
                    }}
                  >
                    <Check className="h-4 w-4 mr-1" />
                    {t('mentorDashboard.confirmBooking')}
                  </Button>
                  <Button 
                    variant="outline"
                    className="flex-1 border-red-500/30 text-red-400"
                    onClick={() => {
                      setSelectedBooking(viewingBooking.id);
                      setShowBookingAction('cancel');
                    }}
                  >
                    <X className="h-4 w-4 mr-1" />
                    {t('mentorDashboard.cancelBooking')}
                  </Button>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* User profile dialog */}
      <UserProfileDialog
        userId={showUserProfile}
        open={showUserProfile !== null}
        onOpenChange={(open) => {
          if (!open) setShowUserProfile(null);
        }}
        onSendMessage={(userId) => {
          setShowUserProfile(null);
          setViewingBooking(null);
          if (onNavigateToInbox) {
            onNavigateToInbox(userId);
          }
        }}
        currentUser={user}
      />
    </div>
  );
}
