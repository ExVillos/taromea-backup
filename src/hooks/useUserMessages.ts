import { useState, useEffect, useCallback, useRef } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from './useAuth';
import { useLanguage } from '@/contexts/LanguageContext';
import { toast } from 'sonner';
import { RealtimeChannel } from '@supabase/supabase-js';
import { sanitizeTextInput, sanitizeUuid, stripHtml } from '@/lib/inputSanitizer';

// Removed: Auto-refresh interval is now replaced by realtime-only updates
// Fallback polling only when realtime fails
const FALLBACK_REFRESH_INTERVAL_MS = 120000; // 2 minutes fallback

export type RecipientType = 'user' | 'admin' | 'mentor' | 'system';

export interface UserMessage {
  id: string;
  sender_id: string;
  recipient_id: string;
  recipient_type: RecipientType;
  subject: string;
  content: string;
  is_read: boolean;
  is_deleted_by_sender: boolean;
  is_deleted_by_recipient: boolean;
  parent_message_id: string | null;
  created_at: string;
  updated_at: string;
  // Joined data
  sender_name?: string;
  sender_avatar_url?: string;
  recipient_name?: string;
  recipient_avatar_url?: string;
}

export function useUserMessages() {
  const { user } = useAuth();
  const { language } = useLanguage();
  const [inboxMessages, setInboxMessages] = useState<UserMessage[]>([]);
  const [sentMessages, setSentMessages] = useState<UserMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [unreadCount, setUnreadCount] = useState(0);
  
  // Use ref to avoid re-render loops when blocked users change
  const blockedUserIdsRef = useRef<string[]>([]);

  // Fetch blocked users and return the IDs (internal use)
  const fetchBlockedUsersInternal = useCallback(async (): Promise<string[]> => {
    if (!user) return [];

    try {
      const { data } = await supabase
        .from('blocked_users')
        .select('blocked_user_id')
        .eq('user_id', user.id);

      const ids = (data || []).map(b => b.blocked_user_id);
      blockedUserIdsRef.current = ids;
      return ids;
    } catch (err) {
      console.error('Error fetching blocked users:', err);
      return blockedUserIdsRef.current;
    }
  }, [user]);

  const fetchInbox = useCallback(async (blockedIds?: string[]) => {
    if (!user) return;

    // Use provided blockedIds or fallback to ref
    const blocked = blockedIds ?? blockedUserIdsRef.current;

    try {
      const { data, error } = await supabase
        .from('user_messages')
        .select('*')
        .eq('recipient_id', user.id)
        .eq('is_deleted_by_recipient', false)
        .order('created_at', { ascending: false });

      if (error) throw error;
      
      // Fetch sender names from profiles
      let messages = data as UserMessage[];
      
      // Filter out messages from blocked users
      messages = messages.filter(m => !blocked.includes(m.sender_id));
      
      const senderIds = [...new Set(messages.map(m => m.sender_id))];
      
      if (senderIds.length > 0) {
        const { data: profiles } = await supabase
          .from('user_public_profiles')
          .select('user_id, display_name, avatar_url')
          .in('user_id', senderIds);
        
        const profileMap = new Map(
          profiles?.map(p => [p.user_id, { display_name: p.display_name, avatar_url: p.avatar_url }]) || []
        );
        
        messages.forEach(msg => {
          const profile = profileMap.get(msg.sender_id);
          msg.sender_name = profile?.display_name || 'Nieznany użytkownik';
          msg.sender_avatar_url = profile?.avatar_url || undefined;
        });
      }
      
      // Only update state if data actually changed to prevent unnecessary re-renders
      setInboxMessages(prev => {
        const prevIds = prev.map(m => `${m.id}-${m.is_read}`).join(',');
        const newIds = messages.map(m => `${m.id}-${m.is_read}`).join(',');
        if (prevIds === newIds) return prev;
        return messages;
      });
      
      setUnreadCount(messages.filter(m => !m.is_read).length);
    } catch (err) {
      console.error('Error fetching inbox:', err);
    }
  }, [user]);

  const fetchSent = useCallback(async () => {
    if (!user) return;

    try {
      const { data, error } = await supabase
        .from('user_messages')
        .select('*')
        .eq('sender_id', user.id)
        .eq('is_deleted_by_sender', false)
        .order('created_at', { ascending: false });

      if (error) throw error;
      
      // Fetch recipient names from profiles
      const messages = data as UserMessage[];
      const recipientIds = [...new Set(messages.map(m => m.recipient_id))];
      
      if (recipientIds.length > 0) {
        const { data: profiles } = await supabase
          .from('user_public_profiles')
          .select('user_id, display_name, avatar_url')
          .in('user_id', recipientIds);
        
        const profileMap = new Map(
          profiles?.map(p => [p.user_id, { display_name: p.display_name, avatar_url: p.avatar_url }]) || []
        );
        
        messages.forEach(msg => {
          const profile = profileMap.get(msg.recipient_id);
          msg.recipient_name = profile?.display_name || 'Nieznany użytkownik';
          msg.recipient_avatar_url = profile?.avatar_url || undefined;
        });
      }
      
      // Only update state if data actually changed
      setSentMessages(prev => {
        const prevIds = prev.map(m => m.id).join(',');
        const newIds = messages.map(m => m.id).join(',');
        if (prevIds === newIds) return prev;
        return messages;
      });
    } catch (err) {
      console.error('Error fetching sent messages:', err);
    }
  }, [user]);

  const fetchAll = useCallback(async () => {
    setLoading(true);
    // Fetch blocked users first and pass to fetchInbox
    const blockedIds = await fetchBlockedUsersInternal();
    await Promise.all([fetchInbox(blockedIds), fetchSent()]);
    setLoading(false);
  }, [fetchBlockedUsersInternal, fetchInbox, fetchSent]);

  // Initial fetch
  useEffect(() => {
    if (user) {
      fetchAll();
    } else {
      setInboxMessages([]);
      setSentMessages([]);
      setLoading(false);
    }
  }, [user, fetchAll]);

  // Fallback polling only when realtime might have issues
  // Realtime subscription handles most updates, this is just a safety net
  const realtimeActiveRef = useRef(false);
  
  useEffect(() => {
    if (!user) return;

    // Only poll if realtime is not actively working
    const intervalId = setInterval(async () => {
      if (realtimeActiveRef.current) return; // Skip if realtime is active
      
      // Silent refresh - don't show loading state
      const blockedIds = await fetchBlockedUsersInternal();
      await Promise.all([fetchInbox(blockedIds), fetchSent()]);
    }, FALLBACK_REFRESH_INTERVAL_MS);

    return () => clearInterval(intervalId);
  }, [user, fetchBlockedUsersInternal, fetchInbox, fetchSent]);

  // Realtime subscription for new messages
  useEffect(() => {
    if (!user) return;

    let channel: RealtimeChannel | null = null;
    let isMounted = true;

    const setupRealtime = () => {
      if (!isMounted) return;
      
      channel = supabase
        .channel(`user_messages_${user.id}`)
        .on(
          'postgres_changes',
          {
            event: 'INSERT',
            schema: 'public',
            table: 'user_messages',
            filter: `recipient_id=eq.${user.id}`
          },
          async (payload) => {
            if (!isMounted) return;
            
            const newMessage = payload.new as any;
            
            // Check if sender is blocked
            if (blockedUserIdsRef.current.includes(newMessage.sender_id)) {
              return;
            }

            // Fetch sender name
            const { data: senderProfile } = await supabase
              .from('profiles')
              .select('display_name')
              .eq('user_id', newMessage.sender_id)
              .maybeSingle();

            if (!isMounted) return;

            const messageWithName: UserMessage = {
              ...newMessage,
              sender_name: senderProfile?.display_name || 'Nieznany użytkownik'
            };

            // Add to inbox
            setInboxMessages(prev => {
              // Check if already exists
              if (prev.some(m => m.id === messageWithName.id)) return prev;
              return [messageWithName, ...prev];
            });

            // Update unread count
            if (!newMessage.is_read) {
              setUnreadCount(prev => prev + 1);
            }

            // Show toast notification
            toast.info(
              language === 'pl' ? 'Nowa wiadomość' : 'New message',
              {
                description: `${messageWithName.sender_name}: ${newMessage.subject}`,
                duration: 5000
              }
            );
          }
        )
        .on(
          'postgres_changes',
          {
            event: 'UPDATE',
            schema: 'public',
            table: 'user_messages',
            filter: `recipient_id=eq.${user.id}`
          },
          (payload) => {
            if (!isMounted) return;
            const updatedMessage = payload.new as any;
            setInboxMessages(prev =>
              prev.map(m => m.id === updatedMessage.id ? { ...m, ...updatedMessage } : m)
            );
          }
        )
        .subscribe((status) => {
          realtimeActiveRef.current = status === 'SUBSCRIBED';
          if (status === 'CLOSED' || status === 'TIMED_OUT') {
            console.warn('Realtime disconnected, falling back to polling');
          }
        });
    };

    setupRealtime();

    return () => {
      isMounted = false;
      if (channel) {
        supabase.removeChannel(channel);
        channel = null;
      }
    };
  }, [user, language]);

  const sendMessage = useCallback(async (
    recipientId: string,
    recipientType: RecipientType,
    subject: string,
    content: string,
    parentMessageId?: string
  ) => {
    if (!user) return { error: 'Not authenticated' };

    // Sanitize all inputs
    const sanitizedRecipientId = sanitizeUuid(recipientId);
    const sanitizedSubject = sanitizeTextInput(subject).slice(0, 200);
    const sanitizedContent = stripHtml(sanitizeTextInput(content)).slice(0, 10000);
    const sanitizedParentId = parentMessageId ? sanitizeUuid(parentMessageId) : null;

    if (!sanitizedRecipientId) {
      return { error: 'Invalid recipient' };
    }

    if (!sanitizedSubject || !sanitizedContent) {
      return { error: language === 'pl' 
        ? 'Temat i treść są wymagane' 
        : 'Subject and content are required' 
      };
    }

    try {
      // Check if recipient has blocked the sender
      const { data: blockedByRecipient } = await supabase
        .from('blocked_users')
        .select('id')
        .eq('user_id', sanitizedRecipientId)
        .eq('blocked_user_id', user.id)
        .single();

      if (blockedByRecipient) {
        return { error: language === 'pl' 
          ? 'Nie możesz wysłać wiadomości do tego użytkownika' 
          : 'You cannot send a message to this user' 
        };
      }

      // Get sender name for notification
      const { data: senderProfile } = await supabase
        .from('profiles')
        .select('display_name')
        .eq('user_id', user.id)
        .single();

      const senderName = senderProfile?.display_name || 'Użytkownik';

      // Insert message with sanitized content
      const { data: messageData, error } = await supabase
        .from('user_messages')
        .insert({
          sender_id: user.id,
          recipient_id: sanitizedRecipientId,
          recipient_type: recipientType,
          subject: sanitizedSubject,
          content: sanitizedContent,
          parent_message_id: sanitizedParentId
        })
        .select('id')
        .single();

      if (error) throw error;

      // Create push notification for recipient with sanitized data
      const newMessageTranslations: Record<string, string> = {
        pl: 'Nowa wiadomość', en: 'New message', de: 'Neue Nachricht', nl: 'Nieuw bericht',
        ru: 'Новое сообщение', uk: 'Нове повідомлення', pt: 'Nova mensagem', it: 'Nuovo messaggio',
        es: 'Nuevo mensaje', fr: 'Nouveau message', sv: 'Nytt meddelande', no: 'Ny melding'
      };
      await supabase.from('user_notifications').insert({
        user_id: sanitizedRecipientId,
        type: 'new_message',
        title: newMessageTranslations[language] || newMessageTranslations.en,
        description: `${senderName}: ${sanitizedSubject.slice(0, 100)}`,
        metadata: { 
          message_id: messageData.id, 
          sender_id: user.id,
          sender_name: senderName
        }
      });
      
      await fetchSent();
      return { error: null };
    } catch (err) {
      console.error('Error sending message:', err);
      return { error: err instanceof Error ? err.message : 'Failed to send message' };
    }
  }, [user, fetchSent, language]);

  const markAsRead = useCallback(async (messageId: string) => {
    if (!user) return;

    try {
      const { error } = await supabase
        .from('user_messages')
        .update({ is_read: true })
        .eq('id', messageId)
        .eq('recipient_id', user.id);

      if (error) throw error;
      
      setInboxMessages(prev => 
        prev.map(m => m.id === messageId ? { ...m, is_read: true } : m)
      );
      setUnreadCount(prev => Math.max(0, prev - 1));
    } catch (err) {
      console.error('Error marking message as read:', err);
    }
  }, [user]);

  const deleteMessage = useCallback(async (messageId: string, isSent: boolean) => {
    if (!user) return;

    try {
      const updateField = isSent ? 'is_deleted_by_sender' : 'is_deleted_by_recipient';
      const { error } = await supabase
        .from('user_messages')
        .update({ [updateField]: true })
        .eq('id', messageId);

      if (error) throw error;
      
      if (isSent) {
        setSentMessages(prev => prev.filter(m => m.id !== messageId));
      } else {
        const message = inboxMessages.find(m => m.id === messageId);
        setInboxMessages(prev => prev.filter(m => m.id !== messageId));
        if (message && !message.is_read) {
          setUnreadCount(prev => Math.max(0, prev - 1));
        }
      }
    } catch (err) {
      console.error('Error deleting message:', err);
    }
  }, [user, inboxMessages]);

  const deleteConversation = useCallback(async (partnerId: string): Promise<{ error: string | null }> => {
    if (!user) return { error: 'Not authenticated' };

    try {
      let messages: { id: string; sender_id: string; recipient_id: string; recipient_type?: string }[] = [];

      if (partnerId === 'system') {
        // Delete all system messages for this user
        const { data, error: fetchError } = await supabase
          .from('user_messages')
          .select('id, sender_id, recipient_id, recipient_type')
          .eq('recipient_id', user.id)
          .eq('recipient_type', 'system');

        if (fetchError) throw fetchError;
        messages = data || [];

        // Mark all system messages as deleted
        for (const msg of messages) {
          await supabase
            .from('user_messages')
            .update({ is_deleted_by_recipient: true })
            .eq('id', msg.id);
        }

        // Update local state - remove system messages
        setInboxMessages(prev => 
          prev.filter(m => m.recipient_type !== 'system')
        );
      } else {
        // Get all messages in the conversation (excluding system messages)
        const { data, error: fetchError } = await supabase
          .from('user_messages')
          .select('id, sender_id, recipient_id, recipient_type')
          .or(`and(sender_id.eq.${user.id},recipient_id.eq.${partnerId}),and(sender_id.eq.${partnerId},recipient_id.eq.${user.id})`)
          .neq('recipient_type', 'system');

        if (fetchError) throw fetchError;
        messages = data || [];

        // Update each message based on perspective
        for (const msg of messages) {
          const updateField = msg.sender_id === user.id 
            ? 'is_deleted_by_sender' 
            : 'is_deleted_by_recipient';
          
          await supabase
            .from('user_messages')
            .update({ [updateField]: true })
            .eq('id', msg.id);
        }

        // Update local state
        setInboxMessages(prev => 
          prev.filter(m => m.sender_id !== partnerId || m.recipient_type === 'system')
        );
        setSentMessages(prev => 
          prev.filter(m => m.recipient_id !== partnerId)
        );
      }

      // Update unread count
      const deletedUnread = messages.filter(
        m => m.recipient_id === user.id
      );
      if (deletedUnread.length > 0) {
        setUnreadCount(prev => Math.max(0, prev - deletedUnread.length));
      }

      return { error: null };
    } catch (err) {
      console.error('Error deleting conversation:', err);
      return { error: err instanceof Error ? err.message : 'Failed to delete conversation' };
    }
  }, [user]);

  const getAdminUsers = useCallback(async (): Promise<{ id: string; name: string }[]> => {
    try {
      // Use security definer function to bypass RLS on user_roles
      const { data: roleData, error } = await supabase
        .rpc('get_user_ids_by_role', { _role: 'admin' });

      if (error) throw error;
      
      const adminIds = (roleData || []).map((r: { user_id: string }) => r.user_id);
      
      if (adminIds.length === 0) return [];
      
      const { data: profiles } = await supabase
        .from('user_public_profiles')
        .select('user_id, display_name')
        .in('user_id', adminIds);
      
      return profiles?.map(p => ({
        id: p.user_id,
        name: p.display_name || 'Administrator'
      })) || [];
    } catch (err) {
      console.error('Error fetching admins:', err);
      return [];
    }
  }, []);

  const getMentorUsers = useCallback(async (): Promise<{ id: string; name: string }[]> => {
    try {
      // Use security definer function to bypass RLS on user_roles
      const { data: roleData, error } = await supabase
        .rpc('get_user_ids_by_role', { _role: 'mentor' });

      if (error) throw error;
      
      const mentorIds = (roleData || []).map((r: { user_id: string }) => r.user_id);
      
      if (mentorIds.length === 0) return [];
      
      const { data: profiles } = await supabase
        .from('user_public_profiles')
        .select('user_id, display_name')
        .in('user_id', mentorIds);
      
      return profiles?.map(p => ({
        id: p.user_id,
        name: p.display_name || 'Mentor'
      })) || [];
    } catch (err) {
      console.error('Error fetching mentors:', err);
      return [];
    }
  }, []);

  const searchUsers = useCallback(async (query: string): Promise<{ id: string; name: string; isAdmin?: boolean; roles?: string[] }[]> => {
    if (!query || query.length < 1) return [];

    try {
      const { data, error } = await supabase
        .from('user_public_profiles')
        .select('user_id, display_name')
        .ilike('display_name', `%${query}%`)
        .limit(10);

      if (error) throw error;

      // Fetch all roles for found users using security definer function
      const userIds = data?.map(p => p.user_id) || [];
      const { data: userRoles } = await supabase
        .rpc('get_roles_for_users', { _user_ids: userIds });
      
      const rolesMap = new Map<string, string[]>();
      (userRoles || []).forEach(r => {
        const existing = rolesMap.get(r.user_id) || [];
        existing.push(r.role);
        rolesMap.set(r.user_id, existing);
      });
      
      // Filter out blocked users (allow searching self), include roles
      return data
        ?.filter(p => !blockedUserIdsRef.current.includes(p.user_id))
        .map(p => ({
          id: p.user_id,
          name: p.display_name || 'Użytkownik',
          isAdmin: rolesMap.get(p.user_id)?.includes('admin') || false,
          roles: rolesMap.get(p.user_id) || []
        })) || [];
    } catch (err) {
      console.error('Error searching users:', err);
      return [];
    }
  }, [user]);

  // Get conversation messages between current user and a partner
  const getConversationMessages = useCallback(async (partnerId: string): Promise<UserMessage[]> => {
    if (!user) return [];

    try {
      let query = supabase
        .from('user_messages')
        .select('*');

      if (partnerId === 'system') {
        // For system messages - get all where user is sender OR recipient
        query = query
          .or(`recipient_id.eq.${user.id},sender_id.eq.${user.id}`)
          .eq('recipient_type', 'system');
      } else {
        // Standard query for normal conversations, excluding system messages
        query = query
          .or(`and(sender_id.eq.${user.id},recipient_id.eq.${partnerId}),and(sender_id.eq.${partnerId},recipient_id.eq.${user.id})`)
          .neq('recipient_type', 'system');
      }

      const { data, error } = await query.order('created_at', { ascending: true });

      if (error) throw error;

      // Filter out deleted messages based on perspective
      return (data || []).filter(msg => {
        if (msg.sender_id === user.id) {
          return !msg.is_deleted_by_sender;
        } else {
          return !msg.is_deleted_by_recipient;
        }
      }) as UserMessage[];
    } catch (err) {
      console.error('Error fetching conversation:', err);
      return [];
    }
  }, [user]);

  // Get grouped conversations (unique partners with last message)
  const getConversations = useCallback(async (): Promise<{
    partnerId: string;
    partnerName: string;
    partnerAvatarUrl?: string;
    partnerIsAdmin: boolean;
    isSystemConversation?: boolean;
    lastMessage: UserMessage;
    unreadCount: number;
  }[]> => {
    if (!user) return [];

    try {
      // First fetch all messages involving the user
      const { data: allMessages, error } = await supabase
        .from('user_messages')
        .select('*')
        .or(`sender_id.eq.${user.id},recipient_id.eq.${user.id}`)
        .order('created_at', { ascending: false });

      if (error) throw error;

      // Filter out blocked users and deleted messages
      const blockedIds = blockedUserIdsRef.current;
      const messages = (allMessages || []).filter(msg => {
        const partnerId = msg.sender_id === user.id ? msg.recipient_id : msg.sender_id;
        if (blockedIds.includes(partnerId)) return false;
        
        if (msg.sender_id === user.id) {
          return !msg.is_deleted_by_sender;
        } else {
          return !msg.is_deleted_by_recipient;
        }
      }) as UserMessage[];

      // Group by partner - separate system messages from personal messages
      const conversationsMap = new Map<string, {
        partnerId: string;
        isSystemConversation: boolean;
        messages: UserMessage[];
      }>();

      messages.forEach(msg => {
        const isSystemMessage = msg.recipient_type === 'system';
        // Use 'system' as key for all system messages, otherwise use actual partner ID
        const conversationKey = isSystemMessage 
          ? 'system' 
          : (msg.sender_id === user.id ? msg.recipient_id : msg.sender_id);
        
        if (!conversationsMap.has(conversationKey)) {
          conversationsMap.set(conversationKey, { 
            partnerId: conversationKey, 
            isSystemConversation: isSystemMessage,
            messages: [] 
          });
        }
        conversationsMap.get(conversationKey)!.messages.push(msg);
      });

      // Get partner info (exclude 'system' key)
      const partnerIds = Array.from(conversationsMap.keys()).filter(id => id !== 'system');

      let profileMap = new Map<string, { display_name: string | null; avatar_url: string | null }>();
      let adminIds = new Set<string>();

      if (partnerIds.length > 0) {
        const { data: profiles } = await supabase
          .from('user_public_profiles')
          .select('user_id, display_name, avatar_url')
          .in('user_id', partnerIds);

        const { data: adminRoles } = await supabase
          .from('user_roles')
          .select('user_id')
          .eq('role', 'admin')
          .in('user_id', partnerIds);

        profileMap = new Map(profiles?.map(p => [p.user_id, { display_name: p.display_name, avatar_url: p.avatar_url }]) || []);
        adminIds = new Set(adminRoles?.map(r => r.user_id) || []);
      }

      // Build final conversations array
      const conversations = Array.from(conversationsMap.values()).map(conv => {
        const unreadCount = conv.messages.filter(
          m => m.recipient_id === user.id && !m.is_read
        ).length;

        // For system conversations, don't fetch profile
        if (conv.isSystemConversation) {
          return {
            partnerId: 'system',
            partnerName: 'Administracja',
            partnerAvatarUrl: undefined,
            partnerIsAdmin: false,
            isSystemConversation: true,
            lastMessage: conv.messages[0],
            unreadCount
          };
        }
        
        const partnerProfile = profileMap.get(conv.partnerId);
        return {
          partnerId: conv.partnerId,
          partnerName: partnerProfile?.display_name || 'Nieznany użytkownik',
          partnerAvatarUrl: partnerProfile?.avatar_url || undefined,
          partnerIsAdmin: adminIds.has(conv.partnerId),
          isSystemConversation: false,
          lastMessage: conv.messages[0], // Already sorted by created_at desc
          unreadCount
        };
      });

      // Sort by last message date
      conversations.sort((a, b) => 
        new Date(b.lastMessage.created_at).getTime() - new Date(a.lastMessage.created_at).getTime()
      );

      return conversations;
    } catch (err) {
      console.error('Error fetching conversations:', err);
      return [];
    }
  }, [user]);

  return {
    user,
    inboxMessages,
    sentMessages,
    loading,
    unreadCount,
    sendMessage,
    markAsRead,
    deleteMessage,
    deleteConversation,
    getAdminUsers,
    getMentorUsers,
    searchUsers,
    getConversationMessages,
    getConversations,
    refetch: fetchAll
  };
}
