import React, { createContext, useContext, useState, useCallback, useEffect, useRef, ReactNode } from 'react';
import { Spread } from '@/data/spreads';
import { JournalEntry } from '@/types/journal';

type TabId = 'home' | 'learn' | 'chat' | 'mentor-chat' | 'journal';

// URL Hash mapping for tabs
const TAB_HASH_MAP: Record<TabId, string> = {
  'home': '',
  'learn': 'learn',
  'chat': 'chat',
  'mentor-chat': 'mentors',
  'journal': 'journal'
};

const HASH_TAB_MAP: Record<string, TabId> = {
  '': 'home',
  'learn': 'learn',
  'chat': 'chat',
  'mentors': 'mentor-chat',
  'journal': 'journal'
};

// Subview hash mapping
const SUBVIEW_HASHES: Record<string, string> = {
  settings: 'settings',
  profile: 'profile',
  admin: 'admin',
  horoscope: 'horoscope',
  moonPhase: 'moon',
  communitySpreads: 'community',
  cardOfTheDay: 'card-of-day',
  selfReading: 'self-reading',
  loveMatch: 'love-match',
};

const HASH_SUBVIEW_MAP: Record<string, string> = {};
for (const [key, hash] of Object.entries(SUBVIEW_HASHES)) {
  HASH_SUBVIEW_MAP[hash] = key;
}

// SessionStorage key for subview state
const NAV_STORAGE_KEY = 'taromea_nav_state';

interface PersistedNavState {
  activeTab?: TabId;
  selectedSpread?: Spread | null;
  showSettings?: boolean;
  showProfile?: boolean;
  showAdminPanel?: boolean;
  showCardOfTheDay?: boolean;
  showSelfReading?: boolean;
  showCommunitySpreads?: boolean;
  showMoonPhase?: boolean;
  showHoroscope?: boolean;
  showLoveMatch?: boolean;
  showNotifications?: boolean;
  pendingEducationContentId?: string;
  initialProfileSubView?: 'profile' | 'inbox' | 'mentor-panel';
  initialMentorTab?: 'profile' | 'services' | 'schedule' | 'bookings';
  initialMentorIdForInbox?: string;
  initialMentorIdForProfile?: string;
  initialMessageId?: string;
}

function getHashParts(): { tab: TabId; subview: string | null } {
  if (typeof window === 'undefined') return { tab: 'home', subview: null };
  const hash = window.location.hash.replace('#', '').split('/')[0];
  
  // Check if it's a subview hash
  if (HASH_SUBVIEW_MAP[hash]) {
    return { tab: 'home', subview: HASH_SUBVIEW_MAP[hash] };
  }
  
  return { tab: HASH_TAB_MAP[hash] || 'home', subview: null };
}

function saveSubviewState(state: PersistedNavState) {
  try {
    sessionStorage.setItem(NAV_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage errors
  }
}

function loadSubviewState(): PersistedNavState | null {
  try {
    const saved = sessionStorage.getItem(NAV_STORAGE_KEY);
    return saved ? JSON.parse(saved) : null;
  } catch {
    return null;
  }
}

function clearSubviewState() {
  try {
    sessionStorage.removeItem(NAV_STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}

function applySubviewFromHash(subviewKey: string): Partial<NavigationState> {
  const base: Partial<NavigationState> = {
    showSettings: false,
    showProfile: false,
    showAdminPanel: false,
    showCardOfTheDay: false,
    showSelfReading: false,
    showCommunitySpreads: false,
    showMoonPhase: false,
    showHoroscope: false,
    showLoveMatch: false,
  };
  switch (subviewKey) {
    case 'settings': return { ...base, showSettings: true };
    case 'profile': return { ...base, showProfile: true };
    case 'admin': return { ...base, showAdminPanel: true };
    case 'horoscope': return { ...base, showHoroscope: true };
    case 'moonPhase': return { ...base, showMoonPhase: true };
    case 'communitySpreads': return { ...base, showCommunitySpreads: true };
    case 'cardOfTheDay': return { ...base, showCardOfTheDay: true };
    case 'selfReading': return { ...base, showSelfReading: true };
    case 'loveMatch': return { ...base, showLoveMatch: true };
    default: return base;
  }
}

function getInitialState(): NavigationState {
  const savedSubviews = loadSubviewState();
  const { tab, subview } = getHashParts();
  
  const subviewState = subview ? applySubviewFromHash(subview) : {};
  
  // Priority: URL hash > sessionStorage > 'home'
  const initialTab = (tab !== 'home' || window.location.hash) ? tab : (savedSubviews?.activeTab || 'home');
  
  return {
    activeTab: initialTab,
    selectedSpread: savedSubviews?.selectedSpread || null,
    showCardOfTheDay: savedSubviews?.showCardOfTheDay || false,
    showSelfReading: savedSubviews?.showSelfReading || false,
    showAdminPanel: savedSubviews?.showAdminPanel || false,
    showSettings: savedSubviews?.showSettings || false,
    showProfile: savedSubviews?.showProfile || false,
    showNotifications: savedSubviews?.showNotifications || false,
    showGuideSelector: false,
    showCommunitySpreads: savedSubviews?.showCommunitySpreads || false,
    showMoonPhase: savedSubviews?.showMoonPhase || false,
    showHoroscope: savedSubviews?.showHoroscope || false,
    showLoveMatch: savedSubviews?.showLoveMatch || false,
    pendingEducationContentId: savedSubviews?.pendingEducationContentId,
    learnViewKey: 0,
    initialProfileSubView: savedSubviews?.initialProfileSubView,
    initialMessageId: savedSubviews?.initialMessageId,
    initialMentorIdForInbox: savedSubviews?.initialMentorIdForInbox,
    initialMentorIdForProfile: savedSubviews?.initialMentorIdForProfile,
    initialMentorTab: savedSubviews?.initialMentorTab,
    continueConversation: null,
    ...subviewState,
  };
}

interface NavigationState {
  activeTab: TabId;
  selectedSpread: Spread | null;
  showCardOfTheDay: boolean;
  showSelfReading: boolean;
  showAdminPanel: boolean;
  showSettings: boolean;
  showProfile: boolean;
  showNotifications: boolean;
  showGuideSelector: boolean;
  showCommunitySpreads: boolean;
  showMoonPhase: boolean;
  showHoroscope: boolean;
  showLoveMatch: boolean;
  pendingEducationContentId: string | undefined;
  learnViewKey: number;
  initialProfileSubView: 'profile' | 'inbox' | 'mentor-panel' | undefined;
  initialMessageId: string | undefined;
  initialMentorIdForInbox: string | undefined;
  initialMentorIdForProfile: string | undefined;
  initialMentorTab: 'profile' | 'services' | 'schedule' | 'bookings' | undefined;
  continueConversation: JournalEntry | null;
}

interface NavigationActions {
  setActiveTab: (tab: TabId) => void;
  setSelectedSpread: (spread: Spread | null) => void;
  setShowCardOfTheDay: (show: boolean) => void;
  setShowSelfReading: (show: boolean) => void;
  setShowAdminPanel: (show: boolean) => void;
  setShowSettings: (show: boolean) => void;
  setShowProfile: (show: boolean) => void;
  setShowNotifications: (show: boolean) => void;
  setShowGuideSelector: (show: boolean) => void;
  setShowCommunitySpreads: (show: boolean) => void;
  setShowMoonPhase: (show: boolean) => void;
  setShowHoroscope: (show: boolean) => void;
  setShowLoveMatch: (show: boolean) => void;
  setPendingEducationContentId: (id: string | undefined) => void;
  setLearnViewKey: React.Dispatch<React.SetStateAction<number>>;
  setInitialProfileSubView: (view: 'profile' | 'inbox' | 'mentor-panel' | undefined) => void;
  setInitialMessageId: (id: string | undefined) => void;
  setInitialMentorIdForInbox: (id: string | undefined) => void;
  setInitialMentorIdForProfile: (id: string | undefined) => void;
  setInitialMentorTab: (tab: 'profile' | 'services' | 'schedule' | 'bookings' | undefined) => void;
  setContinueConversation: (entry: JournalEntry | null) => void;
  navigateToTab: (tab: TabId) => void;
  closeAllSubviews: () => void;
  navigateToInbox: (messageId?: string) => void;
  navigateToMentorChat: (mentorId?: string) => void;
  navigateToEducation: (contentId: string) => void;
  navigateToAdmin: () => void;
  navigateToMentorDashboard: (tab?: 'profile' | 'services' | 'schedule' | 'bookings') => void;
}

interface NavigationContextType extends NavigationState, NavigationActions {}

const NavigationContext = createContext<NavigationContextType | undefined>(undefined);

// Helper to get the current hash string for a given state
function getHashForState(state: NavigationState): string {
  // Check subviews first (they take priority in the URL)
  if (state.showSettings) return '#settings';
  if (state.showProfile) return '#profile';
  if (state.showAdminPanel) return '#admin';
  if (state.showHoroscope) return '#horoscope';
  if (state.showMoonPhase) return '#moon';
  if (state.showCommunitySpreads) return '#community';
  if (state.showCardOfTheDay) return '#card-of-day';
  if (state.showSelfReading) return '#self-reading';
  if (state.showLoveMatch) return '#love-match';
  
  // Otherwise use tab hash
  const tabHash = TAB_HASH_MAP[state.activeTab];
  return tabHash ? `#${tabHash}` : '';
}

export function NavigationProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<NavigationState>(getInitialState);
  const isPopStateRef = useRef(false);
  const prevHashRef = useRef(getHashForState(getInitialState()));

  // Helper to push history when state changes programmatically
  const pushHashIfNeeded = useCallback((newHash: string) => {
    if (isPopStateRef.current) {
      // Navigation came from popstate, don't push again
      isPopStateRef.current = false;
      return;
    }
    const currentHash = window.location.hash || '';
    const normalizedNew = newHash || '';
    if (currentHash !== normalizedNew) {
      window.history.pushState(null, '', normalizedNew || window.location.pathname);
    }
    prevHashRef.current = normalizedNew;
  }, []);

  // Basic setters - memoized to prevent re-renders
  const setActiveTab = useCallback((tab: TabId) => {
    setState(prev => ({ ...prev, activeTab: tab }));
  }, []);

  const setSelectedSpread = useCallback((spread: Spread | null) => {
    setState(prev => ({ ...prev, selectedSpread: spread }));
  }, []);

  const setShowCardOfTheDay = useCallback((show: boolean) => {
    setState(prev => ({ ...prev, showCardOfTheDay: show }));
  }, []);

  const setShowSelfReading = useCallback((show: boolean) => {
    setState(prev => ({ ...prev, showSelfReading: show }));
  }, []);

  const setShowAdminPanel = useCallback((show: boolean) => {
    setState(prev => ({ ...prev, showAdminPanel: show }));
  }, []);

  const setShowSettings = useCallback((show: boolean) => {
    setState(prev => ({ ...prev, showSettings: show }));
  }, []);

  const setShowProfile = useCallback((show: boolean) => {
    setState(prev => ({ ...prev, showProfile: show }));
  }, []);

  const setShowNotifications = useCallback((show: boolean) => {
    setState(prev => ({ ...prev, showNotifications: show }));
  }, []);

  const setShowGuideSelector = useCallback((show: boolean) => {
    setState(prev => ({ ...prev, showGuideSelector: show }));
  }, []);

  const setShowCommunitySpreads = useCallback((show: boolean) => {
    setState(prev => ({ ...prev, showCommunitySpreads: show }));
  }, []);

  const setShowMoonPhase = useCallback((show: boolean) => {
    setState(prev => ({ ...prev, showMoonPhase: show }));
  }, []);

  const setShowHoroscope = useCallback((show: boolean) => {
    setState(prev => ({ ...prev, showHoroscope: show }));
  }, []);

  const setShowLoveMatch = useCallback((show: boolean) => {
    setState(prev => ({ ...prev, showLoveMatch: show }));
  }, []);

  const setPendingEducationContentId = useCallback((id: string | undefined) => {
    setState(prev => ({ ...prev, pendingEducationContentId: id }));
  }, []);

  const setLearnViewKey: React.Dispatch<React.SetStateAction<number>> = useCallback((action) => {
    setState(prev => ({
      ...prev,
      learnViewKey: typeof action === 'function' ? action(prev.learnViewKey) : action
    }));
  }, []);

  const setInitialProfileSubView = useCallback((view: 'profile' | 'inbox' | 'mentor-panel' | undefined) => {
    setState(prev => ({ ...prev, initialProfileSubView: view }));
  }, []);

  const setInitialMessageId = useCallback((id: string | undefined) => {
    setState(prev => ({ ...prev, initialMessageId: id }));
  }, []);

  const setInitialMentorIdForInbox = useCallback((id: string | undefined) => {
    setState(prev => ({ ...prev, initialMentorIdForInbox: id }));
  }, []);

  const setInitialMentorIdForProfile = useCallback((id: string | undefined) => {
    setState(prev => ({ ...prev, initialMentorIdForProfile: id }));
  }, []);

  const setInitialMentorTab = useCallback((tab: 'profile' | 'services' | 'schedule' | 'bookings' | undefined) => {
    setState(prev => ({ ...prev, initialMentorTab: tab }));
  }, []);

  const setContinueConversation = useCallback((entry: JournalEntry | null) => {
    setState(prev => ({ ...prev, continueConversation: entry }));
  }, []);

  // Compound navigation actions
  const closeAllSubviews = useCallback(() => {
    setState(prev => ({
      ...prev,
      selectedSpread: null,
      showCardOfTheDay: false,
      showSelfReading: false,
      showAdminPanel: false,
      showSettings: false,
      showProfile: false,
      showNotifications: false,
      showCommunitySpreads: false,
      showMoonPhase: false,
      showHoroscope: false,
      showLoveMatch: false,
    }));
  }, []);

  const navigateToTab = useCallback((tab: TabId) => {
    setState(prev => ({
      ...prev,
      selectedSpread: null,
      showCardOfTheDay: false,
      showSelfReading: false,
      showAdminPanel: false,
      showSettings: false,
      showProfile: false,
      showNotifications: false,
      showCommunitySpreads: false,
      showMoonPhase: false,
      showHoroscope: false,
      showLoveMatch: false,
      pendingEducationContentId: tab !== 'learn' ? undefined : prev.pendingEducationContentId,
      activeTab: tab,
    }));
  }, []);

  const navigateToInbox = useCallback((messageId?: string) => {
    setState(prev => ({
      ...prev,
      showNotifications: false,
      initialProfileSubView: 'inbox',
      initialMessageId: messageId,
      showProfile: true,
    }));
  }, []);

  const navigateToMentorChat = useCallback((mentorId?: string) => {
    if (mentorId) {
      setState(prev => ({
        ...prev,
        showNotifications: false,
        initialMentorIdForInbox: mentorId,
        initialProfileSubView: 'inbox',
        showProfile: true,
      }));
    } else {
      setState(prev => ({
        ...prev,
        showNotifications: false,
        activeTab: 'mentor-chat',
      }));
    }
  }, []);

  const navigateToEducation = useCallback((contentId: string) => {
    setState(prev => ({
      ...prev,
      showNotifications: false,
      pendingEducationContentId: contentId,
      learnViewKey: prev.learnViewKey + 1,
      activeTab: 'learn',
    }));
  }, []);

  const navigateToAdmin = useCallback(() => {
    setState(prev => ({
      ...prev,
      showNotifications: false,
      showAdminPanel: true,
    }));
  }, []);

  const navigateToMentorDashboard = useCallback((tab?: 'profile' | 'services' | 'schedule' | 'bookings') => {
    setState(prev => ({
      ...prev,
      showNotifications: false,
      initialMentorTab: tab,
      initialProfileSubView: 'mentor-panel',
      showProfile: true,
    }));
  }, []);

  const value: NavigationContextType = {
    ...state,
    setActiveTab,
    setSelectedSpread,
    setShowCardOfTheDay,
    setShowSelfReading,
    setShowAdminPanel,
    setShowSettings,
    setShowProfile,
    setShowNotifications,
    setShowGuideSelector,
    setShowCommunitySpreads,
    setShowMoonPhase,
    setShowHoroscope,
    setShowLoveMatch,
    setPendingEducationContentId,
    setLearnViewKey,
    setInitialProfileSubView,
    setInitialMessageId,
    setInitialMentorIdForInbox,
    setInitialMentorIdForProfile,
    setInitialMentorTab,
    setContinueConversation,
    navigateToTab,
    closeAllSubviews,
    navigateToInbox,
    navigateToMentorChat,
    navigateToEducation,
    navigateToAdmin,
    navigateToMentorDashboard,
  };

  // Sync URL hash when state changes (tabs + subviews)
  useEffect(() => {
    const newHash = getHashForState(state);
    pushHashIfNeeded(newHash);
  }, [
    state.activeTab,
    state.showSettings,
    state.showProfile,
    state.showAdminPanel,
    state.showCardOfTheDay,
    state.showSelfReading,
    state.showCommunitySpreads,
    state.showMoonPhase,
    state.showHoroscope,
    state.showLoveMatch,
    pushHashIfNeeded,
  ]);

  // Listen for popstate (back/forward buttons)
  useEffect(() => {
    const handlePopState = () => {
      isPopStateRef.current = true;
      const { tab, subview } = getHashParts();
      
      if (subview) {
        // Opening a subview from history
        setState(prev => ({
          ...prev,
          ...applySubviewFromHash(subview),
        }));
      } else {
        // Tab navigation or home
        setState(prev => ({
          ...prev,
          activeTab: tab,
          selectedSpread: null,
          showCardOfTheDay: false,
          showSelfReading: false,
          showAdminPanel: false,
          showSettings: false,
          showProfile: false,
          showNotifications: false,
          showCommunitySpreads: false,
          showMoonPhase: false,
          showHoroscope: false,
          showLoveMatch: false,
        }));
      }
    };
    
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Save subview state to sessionStorage
  useEffect(() => {
    const subviewState: PersistedNavState = {
      activeTab: state.activeTab,
      selectedSpread: state.selectedSpread,
      showSettings: state.showSettings,
      showProfile: state.showProfile,
      showAdminPanel: state.showAdminPanel,
      showCardOfTheDay: state.showCardOfTheDay,
      showSelfReading: state.showSelfReading,
      showCommunitySpreads: state.showCommunitySpreads,
      showMoonPhase: state.showMoonPhase,
      showHoroscope: state.showHoroscope,
      showLoveMatch: state.showLoveMatch,
      showNotifications: state.showNotifications,
      pendingEducationContentId: state.pendingEducationContentId,
      initialProfileSubView: state.initialProfileSubView,
      initialMentorTab: state.initialMentorTab,
      initialMentorIdForInbox: state.initialMentorIdForInbox,
      initialMentorIdForProfile: state.initialMentorIdForProfile,
      initialMessageId: state.initialMessageId,
    };
    
    saveSubviewState(subviewState);
  }, [
    state.activeTab,
    state.selectedSpread,
    state.showSettings,
    state.showProfile,
    state.showAdminPanel,
    state.showCardOfTheDay,
    state.showSelfReading,
    state.showCommunitySpreads,
    state.showMoonPhase,
    state.showHoroscope,
    state.showLoveMatch,
    state.showNotifications,
    state.pendingEducationContentId,
    state.initialProfileSubView,
    state.initialMentorTab,
    state.initialMentorIdForInbox,
    state.initialMentorIdForProfile,
    state.initialMessageId,
  ]);

  return (
    <NavigationContext.Provider value={value}>
      {children}
    </NavigationContext.Provider>
  );
}

export function useNavigation() {
  const context = useContext(NavigationContext);
  if (context === undefined) {
    throw new Error('useNavigation must be used within a NavigationProvider');
  }
  return context;
}
