import { useState, useEffect } from 'react';
import { ArrowLeft, MessageCircle, CheckCircle, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useLanguage } from '@/contexts/LanguageContext';
import { GUIDE_SPECIALIZATIONS, GUIDE_LANGUAGES, Language } from '@/data/guideSpecializations';
import { MentorProfile as MentorProfileType, MentorService, useMentorHub } from '@/hooks/useMentorHub';
import { BookingCalendar } from './BookingCalendar';
import { getLocalizedServiceName } from '@/utils/mentorServiceTranslation';

interface MentorProfileProps {
  mentor: MentorProfileType;
  onBack: () => void;
  onStartChat?: () => void;
}

export function MentorProfile({ mentor, onBack, onStartChat }: MentorProfileProps) {
  const { t, language } = useLanguage();
  const { fetchMentorServices, fetchMentorAvailability, services } = useMentorHub();
  const [showBooking, setShowBooking] = useState(false);
  const [selectedService, setSelectedService] = useState<MentorService | null>(null);

  useEffect(() => {
    fetchMentorServices(mentor.id);
    fetchMentorAvailability(mentor.id);
  }, [mentor.id, fetchMentorServices, fetchMentorAvailability]);

  const getSpecializationLabel = (specId: string) => {
    const spec = GUIDE_SPECIALIZATIONS.find(s => s.id === specId);
    if (!spec) return specId;
    return spec.labels[language as Language] || spec.labels.en;
  };

  const getSpecializationIcon = (specId: string) => {
    const spec = GUIDE_SPECIALIZATIONS.find(s => s.id === specId);
    return spec?.icon || '✨';
  };

  const getLanguageLabel = (langId: string) => {
    const lang = GUIDE_LANGUAGES.find(l => l.id === langId);
    return lang ? `${lang.flag} ${lang.labels[language as Language] || lang.labels.en}` : langId;
  };

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const getServiceTypeIcon = (type: string) => {
    switch (type) {
      case 'chat': return '💬';
      case 'tarot_reading': return '🔮';
      default: return '✨';
    }
  };

  const getServiceTypeName = (type: string) => {
    switch (type) {
      case 'chat': return t('mentor.chat');
      case 'tarot_reading': return t('mentor.tarotReading');
      default: return type;
    }
  };

  if (showBooking && selectedService) {
    return (
      <BookingCalendar
        mentor={mentor}
        service={selectedService}
        onBack={() => {
          setShowBooking(false);
          setSelectedService(null);
        }}
      />
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" onClick={onBack}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        
      </div>

      {/* Profile header */}
      <div className="flex flex-col items-center text-center space-y-4">
        <div className="relative">
          <Avatar className="h-24 w-24 border-4 border-primary/20">
            <AvatarImage src={mentor.avatar_url || undefined} alt={mentor.display_name} />
            <AvatarFallback className="bg-primary/10 text-primary text-2xl font-semibold">
              {getInitials(mentor.display_name)}
            </AvatarFallback>
          </Avatar>
          {mentor.is_verified && (
            <div className="absolute -bottom-1 -right-1 bg-primary rounded-full p-1">
              <CheckCircle className="h-5 w-5 text-primary-foreground" />
            </div>
          )}
        </div>

        <div>
          <h2 className="text-2xl font-bold">{mentor.display_name}</h2>
          {mentor.is_verified && (
            <Badge variant="secondary" className="mt-1">
              <CheckCircle className="h-3 w-3 mr-1" />
              {t('mentor.verified')}
            </Badge>
          )}
        </div>

        {/* Action buttons */}
        <div className="flex gap-3">
          <Button onClick={() => {
            if (services.length > 0) {
              setSelectedService(services[0]);
              setShowBooking(true);
            }
          }}>
            <Calendar className="h-4 w-4 mr-2" />
            {t('mentor.bookSession')}
          </Button>
          {onStartChat && (
            <Button variant="outline" onClick={onStartChat}>
              <MessageCircle className="h-4 w-4 mr-2" />
              {t('mentor.startChat')}
            </Button>
          )}
        </div>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="about" className="w-full">
        <TabsList className="w-full grid grid-cols-2">
          <TabsTrigger value="about">{t('mentor.about')}</TabsTrigger>
          <TabsTrigger value="pricing">{t('mentor.pricing')}</TabsTrigger>
        </TabsList>

        <TabsContent value="about" className="space-y-4 mt-4">
          {/* Bio */}
          {mentor.bio && (
            <Card>
              <CardContent className="pt-4">
                <p className="text-muted-foreground whitespace-pre-wrap">{mentor.bio}</p>
              </CardContent>
            </Card>
          )}

          {/* Specializations */}
          {mentor.specializations.length > 0 && (
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base">{t('mentor.specializations')}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {mentor.specializations.map(specId => (
                    <Badge key={specId} variant="secondary">
                      <span className="mr-1">{getSpecializationIcon(specId)}</span>
                      {getSpecializationLabel(specId)}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Languages */}
          {mentor.languages.length > 0 && (
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base">{t('mentor.languages')}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {mentor.languages.map(langId => (
                    <Badge key={langId} variant="outline">
                      {getLanguageLabel(langId)}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="pricing" className="space-y-3 mt-4">
          {services.length === 0 ? (
            <Card>
              <CardContent className="py-8 text-center text-muted-foreground">
                {t('mentor.noServices')}
              </CardContent>
            </Card>
          ) : (
            services.map(service => (
              <Card key={service.id} className="overflow-hidden">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-lg">{getServiceTypeIcon(service.service_type)}</span>
                        <h3 className="font-semibold">{getLocalizedServiceName(service.name, service.service_type, t)}</h3>
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">
                        {getServiceTypeName(service.service_type)} · {service.duration_minutes} {t('mentor.duration')}
                      </p>
                      {service.description && (
                        <p className="text-sm text-muted-foreground mt-2">{service.description}</p>
                      )}
                    </div>
                    <div className="text-right ml-4">
                      <p className="font-bold text-lg">{service.price_pln} zł</p>
                      <Button 
                        size="sm" 
                        className="mt-2"
                        onClick={() => {
                          setSelectedService(service);
                          setShowBooking(true);
                        }}
                      >
                        {t('mentor.selectService')}
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
