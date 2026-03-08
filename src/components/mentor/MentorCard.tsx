import { memo } from 'react';
import { MessageCircle, CheckCircle } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useLanguage } from '@/contexts/LanguageContext';
import { GUIDE_SPECIALIZATIONS, Language } from '@/data/guideSpecializations';
import { MentorProfile } from '@/hooks/useMentorHub';

interface MentorCardProps {
  mentor: MentorProfile;
  onClick: () => void;
}

function MentorCardComponent({ mentor, onClick }: MentorCardProps) {
  const { language } = useLanguage();

  const getSpecializationLabel = (specId: string) => {
    const spec = GUIDE_SPECIALIZATIONS.find(s => s.id === specId);
    if (!spec) return specId;
    return spec.labels[language as Language] || spec.labels.en;
  };

  const getSpecializationIcon = (specId: string) => {
    const spec = GUIDE_SPECIALIZATIONS.find(s => s.id === specId);
    return spec?.icon || '✨';
  };

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <Card 
      className="cursor-pointer transition-all duration-300 hover:shadow-lg hover:scale-[1.02] bg-card/80 backdrop-blur-sm border-border/50"
      onClick={onClick}
    >
      <CardContent className="p-4">
        <div className="flex items-start gap-4">
          {/* Avatar */}
          <div className="relative">
            <Avatar className="h-16 w-16 border-2 border-primary/20">
              <AvatarImage src={mentor.avatar_url || undefined} alt={mentor.display_name} />
              <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                {getInitials(mentor.display_name)}
              </AvatarFallback>
            </Avatar>
            {mentor.is_verified && (
              <div className="absolute -bottom-1 -right-1 bg-primary rounded-full p-0.5">
                <CheckCircle className="h-4 w-4 text-primary-foreground" />
              </div>
            )}
          </div>

          {/* Info */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <h3 className="font-semibold text-foreground truncate">
                {mentor.display_name}
              </h3>
            </div>


            {/* Short description */}
            {mentor.short_description && (
              <p className="text-sm text-muted-foreground mt-2 line-clamp-2">
                {mentor.short_description}
              </p>
            )}

            {/* Specializations */}
            {mentor.specializations.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mt-3">
                {mentor.specializations.slice(0, 3).map(specId => (
                  <Badge 
                    key={specId} 
                    variant="secondary"
                    className="text-xs px-2 py-0.5"
                  >
                    <span className="mr-1">{getSpecializationIcon(specId)}</span>
                    {getSpecializationLabel(specId)}
                  </Badge>
                ))}
                {mentor.specializations.length > 3 && (
                  <Badge variant="outline" className="text-xs px-2 py-0.5">
                    +{mentor.specializations.length - 3}
                  </Badge>
                )}
              </div>
            )}
          </div>

          {/* Action hint */}
          <div className="flex-shrink-0">
            <MessageCircle className="h-5 w-5 text-muted-foreground" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export const MentorCard = memo(MentorCardComponent);