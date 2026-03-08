import { useState, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import { useToast } from '@/hooks/use-toast';
import { useLanguage } from '@/contexts/LanguageContext';
import { containsProfanity } from '@/lib/profanityFilter';
import { containsForbiddenTopic } from '@/lib/contentModeration';

export interface SpreadComment {
  id: string;
  spread_id: string;
  user_id: string;
  content: string;
  is_approved: boolean;
  is_flagged: boolean;
  parent_id: string | null;
  created_at: string;
  updated_at: string;
  author_name?: string;
  author_avatar?: string | null;
  reply_to_author?: string;
}

export function useSpreadComments(spreadId: string) {
  const { user } = useAuth();
  const { toast } = useToast();
  const { t } = useLanguage();
  const [comments, setComments] = useState<SpreadComment[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fetchComments = useCallback(async () => {
    if (!spreadId) return;
    
    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from('community_spread_comments')
        .select('*')
        .eq('spread_id', spreadId)
        .order('created_at', { ascending: false });

      if (error) throw error;

      // Fetch author profiles
      const rawUserIds: string[] = (data || []).map((c: any) => String(c.user_id));
      const userIds: string[] = Array.from(new Set(rawUserIds));
      const { data: profiles } = userIds.length > 0 
        ? await supabase
            .from('profiles')
            .select('user_id, display_name, avatar_url')
            .in('user_id', userIds)
        : { data: null };

      const profileMap = new Map(profiles?.map(p => [p.user_id, p]) || []);

      const commentsWithAuthors = (data || []).map((comment: any) => {
        const profile = profileMap.get(comment.user_id);
        // Find parent comment author name for replies
        let reply_to_author: string | undefined;
        if (comment.parent_id) {
          const parentComment = (data || []).find((c: any) => c.id === comment.parent_id);
          if (parentComment) {
            const parentProfile = profileMap.get(parentComment.user_id);
            reply_to_author = parentProfile?.display_name || 'Anonim';
          }
        }
        return {
          ...comment,
          author_name: profile?.display_name || 'Anonim',
          author_avatar: profile?.avatar_url || null,
          reply_to_author
        };
      }) as SpreadComment[];

      setComments(commentsWithAuthors);
    } catch (error) {
      console.error('Error fetching comments:', error);
    } finally {
      setIsLoading(false);
    }
  }, [spreadId]);

  const addComment = useCallback(async (content: string, parentId?: string) => {
    if (!user || !spreadId || !content.trim()) {
      toast({
        title: t('common.error'),
        description: t('spreadComments.loginToComment'),
        variant: 'destructive'
      });
      return false;
    }

    const trimmed = content.trim();

    // Content moderation
    if (containsProfanity(trimmed)) {
      toast({
        title: t('common.error'),
        description: t('spreadComments.profanityBlocked'),
        variant: 'destructive'
      });
      return false;
    }

    const forbiddenCheck = containsForbiddenTopic(trimmed);
    if (forbiddenCheck.hasForbidden) {
      toast({
        title: t('common.error'),
        description: t('spreadComments.forbiddenTopicBlocked'),
        variant: 'destructive'
      });
      return false;
    }

    setIsSubmitting(true);
    try {
      const insertData: any = {
        spread_id: spreadId,
        user_id: user.id,
        content: trimmed
      };
      if (parentId) {
        insertData.parent_id = parentId;
      }

      const { data, error } = await supabase
        .from('community_spread_comments')
        .insert(insertData)
        .select()
        .single();

      if (error) throw error;

      // Get current user's profile
      const { data: profile } = await supabase
        .from('profiles')
        .select('display_name, avatar_url')
        .eq('user_id', user.id)
        .single();

      // Find parent author name if reply
      let reply_to_author: string | undefined;
      if (parentId) {
        const parentComment = comments.find(c => c.id === parentId);
        reply_to_author = parentComment?.author_name || 'Anonim';
      }

      const newComment: SpreadComment = {
        ...data,
        author_name: profile?.display_name || 'Anonim',
        author_avatar: profile?.avatar_url || null,
        reply_to_author
      };

      // Add to beginning (newest first)
      setComments(prev => [newComment, ...prev]);

      toast({
        title: t('spreadComments.send'),
      });

      return true;
    } catch (error) {
      console.error('Error adding comment:', error);
      toast({
        title: t('common.error'),
        description: String(error),
        variant: 'destructive'
      });
      return false;
    } finally {
      setIsSubmitting(false);
    }
  }, [user, spreadId, toast, t, comments]);

  const deleteComment = useCallback(async (commentId: string) => {
    if (!user) return false;

    try {
      const { error } = await supabase
        .from('community_spread_comments')
        .delete()
        .eq('id', commentId)
        .eq('user_id', user.id);

      if (error) throw error;

      setComments(prev => prev.filter(c => c.id !== commentId));

      toast({
        title: t('spreadComments.delete'),
      });

      return true;
    } catch (error) {
      console.error('Error deleting comment:', error);
      toast({
        title: t('common.error'),
        variant: 'destructive'
      });
      return false;
    }
  }, [user, toast, t]);

  const flagComment = useCallback(async (commentId: string) => {
    try {
      const { error } = await supabase
        .from('community_spread_comments')
        .update({ is_flagged: true })
        .eq('id', commentId);

      if (error) throw error;

      setComments(prev => prev.map(c => 
        c.id === commentId ? { ...c, is_flagged: true } : c
      ));

      toast({
        title: t('spreadComments.report'),
      });

      return true;
    } catch (error) {
      console.error('Error flagging comment:', error);
      return false;
    }
  }, [toast, t]);

  return {
    comments,
    isLoading,
    isSubmitting,
    fetchComments,
    addComment,
    deleteComment,
    flagComment
  };
}
