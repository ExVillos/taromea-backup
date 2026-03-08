import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useProfile } from '@/hooks/useProfile';
import { mentorDeckMap } from '@/data/deckStyles';

interface GuideContextType {
  selectedGuideId: string;
  setSelectedGuideId: (id: string) => void;
  currentDeckStyleId: string;
}

const GuideContext = createContext<GuideContextType | undefined>(undefined);

export function GuideProvider({ children }: { children: ReactNode }) {
  const { profile } = useProfile();
  const [selectedGuideId, setSelectedGuideId] = useState('modern_oracle');

  // Initialize from profile's favorite guide (DB field is favorite_guide_id, but Profile uses favorite_mentor_id for now)
  useEffect(() => {
    if (profile?.favorite_mentor_id) {
      setSelectedGuideId(profile.favorite_mentor_id);
    }
  }, [profile?.favorite_mentor_id]);

  // Get deck style ID based on selected guide (using existing map with mentor IDs)
  const currentDeckStyleId = mentorDeckMap[selectedGuideId] || 'rider-waite-smith';

  return (
    <GuideContext.Provider value={{ selectedGuideId, setSelectedGuideId, currentDeckStyleId }}>
      {children}
    </GuideContext.Provider>
  );
}

export function useGuide() {
  const context = useContext(GuideContext);
  if (context === undefined) {
    throw new Error('useGuide must be used within a GuideProvider');
  }
  return context;
}

// Backward compatibility aliases
export const MentorProvider = GuideProvider;
export const useMentor = useGuide;
export type MentorContextType = GuideContextType;
