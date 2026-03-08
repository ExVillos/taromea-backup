import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Megaphone, Send, Shield, ChevronLeft, MoreVertical, Trash2, Flag } from 'lucide-react';
import { ReportMessageDialog } from './ReportMessageDialog';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { ScrollArea } from '@/components/ui/scroll-area';
import { UserAvatar } from '@/components/UserAvatar';
import { useLanguage } from '@/contexts/LanguageContext';
import { UserMessage, useUserMessages } from '@/hooks/useUserMessages';
import { supabase } from '@/integrations/supabase/client';
import { format, isToday, isYesterday } from 'date-fns';
import { pl, enUS } from 'date-fns/locale';
import { toast } from 'sonner';
import type { User as SupabaseUser } from '@supabase/supabase-js';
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

interface ConversationViewProps {
  conversationPartnerId: string;
  conversationPartnerName: string;
  conversationPartnerAvatarUrl?: string;
  partnerIsAdmin?: boolean;
  isSystemConversation?: boolean;
  onBack: () => void;
  onViewProfile: (userId: string) => void;
  user: SupabaseUser | null;
}

export function ConversationView({ 
  conversationPartnerId, 
  conversationPartnerName, 
  conversationPartnerAvatarUrl,
  partnerIsAdmin,
  isSystemConversation,
  onBack, 
  onViewProfile, 
  user 
}: ConversationViewProps) {
  const { t, language } = useLanguage();
  const { sendMessage, markAsRead, deleteConversation } = useUserMessages();
  const [messages, setMessages] = useState<UserMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [newMessage, setNewMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [partnerIsTyping, setPartnerIsTyping] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [showReportDialog, setShowReportDialog] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const typingTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const presenceChannelRef = useRef<ReturnType<typeof supabase.channel> | null>(null);
  const dateLocale = language === 'pl' ? pl : enUS;

  const handleDeleteConversation = async () => {
    setDeleting(true);
    const { error } = await deleteConversation(conversationPartnerId);
    setDeleting(false);
    setShowDeleteConfirm(false);
    
    if (error) {
      toast.error(t('conversation.messageError'));
    } else {
      toast.success(t('conversation.conversationDeleted'));
      onBack();
    }
  };

  const fetchConversation = useCallback(async () => {
    if (!user) return;

    try {
      let query = supabase.from('user_messages').select('*');
      
      if (conversationPartnerId === 'system') {
        // For system messages - fetch all where user is sender OR recipient
        query = query
          .or(`recipient_id.eq.${user.id},sender_id.eq.${user.id}`)
          .eq('recipient_type', 'system');
      } else {
        // Standard query for normal conversations - exclude system messages
        query = query
          .or(`and(sender_id.eq.${user.id},recipient_id.eq.${conversationPartnerId}),and(sender_id.eq.${conversationPartnerId},recipient_id.eq.${user.id})`)
          .neq('recipient_type', 'system');
      }

      const { data, error } = await query
        .order('created_at', { ascending: true });

      if (error) throw error;

      // Filter out deleted messages based on perspective
      const filteredMessages = (data || []).filter(msg => {
        if (msg.sender_id === user.id) {
          return !msg.is_deleted_by_sender;
        } else {
          return !msg.is_deleted_by_recipient;
        }
      });

      // Mark unread messages as read
      const unreadMessages = filteredMessages.filter(
        m => m.recipient_id === user.id && !m.is_read
      );
      
      for (const msg of unreadMessages) {
        await markAsRead(msg.id);
      }

      setMessages(filteredMessages as UserMessage[]);
    } catch (err) {
      console.error('Error fetching conversation:', err);
    } finally {
      setLoading(false);
    }
  }, [user, conversationPartnerId, markAsRead]);

  useEffect(() => {
    fetchConversation();
  }, [fetchConversation]);

  // Scroll to bottom when messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Realtime subscription for new messages in this conversation
  useEffect(() => {
    if (!user) return;

    // For system messages, subscribe to all system messages involving this user
    if (conversationPartnerId === 'system') {
      const channel = supabase
        .channel(`system_messages_${user.id}`)
        .on(
          'postgres_changes',
          {
            event: 'INSERT',
            schema: 'public',
            table: 'user_messages',
          },
          (payload) => {
            const newMsg = payload.new as UserMessage;
            // Check if this is a system message involving the current user
            if (newMsg.recipient_type === 'system' && 
                (newMsg.recipient_id === user.id || newMsg.sender_id === user.id)) {
              setMessages(prev => {
                if (prev.some(m => m.id === newMsg.id)) return prev;
                return [...prev, newMsg];
              });
              // Mark as read only if user is the recipient
              if (newMsg.recipient_id === user.id) {
                markAsRead(newMsg.id);
              }
            }
          }
        )
        .subscribe();

      return () => {
        supabase.removeChannel(channel);
      };
    }

    // Standard subscription for normal conversations
    const channel = supabase
      .channel(`conversation_${user.id}_${conversationPartnerId}`)
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'user_messages',
        },
        (payload) => {
          const newMsg = payload.new as UserMessage;
          // Exclude system messages from normal conversations
          if (newMsg.recipient_type === 'system') return;
          
          // Check if message is part of this conversation
          const isInConversation = 
            (newMsg.sender_id === user.id && newMsg.recipient_id === conversationPartnerId) ||
            (newMsg.sender_id === conversationPartnerId && newMsg.recipient_id === user.id);
          
          if (isInConversation) {
            setMessages(prev => {
              if (prev.some(m => m.id === newMsg.id)) return prev;
              return [...prev, newMsg];
            });
            
            // Mark as read if we're the recipient
            if (newMsg.recipient_id === user.id) {
              markAsRead(newMsg.id);
            }
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [user, conversationPartnerId, markAsRead]);

  // Supabase Presence for typing indicator - skip for system conversations
  useEffect(() => {
    // Skip for system conversations - there's no partner to type
    if (!user || conversationPartnerId === 'system') return;

    const channelName = `typing_${[user.id, conversationPartnerId].sort().join('_')}`;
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
  }, [user, conversationPartnerId]);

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
    
    // Set typing status to true
    updateTypingStatus(true);
    
    // Clear previous timeout
    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }
    
    // Set timeout - after 2 seconds of inactivity, set typing to false
    typingTimeoutRef.current = setTimeout(() => {
      updateTypingStatus(false);
    }, 2000);
  };

  const handleSend = async () => {
    if (!newMessage.trim() || sending) return;

    // Clear typing status
    updateTypingStatus(false);
    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }

    setSending(true);
    const { error } = await sendMessage(
      conversationPartnerId,
      partnerIsAdmin ? 'admin' : 'user',
      language === 'pl' ? 'Re: Wiadomość' : 'Re: Message',
      newMessage.trim()
    );
    setSending(false);

    if (error) {
      toast.error(t('conversation.messageError'));
    } else {
      setNewMessage('');
      // Refresh to get the sent message
      fetchConversation();
    }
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
      if (isToday(date)) return t('conversation.today');
      if (isYesterday(date)) return t('conversation.yesterday');
      return format(date, 'PP', { locale: dateLocale });
    } catch {
      return dateStr;
    }
  };

  // Group messages by date
  const groupedMessages: { date: string; messages: UserMessage[] }[] = [];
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
            
            {isSystemConversation ? (
              /* System conversation - no clickable profile */
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-full bg-amber-500/10 flex items-center justify-center">
                  <Megaphone className="h-5 w-5 text-amber-500" />
                </div>
                <div className="text-left">
                  <h2 className="font-semibold flex items-center gap-1">
                    {conversationPartnerName}
                    <Megaphone className="h-3 w-3 text-amber-500" />
                  </h2>
                  <p className="text-xs text-muted-foreground">
                    {t('conversation.systemMessage')}
                  </p>
                </div>
              </div>
            ) : (
              <button 
                onClick={() => onViewProfile(conversationPartnerId)}
                className="flex items-center gap-2 hover:opacity-80 transition-opacity"
              >
                <UserAvatar
                  avatarUrl={conversationPartnerAvatarUrl}
                  displayName={conversationPartnerName}
                  size="md"
                />
                <div className="text-left">
                  <h2 className="font-semibold flex items-center gap-1">
                    {conversationPartnerName}
                    {partnerIsAdmin && (
                      <Shield className="h-3 w-3 text-primary" />
                    )}
                  </h2>
                  <p className="text-xs text-muted-foreground">
                    {t('conversation.clickToViewProfile')}
                  </p>
                </div>
              </button>
            )}
          </div>

          {/* Options menu - show delete only for system conversations, full menu for others */}
          {isSystemConversation ? (
            <Button 
              variant="ghost" 
              size="icon"
              onClick={() => setShowDeleteConfirm(true)}
              title={t('conversation.deleteConversation')}
            >
              <Trash2 className="h-5 w-5 text-muted-foreground" />
            </Button>
          ) : (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon">
                  <MoreVertical className="h-5 w-5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem 
                  onClick={() => setShowReportDialog(true)}
                >
                  <Flag className="h-4 w-4 mr-2" />
                  {t('conversation.reportConversation')}
                </DropdownMenuItem>
                <DropdownMenuItem 
                  onClick={() => setShowDeleteConfirm(true)}
                  className="text-destructive focus:text-destructive"
                >
                  <Trash2 className="h-4 w-4 mr-2" />
                  {t('conversation.deleteConversation')}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>
      </div>

      {/* Delete confirmation dialog */}
      <AlertDialog open={showDeleteConfirm} onOpenChange={setShowDeleteConfirm}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{t('conversation.deleteConfirmTitle')}</AlertDialogTitle>
            <AlertDialogDescription>
              {t('conversation.deleteConfirmDescription')}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={deleting}>{t('conversation.cancel')}</AlertDialogCancel>
            <AlertDialogAction 
              onClick={handleDeleteConversation}
              disabled={deleting}
              className="bg-destructive hover:bg-destructive/90"
            >
              {deleting ? (
                <div className="animate-spin h-4 w-4 border-2 border-current border-t-transparent rounded-full" />
              ) : (
                t('conversation.delete')
              )}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Report dialog */}
      {user && (
        <ReportMessageDialog
          open={showReportDialog}
          onOpenChange={setShowReportDialog}
          conversationPartnerId={conversationPartnerId}
          conversationPartnerName={conversationPartnerName}
          userId={user.id}
          latestMessageId={messages[messages.length - 1]?.id}
        />
      )}

      <ScrollArea className="flex-1 p-4" ref={scrollAreaRef}>
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin h-6 w-6 border-2 border-primary border-t-transparent rounded-full" />
          </div>
        ) : messages.length === 0 ? (
          <div className="text-center py-12 text-muted-foreground">
            {t('conversation.noMessages')}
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
                    const isSystemMsg = msg.recipient_type === 'system';
                    
                    return (
                      <motion.div
                        key={msg.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`flex ${isMine ? 'justify-end' : 'justify-start'}`}
                      >
                        <div 
                          className={`max-w-[80%] rounded-2xl px-4 py-2 ${
                            isMine 
                              ? 'bg-primary text-primary-foreground rounded-br-md' 
                              : isSystemMsg
                                ? 'bg-amber-500/10 border border-amber-500/20 rounded-bl-md'
                                : 'bg-muted rounded-bl-md'
                          }`}
                        >
                          {/* Subject for system messages */}
                          {isSystemMsg && msg.subject && (
                            <div className="flex items-center gap-2 mb-1 pb-1 border-b border-amber-500/20">
                              <Megaphone className="h-3 w-3 text-amber-500 shrink-0" />
                              <span className="text-sm font-semibold text-amber-600 dark:text-amber-400">
                                {msg.subject}
                              </span>
                            </div>
                          )}
                          <p className="text-sm whitespace-pre-wrap break-words">
                            {msg.content}
                          </p>
                          <p className={`text-[0.625rem] mt-1 ${
                            isMine ? 'text-primary-foreground/70' : 'text-muted-foreground'
                          }`}>
                            {formatMessageTime(msg.created_at)}
                          </p>
                        </div>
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
                      <span>{conversationPartnerName} {t('conversation.isTyping')}</span>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
            <div ref={messagesEndRef} className="h-2" />
          </div>
        )}
      </ScrollArea>

      {/* Message input - hide for system conversations */}
      {!isSystemConversation && (
        <div className="bg-background p-4 pb-nav">
          <div className="flex gap-2 bg-card/90 backdrop-blur-md rounded-2xl border border-gold/20 p-2 shadow-lg items-end">
            <Textarea
              value={newMessage}
              onChange={handleMessageChange}
              onKeyDown={handleKeyDown}
              placeholder={t('conversation.placeholder')}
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
      )}
    </motion.div>
  );
}
