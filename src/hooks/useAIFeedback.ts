import { useState, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/hooks/useAuth';

export interface AIFeedback {
  id: string;
  user_id: string;
  journal_entry_id?: string | null;
  reading_type: 'spread' | 'chat' | 'card-of-day';
  guide_id?: string | null;
  /** @deprecated Use guide_id instead */
  mentor_id?: string | null;
  helpful: boolean;
  comment?: string | null;
  flagged_as_harmful: boolean;
  flag_reason?: string | null;
  reviewed: boolean;
  reviewed_by?: string | null;
  reviewed_at?: string | null;
  created_at: string;
  updated_at: string;
}

export interface FeedbackStats {
  total: number;
  helpful: number;
  notHelpful: number;
  flagged: number;
  pendingReview: number;
  helpfulPercentage: number;
}

export interface SubmitFeedbackData {
  journalEntryId?: string;
  readingType: 'spread' | 'chat' | 'card-of-day';
  guideId?: string;
  /** @deprecated Use guideId instead */
  mentorId?: string;
  helpful: boolean;
  comment?: string;
  flaggedAsHarmful?: boolean;
  flagReason?: string;
}

export function useAIFeedback() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedbackList, setFeedbackList] = useState<AIFeedback[]>([]);
  const [stats, setStats] = useState<FeedbackStats | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const { user } = useAuth();

  const submitFeedback = useCallback(async (data: SubmitFeedbackData): Promise<boolean> => {
    if (!user) {
      toast({
        title: 'Błąd',
        description: 'Musisz być zalogowany, aby wysłać feedback',
        variant: 'destructive'
      });
      return false;
    }

    setIsSubmitting(true);
    try {
      // Support both guideId and legacy mentorId
      const effectiveGuideId = data.guideId || data.mentorId;
      
      const { error } = await supabase
        .from('ai_feedback')
        .insert({
          user_id: user.id,
          journal_entry_id: data.journalEntryId || null,
          reading_type: data.readingType,
          guide_id: effectiveGuideId || null,
          helpful: data.helpful,
          comment: data.comment || null,
          flagged_as_harmful: data.flaggedAsHarmful || false,
          flag_reason: data.flagReason || null
        });

      if (error) throw error;

      return true;
    } catch (error) {
      console.error('Error submitting feedback:', error);
      toast({
        title: 'Błąd',
        description: 'Nie udało się wysłać feedbacku',
        variant: 'destructive'
      });
      return false;
    } finally {
      setIsSubmitting(false);
    }
  }, [user, toast]);

  const fetchFeedbackStats = useCallback(async (): Promise<FeedbackStats | null> => {
    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from('ai_feedback')
        .select('helpful, flagged_as_harmful, reviewed');

      if (error) throw error;

      const total = data?.length || 0;
      const helpful = data?.filter(f => f.helpful).length || 0;
      const notHelpful = data?.filter(f => !f.helpful).length || 0;
      const flagged = data?.filter(f => f.flagged_as_harmful).length || 0;
      const pendingReview = data?.filter(f => f.flagged_as_harmful && !f.reviewed).length || 0;

      const calculatedStats: FeedbackStats = {
        total,
        helpful,
        notHelpful,
        flagged,
        pendingReview,
        helpfulPercentage: total > 0 ? Math.round((helpful / total) * 100) : 0
      };

      setStats(calculatedStats);
      return calculatedStats;
    } catch (error) {
      console.error('Error fetching feedback stats:', error);
      return null;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const fetchPendingReviews = useCallback(async (): Promise<AIFeedback[]> => {
    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from('ai_feedback')
        .select('*')
        .eq('flagged_as_harmful', true)
        .eq('reviewed', false)
        .order('created_at', { ascending: false });

      if (error) throw error;

      const typedData = (data || []) as AIFeedback[];
      setFeedbackList(typedData);
      return typedData;
    } catch (error) {
      console.error('Error fetching pending reviews:', error);
      return [];
    } finally {
      setIsLoading(false);
    }
  }, []);

  const fetchAllFeedback = useCallback(async (filters?: {
    guideId?: string;
    readingType?: string;
    flaggedOnly?: boolean;
    pendingOnly?: boolean;
  }): Promise<AIFeedback[]> => {
    setIsLoading(true);
    try {
      let query = supabase
        .from('ai_feedback')
        .select('*')
        .order('created_at', { ascending: false });

      if (filters?.guideId) {
        query = query.eq('guide_id', filters.guideId);
      }
      if (filters?.readingType) {
        query = query.eq('reading_type', filters.readingType);
      }
      if (filters?.flaggedOnly) {
        query = query.eq('flagged_as_harmful', true);
      }
      if (filters?.pendingOnly) {
        query = query.eq('reviewed', false);
      }

      const { data, error } = await query;

      if (error) throw error;

      const typedData = (data || []) as AIFeedback[];
      setFeedbackList(typedData);
      return typedData;
    } catch (error) {
      console.error('Error fetching feedback:', error);
      return [];
    } finally {
      setIsLoading(false);
    }
  }, []);

  const markAsReviewed = useCallback(async (feedbackId: string): Promise<boolean> => {
    if (!user) return false;

    try {
      const { error } = await supabase
        .from('ai_feedback')
        .update({
          reviewed: true,
          reviewed_by: user.id,
          reviewed_at: new Date().toISOString()
        })
        .eq('id', feedbackId);

      if (error) throw error;

      setFeedbackList(prev => prev.map(f => 
        f.id === feedbackId 
          ? { ...f, reviewed: true, reviewed_by: user.id, reviewed_at: new Date().toISOString() }
          : f
      ));

      toast({
        title: 'Oznaczono jako przejrzane',
        description: 'Feedback został oznaczony jako przejrzany'
      });

      return true;
    } catch (error) {
      console.error('Error marking as reviewed:', error);
      toast({
        title: 'Błąd',
        description: 'Nie udało się oznaczyć jako przejrzane',
        variant: 'destructive'
      });
      return false;
    }
  }, [user, toast]);

  const deleteFeedback = useCallback(async (feedbackId: string): Promise<boolean> => {
    try {
      const { error } = await supabase
        .from('ai_feedback')
        .delete()
        .eq('id', feedbackId);

      if (error) throw error;

      setFeedbackList(prev => prev.filter(f => f.id !== feedbackId));

      toast({
        title: 'Usunięto',
        description: 'Feedback został usunięty'
      });

      return true;
    } catch (error) {
      console.error('Error deleting feedback:', error);
      toast({
        title: 'Błąd',
        description: 'Nie udało się usunąć feedbacku',
        variant: 'destructive'
      });
      return false;
    }
  }, [toast]);

  return {
    isSubmitting,
    isLoading,
    feedbackList,
    stats,
    submitFeedback,
    fetchFeedbackStats,
    fetchPendingReviews,
    fetchAllFeedback,
    markAsReviewed,
    deleteFeedback
  };
}
