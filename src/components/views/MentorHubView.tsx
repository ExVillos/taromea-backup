import React, { useState, memo } from 'react';
import { Users } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useMentorHub, MentorProfile } from '@/hooks/useMentorHub';
import { MentorCard } from '@/components/mentor/MentorCard';
import { MentorFilters } from '@/components/mentor/MentorFilters';
import { MentorProfile as MentorProfileView } from '@/components/mentor/MentorProfile';
import { useAuth } from '@/hooks/useAuth';
import { MentorListSkeleton } from '@/components/ui/inbox-skeleton';
import { PremiumGate } from '@/components/premium/PremiumGate';

interface MentorHubViewProps {
  onNavigateToMentorInbox?: (mentorUserId: string) => void;
  initialMentorId?: string;
  onClearInitialMentor?: () => void;
}

function MentorHubViewComponent({ onNavigateToMentorInbox, initialMentorId, onClearInitialMentor }: MentorHubViewProps) {
  const { t } = useLanguage();
  const { user } = useAuth();
  const { 
    mentors,
    filteredMentors, 
    loading, 
    filters, 
    setFilters,
  } = useMentorHub();
  
  const [selectedMentor, setSelectedMentor] = useState<MentorProfile | null>(null);

  // Synchronous auto-select: no useEffect gap before PremiumGate
  const autoSelectedMentor = React.useMemo(() => {
    if (initialMentorId && !loading && mentors.length > 0) {
      return mentors.find(m => m.user_id === initialMentorId) || null;
    }
    return null;
  }, [initialMentorId, loading, mentors]);

  const displayedMentor = selectedMentor || autoSelectedMentor;

  const handleStartChat = (mentor: MentorProfile) => {
    if (!user) return;
    
    // Navigate to inbox with mentor tab and mentorId
    if (onNavigateToMentorInbox) {
      onNavigateToMentorInbox(mentor.user_id);
    }
  };

  // Show loading when waiting for data to auto-select mentor
  if (initialMentorId && (loading || mentors.length === 0)) {
    return <div className="p-4"><MentorListSkeleton /></div>;
  }

  // Show mentor profile (synchronous — no render gap)
  if (displayedMentor) {
    return (
      <div className="p-4 pb-24">
        <MentorProfileView
          mentor={displayedMentor}
          onBack={() => {
            setSelectedMentor(null);
            onClearInitialMentor?.();
          }}
          onStartChat={() => handleStartChat(displayedMentor)}
        />
      </div>
    );
  }

  return (
    <PremiumGate feature="mentor_chat">
      <div className="p-4 space-y-6 flex-1">
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="mx-auto w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
            <Users className="h-6 w-6 text-primary" />
          </div>
          <h1 className="text-2xl font-bold">{t('mentor.title')}</h1>
          <p className="text-muted-foreground">{t('mentor.subtitle')}</p>
        </div>

        {/* Filters */}
        <MentorFilters filters={filters} onFiltersChange={setFilters} />

        {/* Results count */}
        {!loading && filteredMentors.length > 0 && (
          <p className="text-sm text-muted-foreground">
            {filteredMentors.length} {t('mentor.mentorCount')}
          </p>
        )}

        {/* Loading */}
        {loading && <MentorListSkeleton />}

        {/* Mentors list */}
        {!loading && filteredMentors.length > 0 && (
          <div className="space-y-3">
            {filteredMentors.map(mentor => (
              <MentorCard
                key={mentor.id}
                mentor={mentor}
                onClick={() => setSelectedMentor(mentor)}
              />
            ))}
          </div>
        )}

        {/* Empty state */}
        {!loading && filteredMentors.length === 0 && (
          <div className="text-center py-12 space-y-2">
            <Users className="h-12 w-12 mx-auto text-muted-foreground/50" />
            <h3 className="font-medium">{t('mentor.noMentors')}</h3>
            <p className="text-sm text-muted-foreground">{t('mentor.noMentorsDesc')}</p>
          </div>
        )}
      </div>
    </PremiumGate>
  );
}

export const MentorHubView = memo(MentorHubViewComponent);
