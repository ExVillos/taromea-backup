import { useState, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from './use-toast';

export interface GuideReview {
  id: string;
  guide_id: string;
  user_id: string;
  journal_entry_id: string | null;
  rating: number;
  review_text: string | null;
  helpfulness: number | null;
  accuracy: number | null;
  communication: number | null;
  is_approved: boolean;
  is_flagged: boolean;
  flag_reason: string | null;
  moderated_by: string | null;
  moderated_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface CreateReviewData {
  guideId: string;
  journalEntryId?: string;
  rating: number;
  reviewText?: string;
  helpfulness?: number;
  accuracy?: number;
  communication?: number;
}

export interface GuideStats {
  totalReviews: number;
  approvedReviews: number;
  avgRating: number;
  avgHelpfulness: number | null;
  avgAccuracy: number | null;
  avgCommunication: number | null;
}


export function useGuideReviews() {
  const { toast } = useToast();
  const [reviews, setReviews] = useState<GuideReview[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Fetch reviews for a specific guide
  const fetchReviews = useCallback(async (guideId: string, includeUnapproved = false) => {
    setIsLoading(true);
    try {
      let query = supabase
        .from('guide_reviews')
        .select('*')
        .eq('guide_id', guideId)
        .order('created_at', { ascending: false });

      if (!includeUnapproved) {
        query = query.eq('is_approved', true);
      }

      const { data, error } = await query;

      if (error) throw error;

      setReviews(data || []);
      return data || [];
    } catch (err) {
      console.error('Error fetching reviews:', err);
      toast({
        title: 'Błąd',
        description: 'Nie udało się pobrać recenzji',
        variant: 'destructive'
      });
      return [];
    } finally {
      setIsLoading(false);
    }
  }, [toast]);

  // Fetch all reviews for moderation
  const fetchAllReviews = useCallback(async (filter: 'all' | 'pending' | 'approved' | 'flagged' = 'all') => {
    setIsLoading(true);
    try {
      let query = supabase
        .from('guide_reviews')
        .select('*')
        .order('created_at', { ascending: false });

      if (filter === 'pending') {
        query = query.eq('is_approved', false).eq('is_flagged', false);
      } else if (filter === 'approved') {
        query = query.eq('is_approved', true);
      } else if (filter === 'flagged') {
        query = query.eq('is_flagged', true);
      }

      const { data, error } = await query;

      if (error) throw error;

      setReviews(data || []);
      return data || [];
    } catch (err) {
      console.error('Error fetching reviews:', err);
      toast({
        title: 'Błąd',
        description: 'Nie udało się pobrać recenzji',
        variant: 'destructive'
      });
      return [];
    } finally {
      setIsLoading(false);
    }
  }, [toast]);

  // Create a new review
  const createReview = useCallback(async (data: CreateReviewData) => {
    setIsSubmitting(true);
    try {
      const { data: user } = await supabase.auth.getUser();
      if (!user.user) throw new Error('User not authenticated');

      const { data: result, error } = await supabase
        .from('guide_reviews')
        .insert({
          guide_id: data.guideId,
          user_id: user.user.id,
          journal_entry_id: data.journalEntryId || null,
          rating: data.rating,
          review_text: data.reviewText || null,
          helpfulness: data.helpfulness || null,
          accuracy: data.accuracy || null,
          communication: data.communication || null,
          is_approved: false,
          is_flagged: false
        })
        .select()
        .single();

      if (error) throw error;

      toast({
        title: 'Dziękujemy!',
        description: 'Twoja recenzja została wysłana do moderacji'
      });

      return result;
    } catch (err: unknown) {
      console.error('Error creating review:', err);
      const errorMessage = err instanceof Error && err.message.includes('duplicate') 
        ? 'Już dodałeś recenzję dla tego odczytu'
        : 'Nie udało się dodać recenzji';
      toast({
        title: 'Błąd',
        description: errorMessage,
        variant: 'destructive'
      });
      return null;
    } finally {
      setIsSubmitting(false);
    }
  }, [toast]);

  // Moderate a review (admin)
  const moderateReview = useCallback(async (reviewId: string, approved: boolean) => {
    try {
      const { data: user } = await supabase.auth.getUser();
      if (!user.user) throw new Error('User not authenticated');

      const { error } = await supabase
        .from('guide_reviews')
        .update({
          is_approved: approved,
          is_flagged: false,
          moderated_by: user.user.id,
          moderated_at: new Date().toISOString()
        })
        .eq('id', reviewId);

      if (error) throw error;

      setReviews(prev => prev.map(r => 
        r.id === reviewId 
          ? { ...r, is_approved: approved, is_flagged: false, moderated_by: user.user!.id, moderated_at: new Date().toISOString() }
          : r
      ));

      toast({
        title: 'Sukces',
        description: approved ? 'Recenzja zatwierdzona' : 'Recenzja odrzucona'
      });

      return true;
    } catch (err) {
      console.error('Error moderating review:', err);
      toast({
        title: 'Błąd',
        description: 'Nie udało się zmoderować recenzji',
        variant: 'destructive'
      });
      return false;
    }
  }, [toast]);

  // Flag a review
  const flagReview = useCallback(async (reviewId: string, reason: string) => {
    try {
      const { error } = await supabase
        .from('guide_reviews')
        .update({
          is_flagged: true,
          flag_reason: reason
        })
        .eq('id', reviewId);

      if (error) throw error;

      setReviews(prev => prev.map(r => 
        r.id === reviewId 
          ? { ...r, is_flagged: true, flag_reason: reason }
          : r
      ));

      toast({
        title: 'Zgłoszono',
        description: 'Recenzja została zgłoszona do moderacji'
      });

      return true;
    } catch (err) {
      console.error('Error flagging review:', err);
      toast({
        title: 'Błąd',
        description: 'Nie udało się zgłosić recenzji',
        variant: 'destructive'
      });
      return false;
    }
  }, [toast]);

  // Delete a review (admin)
  const deleteReview = useCallback(async (reviewId: string) => {
    try {
      const { error } = await supabase
        .from('guide_reviews')
        .delete()
        .eq('id', reviewId);

      if (error) throw error;

      setReviews(prev => prev.filter(r => r.id !== reviewId));

      toast({
        title: 'Sukces',
        description: 'Recenzja została usunięta'
      });

      return true;
    } catch (err) {
      console.error('Error deleting review:', err);
      toast({
        title: 'Błąd',
        description: 'Nie udało się usunąć recenzji',
        variant: 'destructive'
      });
      return false;
    }
  }, [toast]);

  // Get stats for a guide
  const getGuideStats = useCallback(async (guideId: string): Promise<GuideStats | null> => {
    try {
      const { data, error } = await supabase
        .from('guide_reviews')
        .select('rating, helpfulness, accuracy, communication, is_approved')
        .eq('guide_id', guideId);

      if (error) throw error;

      if (!data || data.length === 0) {
        return {
          totalReviews: 0,
          approvedReviews: 0,
          avgRating: 0,
          avgHelpfulness: null,
          avgAccuracy: null,
          avgCommunication: null
        };
      }

      const approved = data.filter(r => r.is_approved);
      const avgRating = approved.length > 0 
        ? approved.reduce((sum, r) => sum + r.rating, 0) / approved.length 
        : 0;

      const helpfulnessRatings = approved.filter(r => r.helpfulness !== null);
      const accuracyRatings = approved.filter(r => r.accuracy !== null);
      const communicationRatings = approved.filter(r => r.communication !== null);

      return {
        totalReviews: data.length,
        approvedReviews: approved.length,
        avgRating: Math.round(avgRating * 10) / 10,
        avgHelpfulness: helpfulnessRatings.length > 0 
          ? Math.round(helpfulnessRatings.reduce((sum, r) => sum + r.helpfulness!, 0) / helpfulnessRatings.length * 10) / 10
          : null,
        avgAccuracy: accuracyRatings.length > 0 
          ? Math.round(accuracyRatings.reduce((sum, r) => sum + r.accuracy!, 0) / accuracyRatings.length * 10) / 10
          : null,
        avgCommunication: communicationRatings.length > 0 
          ? Math.round(communicationRatings.reduce((sum, r) => sum + r.communication!, 0) / communicationRatings.length * 10) / 10
          : null
      };
    } catch (err) {
      console.error('Error getting guide stats:', err);
      return null;
    }
  }, []);

  // Check if user already reviewed this reading
  const hasUserReviewed = useCallback(async (guideId: string, journalEntryId?: string): Promise<boolean> => {
    try {
      const { data: user } = await supabase.auth.getUser();
      if (!user.user) return false;

      let query = supabase
        .from('guide_reviews')
        .select('id')
        .eq('guide_id', guideId)
        .eq('user_id', user.user.id);

      if (journalEntryId) {
        query = query.eq('journal_entry_id', journalEntryId);
      }

      const { data, error } = await query.maybeSingle();

      if (error) throw error;

      return !!data;
    } catch (err) {
      console.error('Error checking review status:', err);
      return false;
    }
  }, []);

  return {
    reviews,
    isLoading,
    isSubmitting,
    fetchReviews,
    fetchAllReviews,
    createReview,
    moderateReview,
    flagReview,
    deleteReview,
    getGuideStats,
    hasUserReviewed,
  };
}
