import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, ChevronLeft, MoreVertical, Trash2, Sparkles, CheckCheck, Flag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { ScrollArea } from '@/components/ui/scroll-area';
import { UserAvatar } from '@/components/UserAvatar';
import { useLanguage } from '@/contexts/LanguageContext';
import { useMentorChat, MentorMessage, MessageCard } from '@/hooks/useMentorChat';
import { supabase } from '@/integrations/supabase/client';
import { format, isToday, isYesterday } from 'date-fns';
import { pl, enUS } from 'date-fns/locale';
import { toast } from 'sonner';
import type { User as SupabaseUser } from '@supabase/supabase-js';
import { censorProfanity } from '@/lib/profanityFilter';
import { CardSelectorDialog } from '@/components/mentor/CardSelectorDialog';
import { MessageCards } from '@/components/mentor/MessageCards';
import { EnhancedCardPreviewDialog } from '@/components/spread/EnhancedCardPreviewDialog';
import { ReportMessageDialog } from './ReportMessageDialog';
import { cn } from '@/lib/utils';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface MentorConversationViewProps {
  conversationId: string;
  mentorId: string;
  mentorName: string;
  mentorAvatarUrl?: string;
  onBack: () => void;
  user: SupabaseUser | null;
  isMentor?: boolean;
  onNavigateToMentorProfile?: (mentorId: string) => void;
}

export function MentorConversationView({ 
  conversationId,
  mentorId,
  mentorName, 
  mentorAvatarUrl,
  onBack, 
  user,
  isMentor = false,
  onNavigateToMentorProfile
}: MentorConversationViewProps) {
  const { language, t } = useLanguage();
  const { 
    messages: chatMessages, 
    fetchMessages, 
    sendMessage, 
    sendCardsMessage,
    deleteConversation
  } = useMentorChat();
  
  const [messages, setMessages] = useState<MentorMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [newMessage, setNewMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [partnerIsTyping, setPartnerIsTyping] = useState(false);
  const [conversationStatus, setConversationStatus] = useState<'active' | 'closed' | 'archived'>('active');
  const [showCardSelector, setShowCardSelector] = useState(false);
  const [selectedCardForPreview, setSelectedCardForPreview] = useState<MessageCard | null>(null);
  const [showReportDialog, setShowReportDialog] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [deleting, setDeleting] = useState(false);
  
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const typingTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const presenceChannelRef = useRef<ReturnType<typeof supabase.channel> | null>(null);
  const dateLocale = language === 'pl' ? pl : enUS;

  const handleDeleteConversation = async () => {
    setDeleting(true);
    const result = await deleteConversation(conversationId);
    setDeleting(false);
    setShowDeleteConfirm(false);
    
    if (!result.error) {
      toast.success(t('mentorConversation.conversationDeleted'));
      onBack();
    }
  };

  const handleProfileClick = () => {
    if (onNavigateToMentorProfile && !isMentor) {
      onNavigateToMentorProfile(mentorId);
    }
  };

  const fetchConversation = useCallback(async () => {
    if (!user || !conversationId) return;

    try {
      // Fetch conversation status
      const { data: convData } = await supabase
        .from('mentor_conversations')
        .select('status')
        .eq('id', conversationId)
        .single();
      
      if (convData) {
        setConversationStatus(convData.status as 'active' | 'closed' | 'archived');
      }

      // Fetch messages
      await fetchMessages(conversationId);
    } catch (err) {
      console.error('Error fetching conversation:', err);
    } finally {
      setLoading(false);
    }
  }, [user, conversationId, fetchMessages]);

  // Sync messages from hook
  useEffect(() => {
    setMessages(chatMessages);
  }, [chatMessages]);

  useEffect(() => {
    fetchConversation();
  }, [fetchConversation]);

  // Scroll to bottom when messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Realtime subscription for new messages
  useEffect(() => {
    if (!user || !conversationId) return;

    const channel = supabase
      .channel(`mentor_conversation_${conversationId}`)
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'mentor_messages',
          filter: `conversation_id=eq.${conversationId}`
        },
        (payload) => {
          const newMsg = payload.new as MentorMessage;
          setMessages(prev => {
            if (prev.some(m => m.id === newMsg.id)) return prev;
            return [...prev, newMsg];
          });
          
          // Mark as read if we're the recipient
          if (newMsg.sender_id !== user.id) {
            supabase
              .from('mentor_messages')
              .update({ is_read: true })
              .eq('id', newMsg.id)
              .then();
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [user, conversationId]);

  // Supabase Presence for typing indicator
  useEffect(() => {
    if (!user || !conversationId) return;

    const channelName = `mentor_typing_${conversationId}`;
    const presenceChannel = supabase.channel(channelName);
    presenceChannelRef.current = presenceChannel;

    presenceChannel
      .on('presence', { event: 'sync' }, () => {
        const state = presenceChannel.presenceState();
        let isTyping = false;
        Object.values(state).forEach((presences) => {
          (presences as any[])?.forEach((p: any) => {
            if (p.user_id !== user.id && p.isTyping === true) {
              isTyping = true;
            }
          });
        });
        setPartnerIsTyping(isTyping);
      })
      .subscribe(async (status) => {
        if (status === 'SUBSCRIBED') {
          await presenceChannel.track({ 
            isTyping: false,
            user_id: user.id 
          });
        }
      });

    return () => {
      supabase.removeChannel(presenceChannel);
      presenceChannelRef.current = null;
    };
  }, [user, conversationId]);

  // Cleanup typing timeout on unmount
  useEffect(() => {
    return () => {
      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current);
      }
    };
  }, []);

  const updateTypingStatus = useCallback(async (isTyping: boolean) => {
    if (!user || !presenceChannelRef.current) return;
    
    try {
      await presenceChannelRef.current.track({
        isTyping,
        user_id: user.id
      });
    } catch (err) {
      console.error('Error updating typing status:', err);
    }
  }, [user]);

  const handleMessageChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setNewMessage(e.target.value);
    
    updateTypingStatus(true);
    
    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }
    
    typingTimeoutRef.current = setTimeout(() => {
      updateTypingStatus(false);
    }, 2000);
  };

  const handleSend = async () => {
    if (!newMessage.trim() || sending || conversationStatus !== 'active') return;

    updateTypingStatus(false);
    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }

    setSending(true);
    await sendMessage(conversationId, newMessage.trim());
    setSending(false);
    setNewMessage('');
  };

  const handleSendCards = async (cards: MessageCard[]) => {
    if (cards.length === 0 || conversationStatus !== 'active') return;
    await sendCardsMessage(conversationId, cards);
  };

  const handleCardClick = (card: MessageCard) => {
    setSelectedCardForPreview(card);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const formatMessageTime = (dateStr: string) => {
    try {
      return format(new Date(dateStr), 'HH:mm', { locale: dateLocale });
    } catch {
      return '';
    }
  };

  const formatDateHeader = (dateStr: string) => {
    try {
      const date = new Date(dateStr);
      if (isToday(date)) return t('mentorConversation.today');
      if (isYesterday(date)) return t('mentorConversation.yesterday');
      return format(date, 'PP', { locale: dateLocale });
    } catch {
      return dateStr;
    }
  };

  // Group messages by date
  const groupedMessages: { date: string; messages: MentorMessage[] }[] = [];
  let currentDate = '';

  messages.forEach(msg => {
    const msgDate = format(new Date(msg.created_at), 'yyyy-MM-dd');
    if (msgDate !== currentDate) {
      currentDate = msgDate;
      groupedMessages.push({ date: msg.created_at, messages: [msg] });
    } else {
      groupedMessages[groupedMessages.length - 1].messages.push(msg);
    }
  });

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="min-h-screen bg-background flex flex-col"
    >
      {/* Header */}
      <div className="sticky top-0 z-10 bg-background border-b border-border">
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" onClick={onBack}>
              <ChevronLeft className="h-5 w-5" />
            </Button>
            
            {/* Clickable profile section */}
            <button 
              onClick={handleProfileClick}
              disabled={isMentor || !onNavigateToMentorProfile}
              className={cn(
                "flex items-center gap-2 text-left",
                !isMentor && onNavigateToMentorProfile && "hover:opacity-80 transition-opacity cursor-pointer"
              )}
            >
              <UserAvatar
                avatarUrl={mentorAvatarUrl}
                displayName={mentorName}
                size="md"
              />
              <div className="text-left">
                <h2 className="font-semibold">
                  {mentorName}
                </h2>
                <p className="text-xs text-muted-foreground">
                  {!isMentor && onNavigateToMentorProfile 
                    ? t('mentorConversation.clickToViewProfile')
                    : (isMentor 
                        ? t('mentorConversation.user')
                        : t('mentorConversation.mentor')
                      )
                  }
                </p>
              </div>
            </button>
          </div>

          {/* Options menu */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon">
                <MoreVertical className="h-5 w-5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => setShowReportDialog(true)}>
                <Flag className="h-4 w-4 mr-2" />
                {t('mentorConversation.reportConversation')}
              </DropdownMenuItem>
              <DropdownMenuItem 
                onClick={() => setShowDeleteConfirm(true)}
                className="text-destructive focus:text-destructive"
              >
                <Trash2 className="h-4 w-4 mr-2" />
                {t('mentorConversation.deleteConversation')}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Delete confirmation dialog */}
      <AlertDialog open={showDeleteConfirm} onOpenChange={setShowDeleteConfirm}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{t('mentorConversation.deleteConfirmTitle')}</AlertDialogTitle>
            <AlertDialogDescription>
              {t('mentorConversation.deleteConfirmDescription')}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={deleting}>{t('mentorConversation.cancel')}</AlertDialogCancel>
            <AlertDialogAction 
              onClick={handleDeleteConversation}
              disabled={deleting}
              className="bg-destructive hover:bg-destructive/90"
            >
              {deleting ? (
                <div className="animate-spin h-4 w-4 border-2 border-current border-t-transparent rounded-full" />
              ) : (
                t('mentorConversation.delete')
              )}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Report dialog */}
      <ReportMessageDialog
        open={showReportDialog}
        onOpenChange={setShowReportDialog}
        conversationPartnerId={mentorId}
        conversationPartnerName={mentorName}
        userId={user?.id || ''}
        latestMessageId={messages.length > 0 ? messages[messages.length - 1]?.id : undefined}
      />

      <ScrollArea className="flex-1 p-4" ref={scrollAreaRef}>
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin h-6 w-6 border-2 border-primary border-t-transparent rounded-full" />
          </div>
        ) : messages.length === 0 ? (
          <div className="text-center py-12 text-muted-foreground">
            {t('mentorConversation.noMessages')}
          </div>
        ) : (
          <div className="space-y-4">
            {groupedMessages.map((group, groupIndex) => (
              <div key={groupIndex}>
                {/* Date separator */}
                <div className="flex items-center justify-center my-4">
                  <div className="bg-muted px-3 py-1 rounded-full">
                    <span className="text-xs text-muted-foreground">
                      {formatDateHeader(group.date)}
                    </span>
                  </div>
                </div>

                {/* Messages for this date */}
                <div className="space-y-2">
                  {group.messages.map((msg) => {
                    const isMine = msg.sender_id === user?.id;
                    const hasCards = msg.cards && msg.cards.length > 0;
                    
                    return (
                      <motion.div
                        key={msg.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={cn(
                          'flex flex-col',
                          isMine ? 'items-end' : 'items-start'
                        )}
                      >
                        {/* Text content */}
                        {msg.content && msg.content !== 'Wysłano karty tarota' && (
                          <div 
                            className={cn(
                              'max-w-[80%] rounded-2xl px-4 py-2',
                              isMine 
                                ? 'bg-primary text-primary-foreground rounded-br-md' 
                                : 'bg-muted rounded-bl-md'
                            )}
                          >
                            <p className="text-sm whitespace-pre-wrap break-words">
                              {censorProfanity(msg.content)}
                            </p>
                            <div className={cn(
                              'flex items-center gap-1 mt-1',
                              isMine ? 'justify-end' : 'justify-start'
                            )}>
                              <span className={cn(
                                'text-[0.625rem]',
                                isMine ? 'text-primary-foreground/70' : 'text-muted-foreground'
                              )}>
                                {formatMessageTime(msg.created_at)}
                              </span>
                              {isMine && msg.is_read && (
                                <CheckCheck className="w-3 h-3 text-primary-foreground/70" />
                              )}
                            </div>
                          </div>
                        )}

                        {/* Cards */}
                        {hasCards && (
                          <div className={cn('mt-2', isMine ? 'self-end' : 'self-start')}>
                            <MessageCards 
                              cards={msg.cards!} 
                              onCardClick={handleCardClick}
                            />
                            {msg.content === 'Wysłano karty tarota' && (
                              <div className={cn(
                                'flex items-center gap-1 mt-1',
                                isMine ? 'justify-end' : 'justify-start'
                              )}>
                                <span className="text-[0.625rem] text-muted-foreground">
                                  {formatMessageTime(msg.created_at)}
                                </span>
                                {isMine && msg.is_read && (
                                  <CheckCheck className="w-3 h-3 text-primary" />
                                )}
                              </div>
                            )}
                          </div>
                        )}
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            ))}
            <AnimatePresence>
              {partnerIsTyping && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="flex justify-start"
                >
                  <div className="bg-muted rounded-2xl rounded-bl-md px-4 py-2">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <div className="flex gap-1">
                        <span className="h-2 w-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: '0ms' }} />
                        <span className="h-2 w-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: '150ms' }} />
                        <span className="h-2 w-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: '300ms' }} />
                      </div>
                      <span>{mentorName} {t('mentorConversation.isTyping')}</span>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
            <div ref={messagesEndRef} className="h-2" />
          </div>
        )}
      </ScrollArea>

      {/* Message input */}
      {conversationStatus === 'active' ? (
        <div className="bg-background p-4 pb-nav">
          <div className="flex gap-2 bg-card/90 backdrop-blur-md rounded-2xl border border-gold/20 p-2 shadow-lg items-end">
            {isMentor && (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setShowCardSelector(true)}
                className="text-gold hover:text-gold hover:bg-gold/10 shrink-0"
                title={t('mentorConversation.sendCards')}
              >
                <Sparkles className="w-5 h-5" />
              </Button>
            )}
            <Textarea
              value={newMessage}
              onChange={handleMessageChange}
              onKeyDown={handleKeyDown}
              placeholder={t('mentorConversation.placeholder')}
              className="min-h-[44px] max-h-[120px] bg-transparent border-0 resize-none focus-visible:ring-0 focus-visible:ring-offset-0 text-sm flex-1"
              rows={1}
            />
            <Button 
              onClick={handleSend} 
              disabled={!newMessage.trim() || sending}
              variant="ghost"
              size="icon"
              className="shrink-0 text-gold hover:text-gold hover:bg-gold/10"
            >
              <Send className="h-5 w-5" />
            </Button>
          </div>
        </div>
      ) : (
        <div className="bg-background p-4">
          <p className="text-center text-sm text-muted-foreground">
            {t('mentorConversation.closedStatus')}
          </p>
        </div>
      )}

      {/* Card selector dialog */}
      <CardSelectorDialog
        open={showCardSelector}
        onClose={() => setShowCardSelector(false)}
        onSendCards={handleSendCards}
      />

      {/* Card preview dialog */}
      {selectedCardForPreview && (
        <EnhancedCardPreviewDialog
          cardId={selectedCardForPreview.cardId}
          isReversed={selectedCardForPreview.isReversed}
          deckStyleId={selectedCardForPreview.deckStyleId}
          onClose={() => setSelectedCardForPreview(null)}
          showAIAnalysis={false}
        />
      )}
    </motion.div>
  );
}
