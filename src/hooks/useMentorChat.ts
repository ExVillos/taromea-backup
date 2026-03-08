import { useState, useEffect, useCallback, useRef } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from './useAuth';
import { toast } from 'sonner';
import type { Json } from '@/integrations/supabase/types';

interface MentorProfile {
  user_id: string;
  display_name: string | null;
  languages?: string[];
}

interface MentorConversation {
  id: string;
  user_id: string;
  mentor_id: string;
  status: 'active' | 'closed' | 'archived';
  created_at: string;
  updated_at: string;
  mentor_display_name?: string;
  user_display_name?: string;
  mentor_avatar_url?: string | null;
  user_avatar_url?: string | null;
  last_message?: string;
  unread_count?: number;
}

export interface MessageCard {
  cardId: string;
  isReversed: boolean;
  deckStyleId: string;
}

export interface MentorMessage {
  id: string;
  conversation_id: string;
  sender_id: string;
  content: string;
  cards?: MessageCard[];
  is_read: boolean;
  created_at: string;
}

export function useMentorChat() {
  const { user } = useAuth();
  const [mentors, setMentors] = useState<MentorProfile[]>([]);
  const [conversations, setConversations] = useState<MentorConversation[]>([]);
  const [messages, setMessages] = useState<MentorMessage[]>([]);
  const [activeConversation, setActiveConversation] = useState<MentorConversation | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isMentor, setIsMentor] = useState(false);

  // Check if current user is a mentor
  useEffect(() => {
    const checkMentorRole = async () => {
      if (!user) {
        setIsMentor(false);
        return;
      }

      const { data, error } = await supabase
        .from('user_roles')
        .select('role')
        .eq('user_id', user.id)
        .eq('role', 'mentor');

      if (!error && data && data.length > 0) {
        setIsMentor(true);
      } else {
        setIsMentor(false);
      }
    };

    checkMentorRole();
  }, [user]);

  const mentorListLoadedRef = useRef(false);

  // Fetch available mentors
  const fetchMentors = useCallback(async () => {
    if (!mentorListLoadedRef.current) setIsLoading(true);
    try {
      // Get all users with mentor role
      const { data: mentorRoles, error: rolesError } = await supabase
        .from('user_roles')
        .select('user_id')
        .eq('role', 'mentor');

      if (rolesError) throw rolesError;

      if (mentorRoles && mentorRoles.length > 0) {
        const mentorIds = mentorRoles.map(r => r.user_id);
        
        // Get profiles and mentor_profiles in parallel
        const [profilesResult, mentorProfilesResult] = await Promise.all([
          supabase
            .from('profiles')
            .select('user_id, display_name')
            .in('user_id', mentorIds),
          supabase
            .from('mentor_profiles')
            .select('user_id, languages')
            .in('user_id', mentorIds)
        ]);

        if (profilesResult.error) throw profilesResult.error;
        
        // Build languages map from mentor_profiles
        const languagesMap = new Map<string, string[]>(
          (mentorProfilesResult.data || []).map(mp => [mp.user_id, (mp.languages as string[]) || []])
        );

        const enrichedMentors: MentorProfile[] = (profilesResult.data || []).map(p => ({
          ...p,
          languages: languagesMap.get(p.user_id) || []
        }));
        
        setMentors(enrichedMentors);
      } else {
        setMentors([]);
      }
    } catch (err) {
      console.error('Error fetching mentors:', err);
      toast.error('Nie udało się pobrać listy mentorów');
    } finally {
      setIsLoading(false);
      mentorListLoadedRef.current = true;
    }
  }, []);

  // Fetch user's conversations - optimized to avoid N+1 queries
  const mentorConversationsLoadedRef = useRef(false);

  const fetchConversations = useCallback(async () => {
    if (!user) return;
    
    // Only show loading skeleton on first load
    if (!mentorConversationsLoadedRef.current) setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from('mentor_conversations')
        .select('*')
        .or(`user_id.eq.${user.id},mentor_id.eq.${user.id}`)
        .order('updated_at', { ascending: false });

      if (error) throw error;

      if (data && data.length > 0) {
        const conversationIds = data.map(c => c.id);
        const userIds = [...new Set(data.flatMap(c => [c.user_id, c.mentor_id]))];
        
        // Fetch all data in parallel instead of N+1 queries
        const [profilesResult, messagesResult] = await Promise.all([
          supabase
            .from('user_public_profiles')
            .select('user_id, display_name, avatar_url')
            .in('user_id', userIds),
          supabase
            .from('mentor_messages')
            .select('conversation_id, content, is_read, sender_id, created_at')
            .in('conversation_id', conversationIds)
            .order('created_at', { ascending: false })
        ]);

        const profileMap = new Map(
          profilesResult.data?.map(p => [p.user_id, { display_name: p.display_name, avatar_url: p.avatar_url }]) || []
        );

        // Group messages by conversation and compute last message + unread count
        const messagesByConversation = new Map<string, {
          lastMessage: string | undefined;
          unreadCount: number;
        }>();

        // Process messages once instead of multiple queries
        const messageData = messagesResult.data || [];
        for (const conv of data) {
          const convMessages = messageData.filter(m => m.conversation_id === conv.id);
          const lastMsg = convMessages[0]; // Already sorted by created_at desc
          const unreadCount = convMessages.filter(
            m => !m.is_read && m.sender_id !== user.id
          ).length;
          
          messagesByConversation.set(conv.id, {
            lastMessage: lastMsg?.content,
            unreadCount
          });
        }

        const enrichedConversations = data.map(conv => {
          const msgData = messagesByConversation.get(conv.id) || { lastMessage: undefined, unreadCount: 0 };
          const mentorProfile = profileMap.get(conv.mentor_id);
          const userProfile = profileMap.get(conv.user_id);
          return {
            ...conv,
            mentor_display_name: mentorProfile?.display_name || 'Mentor',
            user_display_name: userProfile?.display_name || 'Użytkownik',
            mentor_avatar_url: mentorProfile?.avatar_url || null,
            user_avatar_url: userProfile?.avatar_url || null,
            last_message: msgData.lastMessage,
            unread_count: msgData.unreadCount
          } as MentorConversation;
        });

        setConversations(enrichedConversations);
      } else {
        setConversations([]);
      }
    } catch (err) {
      console.error('Error fetching conversations:', err);
    } finally {
      setIsLoading(false);
      mentorConversationsLoadedRef.current = true;
    }
  }, [user]);

  // Start a new conversation with a mentor
  const startConversation = useCallback(async (mentorId: string) => {
    if (!user) return null;

    try {
      // Check if conversation already exists
      const { data: existingList, error: checkError } = await supabase
        .from('mentor_conversations')
        .select('*')
        .eq('user_id', user.id)
        .eq('mentor_id', mentorId)
        .eq('status', 'active');

      if (checkError) {
        console.error('Error checking existing conversation:', checkError);
      }

      const existing = existingList?.[0] || null;

      if (existing) {
        return existing;
      }

      // Create new conversation
      const { data, error } = await supabase
        .from('mentor_conversations')
        .insert({
          user_id: user.id,
          mentor_id: mentorId
        })
        .select()
        .single();

      if (error) throw error;

      toast.success('Rozpoczęto nową rozmowę');
      await fetchConversations();
      return data;
    } catch (err) {
      console.error('Error starting conversation:', err);
      toast.error('Nie udało się rozpocząć rozmowy');
      return null;
    }
  }, [user, fetchConversations]);

  // Fetch messages for a conversation
  const fetchMessages = useCallback(async (conversationId: string) => {
    try {
      const { data, error } = await supabase
        .from('mentor_messages')
        .select('*')
        .eq('conversation_id', conversationId)
        .order('created_at', { ascending: true });

      if (error) throw error;
      
      // Transform data to match MentorMessage interface
      const transformedMessages: MentorMessage[] = (data || []).map(msg => ({
        id: msg.id,
        conversation_id: msg.conversation_id,
        sender_id: msg.sender_id,
        content: msg.content,
        cards: msg.cards as unknown as MessageCard[] | undefined,
        is_read: msg.is_read,
        created_at: msg.created_at
      }));
      
      setMessages(transformedMessages);

      // Mark messages as read
      if (user) {
        await supabase
          .from('mentor_messages')
          .update({ is_read: true })
          .eq('conversation_id', conversationId)
          .neq('sender_id', user.id);
      }
    } catch (err) {
      console.error('Error fetching messages:', err);
    }
  }, [user]);

  // Send a message
  const sendMessage = useCallback(async (conversationId: string, content: string, cards?: MessageCard[]) => {
    if (!user || (!content.trim() && (!cards || cards.length === 0))) return;

    try {
      const messageData: {
        conversation_id: string;
        sender_id: string;
        content: string;
        cards?: Json;
      } = {
        conversation_id: conversationId,
        sender_id: user.id,
        content: content.trim() || (cards && cards.length > 0 ? 'Wysłano karty tarota' : '')
      };

      if (cards && cards.length > 0) {
        messageData.cards = cards as unknown as Json;
      }

      const { error } = await supabase
        .from('mentor_messages')
        .insert(messageData);

      if (error) throw error;

      // Update conversation updated_at
      await supabase
        .from('mentor_conversations')
        .update({ updated_at: new Date().toISOString() })
        .eq('id', conversationId);

      await fetchMessages(conversationId);
    } catch (err) {
      console.error('Error sending message:', err);
      toast.error('Nie udało się wysłać wiadomości');
    }
  }, [user, fetchMessages]);

  // Send only cards
  const sendCardsMessage = useCallback(async (conversationId: string, cards: MessageCard[]) => {
    return sendMessage(conversationId, '', cards);
  }, [sendMessage]);

  // Close conversation
  const closeConversation = useCallback(async (conversationId: string) => {
    try {
      const { error } = await supabase
        .from('mentor_conversations')
        .update({ status: 'closed' })
        .eq('id', conversationId);

      if (error) throw error;
      toast.success('Rozmowa została zamknięta');
      await fetchConversations();
    } catch (err) {
      console.error('Error closing conversation:', err);
      toast.error('Nie udało się zamknąć rozmowy');
    }
  }, [fetchConversations]);

  // Delete conversation
  const deleteConversation = useCallback(async (conversationId: string) => {
    if (!user) return { error: 'Not authenticated' };

    try {
      // Delete all messages in conversation
      await supabase
        .from('mentor_messages')
        .delete()
        .eq('conversation_id', conversationId);

      // Delete the conversation
      const { error } = await supabase
        .from('mentor_conversations')
        .delete()
        .eq('id', conversationId);

      if (error) throw error;

      // Update local state
      setConversations(prev => prev.filter(c => c.id !== conversationId));
      
      return { error: null };
    } catch (err) {
      console.error('Error deleting conversation:', err);
      toast.error('Nie udało się usunąć rozmowy');
      return { error: err instanceof Error ? err.message : 'Failed to delete' };
    }
  }, [user]);

  // Subscribe to realtime messages
  useEffect(() => {
    if (!activeConversation) return;

    const channel = supabase
      .channel(`mentor_messages_${activeConversation.id}`)
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'mentor_messages',
          filter: `conversation_id=eq.${activeConversation.id}`
        },
        (payload) => {
          const newMessage = payload.new as MentorMessage;
          setMessages(prev => [...prev, newMessage]);
          
          // Mark as read if not from current user
          if (user && newMessage.sender_id !== user.id) {
            supabase
              .from('mentor_messages')
              .update({ is_read: true })
              .eq('id', newMessage.id);
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [activeConversation, user]);

  return {
    mentors,
    conversations,
    messages,
    activeConversation,
    isLoading,
    isMentor,
    fetchMentors,
    fetchConversations,
    startConversation,
    fetchMessages,
    sendMessage,
    sendCardsMessage,
    closeConversation,
    deleteConversation,
    setActiveConversation
  };
}
