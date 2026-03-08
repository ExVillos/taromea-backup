import React, { useState, useRef, useEffect, useCallback, useLayoutEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { motion } from 'framer-motion';
import { Plus, Shield, Ban, UserX, MessageSquare, MessageCircleHeart, Users, Clock, Megaphone, Globe } from 'lucide-react';
import { PageHeader } from '@/components/PageHeader';
import { censorProfanity } from '@/lib/profanityFilter';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { UserAvatar } from '@/components/UserAvatar';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/hooks/useAuth';
import { useUserMessages, UserMessage } from '@/hooks/useUserMessages';
import { useBlockedUsers } from '@/hooks/useBlockedUsers';
import { useMentorChat, MessageCard } from '@/hooks/useMentorChat';
import { formatDistanceToNow, Locale } from 'date-fns';
import { pl, enUS, de, nl, ru, uk, pt, it, es, fr, sv, nb } from 'date-fns/locale';
import { ComposeMessageDialog } from './ComposeMessageDialog';
import { ConversationView } from './ConversationView';
import { MentorConversationView } from './MentorConversationView';
import { UserProfilePanel } from './UserProfilePanel';
import { MessageCards } from '@/components/mentor/MessageCards';
import { EnhancedCardPreviewDialog } from '@/components/spread/EnhancedCardPreviewDialog';
import { toast } from 'sonner';
import { usePullToRefresh } from '@/hooks/usePullToRefresh';
import { PullToRefreshIndicator } from '@/components/ui/pull-to-refresh';
import { useIsMobile } from '@/hooks/use-mobile';
import { cn } from '@/lib/utils';
import { InboxSkeleton, MentorListSkeleton } from '@/components/ui/inbox-skeleton';
import { GUIDE_LANGUAGES, Language } from '@/data/guideSpecializations';
import { MentorProfile as MentorProfileComponent } from '@/components/mentor/MentorProfile';
import { useMentorHub } from '@/hooks/useMentorHub';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface InboxViewProps {
  onBack: () => void;
  initialMessageId?: string;
  initialTab?: 'inbox' | 'mentor' | 'blocked';
  initialMentorId?: string;
  onNavigateToMentorProfile?: (mentorId: string) => void;
}

interface Conversation {
  partnerId: string;
  partnerName: string;
  partnerAvatarUrl?: string;
  partnerIsAdmin: boolean;
  isSystemConversation?: boolean;
  lastMessage: UserMessage;
  unreadCount: number;
}

export function InboxView({ onBack, initialMessageId, initialTab, initialMentorId, onNavigateToMentorProfile }: InboxViewProps) {
  const { t, language } = useLanguage();
  const { user } = useAuth();
  const isMobile = useIsMobile();
  const { 
    inboxMessages,
    loading, 
    unreadCount,
    getConversations,
    refetch
  } = useUserMessages();
  const { blockedUsers, unblockUser, loading: blockedLoading, refetch: refetchBlocked } = useBlockedUsers({ user });
  
  // Mentor chat hook
  const {
    mentors,
    conversations: mentorConversations,
    messages: mentorMessages,
    activeConversation: activeMentorConversation,
    isLoading: mentorLoading,
    isMentor,
    fetchMentors,
    fetchConversations: fetchMentorConversations,
    startConversation: startMentorConversation,
    fetchMessages: fetchMentorMessages,
    sendMessage: sendMentorMessage,
    sendCardsMessage,
    closeConversation,
    setActiveConversation: setActiveMentorConversation
  } = useMentorChat();
  
  const [activeTab, setActiveTab] = useState(initialTab || 'inbox');
  const [showCompose, setShowCompose] = useState(false);
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(null);
  const [viewingProfileId, setViewingProfileId] = useState<string | null>(null);
  const [viewingMentorUserId, setViewingMentorUserId] = useState<string | null>(null);
  const { mentors: mentorProfiles } = useMentorHub();
  const [conversationsLoading, setConversationsLoading] = useState(true);
  
  // Mentor chat state
  const [mentorMessageInput, setMentorMessageInput] = useState('');
  const [mentorChatView, setMentorChatView] = useState<'list' | 'conversation'>(initialMentorId ? 'conversation' : 'list');
  const openedDirectlyRef = useRef(!!initialMentorId);
  const [mentorLanguageFilter, setMentorLanguageFilter] = useState<string | null>(null);
  const [showCardSelector, setShowCardSelector] = useState(false);
  const [selectedCardForPreview, setSelectedCardForPreview] = useState<MessageCard | null>(null);
  const mentorMessagesEndRef = useRef<HTMLDivElement>(null);
  
  // Track if initial load is complete to disable animations on subsequent data updates
  const hasInitialLoadedRef = useRef(false);
  const [animationsEnabled, setAnimationsEnabled] = useState(true);

  const dateLocales: Record<string, Locale> = {
    pl, en: enUS, de, nl, ru, uk, pt, it, es, fr, sv, no: nb
  };
  const dateLocale = dateLocales[language] || enUS;

  // Pull-to-refresh handler
  const handleRefresh = useCallback(async () => {
    await refetch();
    await loadConversations();
    await fetchMentorConversations();
    toast.success(t('inbox.refreshed'));
  }, [refetch, t, fetchMentorConversations]);

  const { isPulling, isRefreshing, pullDistance, pullProgress, handlers } = usePullToRefresh({
    onRefresh: handleRefresh,
    threshold: 80
  });

  // Load conversations
  const loadConversations = useCallback(async (silent = false) => {
    if (!silent) setConversationsLoading(true);
    const convs = await getConversations();
    setConversations(convs);
    if (!silent) setConversationsLoading(false);
  }, [getConversations]);

  // Track if initial load has happened
  const initialLoadDoneRef = useRef(false);

  useEffect(() => {
    if (user) {
      const silent = initialLoadDoneRef.current;
      loadConversations(silent);
      fetchMentors();
      fetchMentorConversations();
      initialLoadDoneRef.current = true;
    }
  }, [user, loadConversations, fetchMentors, fetchMentorConversations]);

  // Fetch mentor messages when conversation changes
  useEffect(() => {
    if (activeMentorConversation) {
      fetchMentorMessages(activeMentorConversation.id);
    }
  }, [activeMentorConversation, fetchMentorMessages]);
  
  // Auto-scroll mentor messages
  useLayoutEffect(() => {
    if (mentorMessagesEndRef.current) {
      mentorMessagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [mentorMessages]);

  // Disable animations after first successful load
  useEffect(() => {
    if (!loading && !hasInitialLoadedRef.current) {
      hasInitialLoadedRef.current = true;
      // Keep animations enabled for initial render, disable after short delay
      const timer = setTimeout(() => {
        setAnimationsEnabled(false);
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [loading]);

  // Refs to ensure initial navigation params are consumed only once
  const initialMessageConsumedRef = useRef(false);
  const initialMentorConsumedRef = useRef(false);

  // Auto-open conversation if initialMessageId is provided
  useEffect(() => {
    if (initialMessageConsumedRef.current) return;
    if (initialMessageId && !loading && inboxMessages.length > 0) {
      const targetMessage = inboxMessages.find(m => m.id === initialMessageId);
      if (targetMessage) {
        initialMessageConsumedRef.current = true;
        // Check if it's a system message - use 'system' as partnerId
        const isSystemMessage = targetMessage.recipient_type === 'system';
        const targetPartnerId = isSystemMessage ? 'system' : targetMessage.sender_id;
        
        // Find existing conversation
        const conv = conversations.find(c => c.partnerId === targetPartnerId);
        if (conv) {
          setSelectedConversation(conv);
        } else {
          // Create a temporary conversation object
          setSelectedConversation({
            partnerId: targetPartnerId,
            partnerName: isSystemMessage ? t('inbox.administration') : (targetMessage.sender_name || t('inbox.unknownUser')),
            partnerIsAdmin: !isSystemMessage && false,
            isSystemConversation: isSystemMessage,
            lastMessage: targetMessage,
            unreadCount: 1
          });
        }
      }
    }
  }, [initialMessageId, loading, inboxMessages, conversations]);

  // Auto-open mentor conversation if initialMentorId is provided
  useEffect(() => {
    if (initialMentorConsumedRef.current) return;
    if (initialMentorId && user) {
      initialMentorConsumedRef.current = true;
      // Start or open conversation with the specified mentor
      handleStartMentorConversation(initialMentorId);
    }
  }, [initialMentorId, user]);

  const handleStartMentorConversation = async (mentorId: string) => {
    setMentorChatView('conversation');
    const conv = await startMentorConversation(mentorId);
    if (conv) {
      // Enrich with display names and avatars from user_public_profiles
      const userIds = [conv.user_id, conv.mentor_id].filter(Boolean);
      const { data: profiles } = await supabase
        .from('user_public_profiles')
        .select('user_id, display_name, avatar_url')
        .in('user_id', userIds);

      const profileMap = new Map(
        (profiles || []).map(p => [p.user_id, { display_name: p.display_name, avatar_url: p.avatar_url }])
      );
      const mentorProfile = profileMap.get(conv.mentor_id);
      const userProfile = profileMap.get(conv.user_id);

      setActiveMentorConversation({
        ...conv,
        status: conv.status as 'active' | 'closed' | 'archived',
        mentor_display_name: mentorProfile?.display_name || 'Mentor',
        user_display_name: userProfile?.display_name || 'Użytkownik',
        mentor_avatar_url: mentorProfile?.avatar_url || null,
        user_avatar_url: userProfile?.avatar_url || null,
      });
    } else {
      // Failed to create/find conversation — fall back to list
      setMentorChatView('list');
      openedDirectlyRef.current = false;
      toast.error('Nie udało się otworzyć rozmowy z mentorem');
    }
  };

  const handleOpenMentorConversation = (conv: typeof mentorConversations[0]) => {
    setActiveMentorConversation(conv);
    setMentorChatView('conversation');
  };

  const handleSendMentorMessage = async () => {
    if (!activeMentorConversation || !mentorMessageInput.trim()) return;
    const message = mentorMessageInput;
    setMentorMessageInput('');
    await sendMentorMessage(activeMentorConversation.id, message);
    setTimeout(() => {
      mentorMessagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const handleSendCards = async (cards: MessageCard[]) => {
    if (!activeMentorConversation || cards.length === 0) return;
    await sendCardsMessage(activeMentorConversation.id, cards);
    setTimeout(() => {
      mentorMessagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const handleMentorChatBack = () => {
    if (openedDirectlyRef.current) {
      openedDirectlyRef.current = false;
      setActiveTab('inbox');
      setMentorChatView('list');
      setActiveMentorConversation(null);
    } else {
      setMentorChatView('list');
      setActiveMentorConversation(null);
      fetchMentorConversations();
    }
  };

  const handleCardClick = (card: MessageCard) => {
    setSelectedCardForPreview(card);
  };

  const formatDate = (dateStr: string) => {
    try {
      return formatDistanceToNow(new Date(dateStr), { 
        addSuffix: true, 
        locale: dateLocale 
      });
    } catch {
      return dateStr;
    }
  };

  const handleConversationClick = (conv: Conversation) => {
    setSelectedConversation(conv);
  };

  const handleUnblock = async (userId: string) => {
    const { error } = await unblockUser(userId);
    if (error) {
      toast.error(error);
    } else {
      toast.success(t('inbox.unblocked'));
    }
  };

  const handleSendMessageFromProfile = (userId: string, userName: string) => {
    setViewingProfileId(null);
    // Find existing conversation or create new message
    const existingConv = conversations.find(c => c.partnerId === userId);
    if (existingConv) {
      setSelectedConversation(existingConv);
    } else {
      setShowCompose(true);
    }
  };

  const renderConversationList = () => {
    if (conversationsLoading) {
      return <InboxSkeleton />;
    }

    if (conversations.length === 0) {
      return (
        <div className="text-center py-12 text-muted-foreground">
          <MessageSquare className="h-12 w-12 mx-auto mb-4 opacity-20" />
          {t('inbox.noConversations')}
        </div>
      );
    }

    return (
      <div className="space-y-2">
        {conversations.map((conv, index) => (
          <motion.div
            key={conv.partnerId}
            initial={animationsEnabled ? { opacity: 0, y: 10 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={animationsEnabled ? { delay: index * 0.05 } : { duration: 0 }}
            onClick={() => handleConversationClick(conv)}
            className={`p-3 bg-card border rounded-lg cursor-pointer transition-colors hover:bg-accent/50 ${
              conv.unreadCount > 0 ? 'border-primary bg-primary/5' : 'border-border'
            }`}
          >
            <div className="flex items-start gap-3">
              {/* Avatar - for system messages show Megaphone icon, for admins show avatar */}
              {conv.isSystemConversation ? (
                <div className="w-12 h-12 rounded-full bg-amber-500/10 flex items-center justify-center ring-2 ring-amber-500/30">
                  <Megaphone className="h-6 w-6 text-amber-500" />
                </div>
              ) : (
                <UserAvatar
                  avatarUrl={conv.partnerAvatarUrl}
                  displayName={conv.partnerName}
                  size="lg"
                  className={conv.partnerIsAdmin ? 'ring-2 ring-primary/30' : ''}
                />
              )}

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <div className="flex items-center gap-2">
                    <span className={`font-medium truncate ${conv.unreadCount > 0 ? 'font-semibold' : ''}`}>
                      {conv.partnerName}
                    </span>
                    {conv.isSystemConversation ? (
                      <Megaphone className="h-3 w-3 text-amber-500 shrink-0" />
                    ) : conv.partnerIsAdmin && (
                      <Shield className="h-3 w-3 text-primary shrink-0" />
                    )}
                  </div>
                  <span className="text-xs text-muted-foreground shrink-0">
                    {formatDate(conv.lastMessage.created_at)}
                  </span>
                </div>
                
                <p className={`text-sm truncate ${conv.unreadCount > 0 ? 'text-foreground' : 'text-muted-foreground'}`}>
                  {conv.lastMessage.sender_id === user?.id && (
                    <span className="text-muted-foreground">{t('inbox.you')}: </span>
                  )}
                  {censorProfanity(conv.lastMessage.content.substring(0, 50))}
                  {conv.lastMessage.content.length > 50 && '...'}
                </p>
              </div>

              {/* Unread badge */}
              {conv.unreadCount > 0 && (
                <div className="h-6 min-w-6 px-2 bg-primary text-primary-foreground rounded-full flex items-center justify-center shrink-0">
                  <span className="text-xs font-medium">{conv.unreadCount}</span>
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    );
  };

  const renderBlockedUsers = () => {
    if (blockedLoading) {
      return (
        <div className="flex items-center justify-center py-12">
          <div className="animate-spin h-6 w-6 border-2 border-primary border-t-transparent rounded-full" />
        </div>
      );
    }

    if (blockedUsers.length === 0) {
      return (
        <div className="text-center py-12 text-muted-foreground">
          <UserX className="h-12 w-12 mx-auto mb-4 opacity-20" />
          {t('inbox.noBlocked')}
        </div>
      );
    }

    return (
      <div className="space-y-2">
        {blockedUsers.map((blocked, index) => (
          <motion.div
            key={blocked.id}
            initial={animationsEnabled ? { opacity: 0, y: 10 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={animationsEnabled ? { delay: index * 0.05 } : { duration: 0 }}
            className="p-3 bg-card border border-border rounded-lg"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-destructive/10 flex items-center justify-center">
                  <Ban className="h-5 w-5 text-destructive" />
                </div>
                <div>
                  <p className="font-medium text-sm">{blocked.blocked_user_name}</p>
                  {blocked.reason && (
                    <p className="text-xs text-muted-foreground">{blocked.reason}</p>
                  )}
                  <p className="text-xs text-muted-foreground">{formatDate(blocked.created_at)}</p>
                </div>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleUnblock(blocked.blocked_user_id)}
              >
                {t('inbox.unblock')}
              </Button>
            </div>
          </motion.div>
        ))}
      </div>
    );
  };

  // Calculate mentor unread count
  const mentorUnreadCount = mentorConversations.reduce((acc, conv) => acc + (conv.unread_count || 0), 0);

  const renderMentorList = () => {
    if (mentorLoading) {
      return <MentorListSkeleton />;
    }
    
    return (
      <div className="space-y-4">
        {/* Active mentor conversations */}
        {mentorConversations.length > 0 && (
          <div className="space-y-3">
            <h3 className="text-xs font-medium text-muted-foreground uppercase tracking-wider px-1">
              {isMentor ? t('inbox.userConversations') : t('inbox.yourConversations')}
            </h3>
            {mentorConversations.map((conv) => {
              const isUserMentor = user?.id === conv.mentor_id;
              const otherName = isUserMentor ? conv.user_display_name : conv.mentor_display_name;
              
              return (
                <motion.button
                  key={conv.id}
                  whileHover={{ x: 2 }}
                  onClick={() => handleOpenMentorConversation(conv)}
                  className={cn(
                    'w-full flex items-center gap-4 p-3 rounded-lg text-left',
                    'bg-card border border-border hover:bg-accent/50',
                    'transition-all'
                  )}
                >
                  <UserAvatar
                    avatarUrl={isUserMentor ? conv.user_avatar_url : conv.mentor_avatar_url}
                    displayName={otherName}
                    size="lg"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <h4 className="font-medium text-foreground">
                        {otherName || (isUserMentor ? t('inbox.unknownUser') : t('mentorConversation.mentor'))}
                      </h4>
                      {conv.unread_count > 0 && (
                        <span className="w-5 h-5 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center">
                          {conv.unread_count}
                        </span>
                      )}
                    </div>
                    {conv.last_message && (
                      <p className="text-sm text-muted-foreground truncate mt-0.5">
                        {censorProfanity(conv.last_message)}
                      </p>
                    )}
                    <div className="flex items-center gap-2 mt-1">
                      <Clock className="w-3 h-3 text-muted-foreground" />
                      <span className="text-xs text-muted-foreground">
                        {formatDate(conv.updated_at)}
                      </span>
                      {conv.status !== 'active' && (
                        <span className="text-xs text-muted-foreground px-2 py-0.5 rounded-full bg-muted">
                          {t('inbox.closed')}
                        </span>
                      )}
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>
        )}

        {/* Available mentors (only for non-mentors) */}
        {!isMentor && (
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2 px-1">
              <h3 className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                {t('inbox.availableMentors')}
              </h3>
              {/* Language filter */}
              {(() => {
                const availableLanguageIds = [...new Set(mentors.flatMap(m => m.languages || []))];
                if (availableLanguageIds.length === 0) return null;
                return (
                  <Select
                    value={mentorLanguageFilter || 'all'}
                    onValueChange={(val) => setMentorLanguageFilter(val === 'all' ? null : val)}
                  >
                    <SelectTrigger className="w-auto min-w-[140px] h-8 text-xs">
                      <Globe className="h-3.5 w-3.5 mr-1 shrink-0" />
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">
                        {t('inbox.allLanguages')}
                      </SelectItem>
                      {availableLanguageIds.map(langId => {
                        const langData = GUIDE_LANGUAGES.find(l => l.id === langId);
                        if (!langData) return null;
                        const label = langData.labels[language as Language] || langData.labels.en || langData.nativeLabel;
                        return (
                          <SelectItem key={langId} value={langId}>
                            <span className="flex items-center gap-2">
                              <span>{langData.flag}</span>
                              <span>{label}</span>
                            </span>
                          </SelectItem>
                        );
                      })}
                    </SelectContent>
                  </Select>
                );
              })()}
            </div>
            {mentorLoading ? (
              <div className="flex items-center justify-center py-12">
                <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
              </div>
            ) : (() => {
              const filteredMentors = mentorLanguageFilter
                ? mentors.filter(m => m.languages?.includes(mentorLanguageFilter))
                : mentors;
              
              return filteredMentors.length === 0 ? (
                <div className="text-center py-8 px-4 rounded-lg bg-card border border-border">
                  <Users className="w-12 h-12 mx-auto mb-3 text-muted-foreground opacity-30" />
                  <p className="text-sm text-muted-foreground">{t('inbox.noMentors')}</p>
                </div>
              ) : (
                filteredMentors.map((mentor) => (
                  <motion.button
                    key={mentor.user_id}
                    whileHover={{ x: 2 }}
                    onClick={() => handleStartMentorConversation(mentor.user_id)}
                    className={cn(
                      'w-full flex items-center gap-4 p-3 rounded-lg text-left',
                      'bg-card border border-border hover:bg-accent/50',
                      'transition-all'
                    )}
                  >
                    <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                      <MessageCircleHeart className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium text-foreground">
                        {mentor.display_name || t('mentorConversation.mentor')}
                      </h4>
                      <p className="text-sm text-muted-foreground">{t('inbox.startChat')}</p>
                    </div>
                  </motion.button>
                ))
              );
            })()}
          </div>
        )}

        {/* Empty state for mentors */}
        {isMentor && mentorConversations.length === 0 && (
          <div className="text-center py-12 px-4 rounded-lg bg-card border border-border">
            <MessageSquare className="w-12 h-12 mx-auto mb-3 text-muted-foreground opacity-30" />
            <p className="text-sm text-muted-foreground">{t('inbox.noActiveChats')}</p>
          </div>
        )}
      </div>
    );
  };

  const handleNavigateToMentorProfile = (mentorId: string) => {
    setViewingMentorUserId(mentorId);
  };

  const renderMentorTab = () => {
    // Always show mentor list - conversation is in a separate fullscreen view
    return renderMentorList();
  };

  // Show loading while conversation is being established (direct open from mentor profile)
  if (mentorChatView === 'conversation' && !activeMentorConversation) {
    return <MentorListSkeleton />;
  }

  // Show mentor profile inline
  if (viewingMentorUserId) {
    const mentorData = mentorProfiles.find(m => m.user_id === viewingMentorUserId);
    if (mentorData) {
      return (
        <div className="p-4 pb-24">
          <MentorProfileComponent
            mentor={mentorData}
            onBack={() => setViewingMentorUserId(null)}
            onStartChat={() => setViewingMentorUserId(null)}
          />
        </div>
      );
    }
    return <div className="p-4"><MentorListSkeleton /></div>;
  }

  // Show mentor conversation view (fullscreen, like ConversationView)
  if (mentorChatView === 'conversation' && activeMentorConversation) {
    const isUserMentor = user?.id === activeMentorConversation.mentor_id;
    const otherName = isUserMentor 
      ? activeMentorConversation.user_display_name 
      : activeMentorConversation.mentor_display_name;
    const otherId = isUserMentor 
      ? activeMentorConversation.user_id 
      : activeMentorConversation.mentor_id;

    return (
      <MentorConversationView
        conversationId={activeMentorConversation.id}
        mentorId={otherId}
        mentorName={otherName || (isUserMentor ? t('mentorConversation.user') : t('mentorConversation.mentor'))}
        mentorAvatarUrl={isUserMentor ? activeMentorConversation.user_avatar_url : activeMentorConversation.mentor_avatar_url}
        onBack={handleMentorChatBack}
        user={user}
        isMentor={isMentor}
        onNavigateToMentorProfile={handleNavigateToMentorProfile}
      />
    );
  }

  // Show profile panel
  if (viewingProfileId) {
    return (
      <UserProfilePanel
        userId={viewingProfileId}
        onClose={() => { setViewingProfileId(null); refetchBlocked(); }}
        onSendMessage={handleSendMessageFromProfile}
        currentUser={user}
      />
    );
  }

  // Show conversation view
  if (selectedConversation) {
    return (
      <ConversationView
        conversationPartnerId={selectedConversation.partnerId}
        conversationPartnerName={selectedConversation.partnerName}
        conversationPartnerAvatarUrl={selectedConversation.partnerAvatarUrl}
        partnerIsAdmin={selectedConversation.partnerIsAdmin}
        isSystemConversation={selectedConversation.isSystemConversation}
        onBack={() => {
          setSelectedConversation(null);
          loadConversations();
          refetch(); // Recalculate unreadCount from DB
        }}
        onViewProfile={(userId) => setViewingProfileId(userId)}
        user={user}
      />
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="min-h-screen bg-background"
    >
      <PageHeader title={t('inbox.title')} onBack={onBack} />

      <div 
        className="p-4 relative"
        {...(isMobile ? handlers : {})}
      >
        {/* Pull-to-refresh indicator (mobile only) */}
        {isMobile && (
          <PullToRefreshIndicator
            pullDistance={pullDistance}
            pullProgress={pullProgress}
            isRefreshing={isRefreshing}
          />
        )}
        
        <Button
          onClick={() => setShowCompose(true)}
          className="w-full mb-4"
        >
          <Plus className="h-4 w-4 mr-2" />
          {t('inbox.compose')}
        </Button>

        <Tabs value={activeTab} onValueChange={(val) => setActiveTab(val as 'inbox' | 'mentor' | 'blocked')}>
          <TabsList className="w-full flex mb-4 overflow-visible gap-1">
            <TabsTrigger value="inbox" className="relative flex-1 text-xs px-2 gap-1">
              <MessageSquare className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">{t('inbox.conversations')}</span>
              {unreadCount > 0 && (
                <span className="absolute -top-2 -right-2 z-10 h-5 w-5 p-0 text-xs bg-destructive text-destructive-foreground rounded-full flex items-center justify-center">
                  {unreadCount}
                </span>
              )}
            </TabsTrigger>
            <TabsTrigger value="mentor" className="relative flex-1 text-xs px-2 gap-1">
              <MessageCircleHeart className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">{t('inbox.mentor')}</span>
              {mentorUnreadCount > 0 && (
                <span className="absolute -top-2 -right-2 z-10 h-5 w-5 p-0 text-xs bg-destructive text-destructive-foreground rounded-full flex items-center justify-center">
                  {mentorUnreadCount}
                </span>
              )}
            </TabsTrigger>
            <TabsTrigger value="blocked" className="flex-1 text-xs px-2 gap-1">
              <Ban className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">{t('inbox.blocked')}</span>
            </TabsTrigger>
          </TabsList>

          <ScrollArea 
            className="h-[calc(100vh-250px)]"
            style={{ transform: isMobile ? `translateY(${pullDistance}px)` : undefined }}
          >
            <TabsContent value="inbox" className="mt-0">
              {renderConversationList()}
            </TabsContent>

            <TabsContent value="mentor" className="mt-0">
              {renderMentorTab()}
            </TabsContent>

            <TabsContent value="blocked" className="mt-0">
              {renderBlockedUsers()}
            </TabsContent>
          </ScrollArea>
        </Tabs>
      </div>

      <ComposeMessageDialog
        open={showCompose}
        onOpenChange={(open) => {
          setShowCompose(open);
          if (!open) {
            loadConversations(); // Refresh after sending
          }
        }}
      />
    </motion.div>
  );
}
