import { useEffect, useCallback, useMemo, useState, lazy, Suspense } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { isTesterMode } from '@/hooks/useAuth';
import { Spread } from '@/data/spreads';
import { PublicSpread, usePublicSpreads } from '@/hooks/usePublicSpreads';
import { BottomNav } from '@/components/BottomNav';
import { HomeView } from '@/components/views/HomeView';
import { GuideSelectionDialog } from '@/components/GuideSelectionDialog';
import { OnboardingModal } from '@/components/onboarding/OnboardingModal';
import { useJournal, JournalEntry } from '@/hooks/useJournal';
import { useSwipeNavigation } from '@/hooks/useSwipeNavigation';
import { useAuth } from '@/hooks/useAuth';
import { useProfile } from '@/hooks/useProfile';
import { useNavigation } from '@/contexts/NavigationContext';
import { supabase } from '@/integrations/supabase/client';
import { Loader2 } from 'lucide-react';

import { useAstroAlerts } from '@/hooks/useAstroAlerts';

// Lazy load heavy views to reduce initial bundle size
const SpreadView = lazy(() => import('@/components/views/SpreadView').then(m => ({ default: m.SpreadView })));
const LearnView = lazy(() => import('@/components/views/LearnView').then(m => ({ default: m.LearnView })));
const ChatView = lazy(() => import('@/components/views/ChatView').then(m => ({ default: m.ChatView })));
const JournalView = lazy(() => import('@/components/views/JournalView').then(m => ({ default: m.JournalView })));
const SettingsView = lazy(() => import('@/components/views/SettingsView').then(m => ({ default: m.SettingsView })));
const CardOfTheDayView = lazy(() => import('@/components/views/CardOfTheDayView').then(m => ({ default: m.CardOfTheDayView })));
const SelfReadingView = lazy(() => import('@/components/views/SelfReadingView').then(m => ({ default: m.SelfReadingView })));
const AdminView = lazy(() => import('@/components/views/AdminView').then(m => ({ default: m.AdminView })));
const MentorHubView = lazy(() => import('@/components/views/MentorHubView').then(m => ({ default: m.MentorHubView })));
const NotificationsView = lazy(() => import('@/components/NotificationsView').then(m => ({ default: m.NotificationsView })));
const CommunitySpreadsView = lazy(() => import('@/components/views/CommunitySpreadsView').then(m => ({ default: m.CommunitySpreadsView })));
const MoonPhaseView = lazy(() => import('@/components/views/MoonPhaseView').then(m => ({ default: m.MoonPhaseView })));
const HoroscopeView = lazy(() => import('@/components/views/HoroscopeView').then(m => ({ default: m.HoroscopeView })));
const LoveMatchView = lazy(() => import('@/components/views/LoveMatchView').then(m => ({ default: m.LoveMatchView })));

// Loading fallback component
const ViewLoader = () => (
  <div className="flex items-center justify-center min-h-[50vh]">
    <Loader2 className="w-8 h-8 text-gold animate-spin" />
  </div>
);

type TabId = 'home' | 'learn' | 'chat' | 'mentor-chat' | 'journal';

const TABS: TabId[] = ['home', 'learn', 'chat', 'mentor-chat', 'journal'];

const Index = () => {
  const navigate = useNavigate();
  const { user, loading: authLoading, isAuthenticated } = useAuth();
  const { profile, loading: profileLoading, refetch: refetchProfile } = useProfile();
  useAstroAlerts();
  const [showOnboarding, setShowOnboarding] = useState(false);
  
  // Use centralized navigation context
  const {
    activeTab,
    selectedSpread,
    showCardOfTheDay,
    showSelfReading,
    showAdminPanel,
    showSettings,
    showProfile,
    showNotifications,
    showGuideSelector,
    showCommunitySpreads,
    showMoonPhase,
    pendingEducationContentId,
    learnViewKey,
    initialProfileSubView,
    initialMessageId,
    initialMentorIdForInbox,
    initialMentorIdForProfile,
    initialMentorTab,
    continueConversation,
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
    showHoroscope,
    setShowHoroscope,
    showLoveMatch,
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
    navigateToInbox,
    navigateToMentorChat,
    navigateToEducation,
    navigateToAdmin,
    navigateToMentorDashboard,
  } = useNavigation();
  
  const { entries, addEntry, updateEntry, deleteEntry, toggleFavorite, createNote } = useJournal();
  const { getSpreadById } = usePublicSpreads();

  // Redirect to auth if not logged in, with server-side session verification
  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      navigate('/auth', { replace: true });
      return;
    }
    
    // Additional check: verify session is valid on server
    // Skip this check in tester mode (no real session exists)
    if (!authLoading && isAuthenticated && !isTesterMode()) {
      const timer = setTimeout(() => {
        supabase.auth.getUser().then(({ data, error }) => {
          if (error || !data.user) {
            // Recheck local session before forcing logout
            supabase.auth.getSession().then(({ data: sessionData }) => {
              if (!sessionData.session) {
                supabase.auth.signOut().then(() => {
                  navigate('/auth', { replace: true });
                });
              }
            });
          }
        });
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [authLoading, isAuthenticated, navigate]);

  // Show onboarding modal for new users who haven't completed it
  useEffect(() => {
    if (!profileLoading && profile && !profile.onboarding_completed && isAuthenticated) {
      setShowOnboarding(true);
    }
  }, [profile, profileLoading, isAuthenticated]);
  
  const { handlers: swipeHandlers } = useSwipeNavigation(
    TABS,
    activeTab,
    (tab) => setActiveTab(tab as TabId),
    { threshold: 75 }
  );

  const handleSelectSpread = useCallback((spread: PublicSpread) => {
    // Convert PublicSpread to Spread format for compatibility
    const convertedSpread: Spread = {
      id: spread.id,
      name: spread.name,
      categoryId: spread.categoryId,
      cardCount: spread.cardCount,
      positions: spread.positions,
    };
    setSelectedSpread(convertedSpread);
  }, [setSelectedSpread]);

  const [spreadOrigin, setSpreadOrigin] = useState<'horoscope' | null>(null);

  const handleBackFromSpread = useCallback(() => {
    setSelectedSpread(null);
    if (spreadOrigin === 'horoscope') {
      setShowHoroscope(true);
      setSpreadOrigin(null);
    }
  }, [setSelectedSpread, spreadOrigin, setShowHoroscope]);

  const handleSaveToJournal = useCallback((entry: {
    spreadName: string;
    question: string;
    cards: string[];
    notes?: string;
    aiAnalysis?: string;
    type?: 'spread' | 'card-of-day' | 'conversation';
    conversationData?: {
      messages: Array<{
        id: string;
        role: 'user' | 'assistant' | 'system';
        content: string;
        timestamp: string;
        cards?: Array<{
          cardId: string;
          isReversed: boolean;
          positionIndex?: number;
          positionName?: string;
        }>;
      }>;
      mentorId?: string;
      deckStyleId?: string;
      spreadId?: string;
    };
    mentorId?: string;
    deckStyleId?: string;
  }): Promise<string | undefined> => {
    return addEntry({
      spreadName: entry.spreadName,
      question: entry.question,
      cards: entry.cards,
      notes: entry.notes || '',
      aiAnalysis: entry.aiAnalysis,
      type: entry.type || 'spread',
      conversationData: entry.conversationData,
      mentorId: entry.mentorId,
      deckStyleId: entry.deckStyleId
    });
  }, [addEntry]);

  // Handler for continuing conversation from journal
  const handleContinueConversation = useCallback((entry: JournalEntry) => {
    setContinueConversation(entry);
    setActiveTab('chat');
  }, [setContinueConversation, setActiveTab]);

  // Clear continue conversation when leaving chat
  const handleClearContinueConversation = useCallback(() => {
    setContinueConversation(null);
  }, [setContinueConversation]);

  // Disable swipe when in subviews
  const canSwipe = useMemo(() => 
    !selectedSpread && !showCardOfTheDay && !showSelfReading && !showAdminPanel && !showSettings && !showProfile && !showNotifications && !showCommunitySpreads && !showMoonPhase && !showHoroscope && !showLoveMatch,
    [selectedSpread, showCardOfTheDay, showSelfReading, showAdminPanel, showSettings, showProfile, showNotifications, showCommunitySpreads, showMoonPhase, showHoroscope, showLoveMatch]
  );

  // Show loading screen while checking auth
  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="fixed inset-0 pointer-events-none">
          <div className="absolute inset-0 stars-bg opacity-20" />
        </div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex flex-col items-center gap-4"
        >
          <Loader2 className="w-8 h-8 text-gold animate-spin" />
        </motion.div>
      </div>
    );
  }

  // Don't render content if not authenticated
  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="app-container">
      {/* Background effects */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 celestial-nebula" />
        <div className="absolute inset-0 stars-bg opacity-30" />
        <div className="absolute inset-0 stars-bg-bright opacity-40" />
      </div>
      
      {/* Main scrollable content */}
      <main className="app-content scrollbar-mystical relative z-10">
        <div className="content-wrapper pb-nav">


      <AnimatePresence mode="wait">
        {showNotifications ? (
          <motion.div
            key="notifications"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.3 }}
          >
            <Suspense fallback={<ViewLoader />}>
              <NotificationsView 
                onBack={() => setShowNotifications(false)}
                onNavigateToMentorChat={navigateToMentorChat}
                onNavigateToInbox={navigateToInbox}
                onNavigateToEducation={navigateToEducation}
                onNavigateToAdmin={navigateToAdmin}
                onNavigateToMentorDashboard={navigateToMentorDashboard}
                onNavigateToUserProfile={(userId) => {
                  setShowNotifications(false);
                  setInitialProfileSubView('inbox');
                  setInitialMessageId(userId);
                  setShowProfile(true);
                }}
              />
            </Suspense>
          </motion.div>
        ) : showProfile ? (
          <motion.div
            key="profile"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.3 }}
          >
            <Suspense fallback={<ViewLoader />}>
              <SettingsView 
                onOpenAdmin={() => {
                  setShowProfile(false);
                  setShowAdminPanel(true);
                }} 
                onBack={() => {
                  setShowProfile(false);
                  setInitialProfileSubView(undefined);
                  setInitialMessageId(undefined);
                  setInitialMentorIdForInbox(undefined);
                  setInitialMentorTab(undefined);
                }}
                initialSubView={initialProfileSubView || "profile"}
                initialMessageId={initialMessageId}
                initialMentorId={initialMentorIdForInbox}
                initialMentorTab={initialMentorTab}
                onNavigateToMentorProfile={(mentorId) => {
                  setShowProfile(false);
                  setInitialProfileSubView(undefined);
                  setInitialMentorIdForInbox(undefined);
                  setInitialMentorIdForProfile(mentorId);
                  setActiveTab('mentor-chat');
                }}
              />
            </Suspense>
          </motion.div>
        ) : showSettings ? (
          <motion.div
            key="settings"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.3 }}
          >
            <Suspense fallback={<ViewLoader />}>
              <SettingsView 
                onOpenAdmin={() => {
                  setShowSettings(false);
                  setShowAdminPanel(true);
                }} 
                onBack={() => setShowSettings(false)}
              />
            </Suspense>
          </motion.div>
        ) : showAdminPanel ? (
          <motion.div
            key="admin"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.3 }}
          >
            <Suspense fallback={<ViewLoader />}>
              <AdminView onBack={() => setShowAdminPanel(false)} />
            </Suspense>
          </motion.div>
        ) : showCommunitySpreads ? (
          <motion.div
            key="community-spreads"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.3 }}
          >
            <Suspense fallback={<ViewLoader />}>
              <CommunitySpreadsView
                onBack={() => setShowCommunitySpreads(false)}
                onSelectSpread={(spread) => {
                  const convertedSpread: Spread = {
                    id: spread.id,
                    name: spread.name,
                    categoryId: 'community',
                    cardCount: spread.card_count,
                    positions: spread.positions as Spread['positions'],
                  };
                  setShowCommunitySpreads(false);
                  setSelectedSpread(convertedSpread);
                }}
              />
            </Suspense>
          </motion.div>
        ) : showMoonPhase ? (
          <motion.div
            key="moon-phase"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.3 }}
          >
            <Suspense fallback={<ViewLoader />}>
              <MoonPhaseView onBack={() => setShowMoonPhase(false)} />
            </Suspense>
          </motion.div>
        ) : showHoroscope ? (
          <motion.div
            key="horoscope"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.3 }}
          >
            <Suspense fallback={<ViewLoader />}>
              <HoroscopeView
                onBack={() => setShowHoroscope(false)}
                onOpenProfile={() => {
                  setShowHoroscope(false);
                  setInitialProfileSubView('profile');
                  setShowProfile(true);
                }}
                onOpenMoonPhase={() => {
                  setShowHoroscope(false);
                  setShowMoonPhase(true);
                }}
                onOpenCardOfTheDay={() => {
                  setShowHoroscope(false);
                  setShowCardOfTheDay(true);
                }}
                onNavigateToChat={() => {
                  setShowHoroscope(false);
                  setActiveTab('chat');
                }}
                onSelectSpread={(spreadId: string) => {
                  const publicSpread = getSpreadById(spreadId);
                  if (publicSpread) {
                    const convertedSpread: Spread = {
                      id: publicSpread.id,
                      name: publicSpread.name,
                      categoryId: publicSpread.categoryId,
                      cardCount: publicSpread.cardCount,
                      positions: publicSpread.positions,
                    };
                    setSpreadOrigin('horoscope');
                    setShowHoroscope(false);
                    setSelectedSpread(convertedSpread);
                  }
                }}
              />
            </Suspense>
          </motion.div>
        ) : showLoveMatch ? (
          <motion.div
            key="love-match"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.3 }}
          >
            <Suspense fallback={<ViewLoader />}>
              <LoveMatchView 
                onBack={() => setShowLoveMatch(false)} 
                onOpenHoroscope={() => { setShowLoveMatch(false); setShowHoroscope(true); }}
              />
            </Suspense>
          </motion.div>
        ) : showSelfReading ? (
          <motion.div
            key="self-reading"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.3 }}
          >
            <Suspense fallback={<ViewLoader />}>
              <SelfReadingView 
                onBack={() => setShowSelfReading(false)}
                onSaveToJournal={handleSaveToJournal}
              />
            </Suspense>
          </motion.div>
        ) : showCardOfTheDay ? (
          <motion.div
            key="card-of-day"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.3 }}
          >
            <Suspense fallback={<ViewLoader />}>
              <CardOfTheDayView 
                onBack={() => setShowCardOfTheDay(false)}
                onSaveToJournal={handleSaveToJournal}
              />
            </Suspense>
          </motion.div>
        ) : selectedSpread ? (
          <motion.div
            key="spread"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.3 }}
          >
            <Suspense fallback={<ViewLoader />}>
              <SpreadView 
                spread={selectedSpread} 
                onBack={handleBackFromSpread}
                onSaveToJournal={handleSaveToJournal}
              />
            </Suspense>
          </motion.div>
        ) : (
          <motion.div
            key={activeTab}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            {...(canSwipe ? swipeHandlers : {})}
            className="touch-pan-y"
          >
            {activeTab === 'home' && (
              <HomeView 
                onSelectSpread={handleSelectSpread}
                onOpenCardOfTheDay={() => setShowCardOfTheDay(true)}
                onOpenSettings={() => setShowSettings(true)}
                onNavigateToMentorChat={navigateToMentorChat}
                onOpenProfile={() => {
                  setInitialProfileSubView('profile');
                  setShowProfile(true);
                }}
                onOpenNotifications={() => setShowNotifications(true)}
                onOpenGuideSelector={() => setShowGuideSelector(true)}
                onNavigateToInbox={navigateToInbox}
                onNavigateToEducation={navigateToEducation}
                onNavigateToAdmin={navigateToAdmin}
                onNavigateToMentorDashboard={navigateToMentorDashboard}
                onOpenCommunitySpreads={() => setShowCommunitySpreads(true)}
                onOpenMoonPhase={() => setShowMoonPhase(true)}
                onOpenHoroscope={() => setShowHoroscope(true)}
                onOpenLoveMatch={() => setShowLoveMatch(true)}
                onNavigateToUserProfile={(userId) => {
                  setInitialProfileSubView('inbox');
                  setInitialMessageId(userId);
                  setShowProfile(true);
                }}
              />
            )}
            {activeTab === 'learn' && (
              <Suspense fallback={<ViewLoader />}>
                <LearnView 
                  key={learnViewKey}
                  onOpenSelfReading={() => setShowSelfReading(true)} 
                  initialViewMode={pendingEducationContentId ? 'education' : undefined}
                  initialContentId={pendingEducationContentId}
                />
              </Suspense>
            )}
            {activeTab === 'chat' && (
              <Suspense fallback={<ViewLoader />}>
                <ChatView 
                  onSaveToJournal={handleSaveToJournal}
                  initialConversation={continueConversation}
                  onConversationLoaded={handleClearContinueConversation}
                />
              </Suspense>
            )}
            {activeTab === 'mentor-chat' && (
              <Suspense fallback={<ViewLoader />}>
                <MentorHubView 
                  onNavigateToMentorInbox={(mentorUserId) => {
                    setInitialMentorIdForInbox(mentorUserId);
                    setInitialProfileSubView('inbox');
                    setShowProfile(true);
                  }}
                  initialMentorId={initialMentorIdForProfile}
                  onClearInitialMentor={() => setInitialMentorIdForProfile(undefined)}
                />
              </Suspense>
            )}
            {activeTab === 'journal' && (
              <Suspense fallback={<ViewLoader />}>
                <JournalView 
                  entries={entries}
                  onUpdateEntry={updateEntry}
                  onDeleteEntry={deleteEntry}
                  onContinueConversation={handleContinueConversation}
                  onToggleFavorite={toggleFavorite}
                  onCreateNote={createNote}
                />
              </Suspense>
            )}
          </motion.div>
        )}
      </AnimatePresence>
        </div>
      </main>

      {/* Guide selection dialog */}
      <GuideSelectionDialog 
        open={showGuideSelector} 
        onOpenChange={setShowGuideSelector} 
      />

      {/* Onboarding modal for new users */}
      <OnboardingModal
        open={showOnboarding}
        onComplete={() => {
          setShowOnboarding(false);
          refetchProfile();
        }}
      />


      {/* Bottom navigation - always visible and functional */}
      <BottomNav
        activeTab={activeTab} 
        onTabChange={navigateToTab} 
      />
    </div>
  );
};

export default Index;