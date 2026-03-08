import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from './useAuth';

export interface LessonProgress {
  lesson_id: string;
  completed_at: string;
  quiz_score: number | null;
  exercises_completed: string[];
}

export function useLearnProgress() {
  const { user } = useAuth();
  const [progress, setProgress] = useState<LessonProgress[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchProgress = useCallback(async () => {
    if (!user) {
      setProgress([]);
      setLoading(false);
      return;
    }

    try {
      const { data, error } = await supabase
        .from('lesson_progress')
        .select('lesson_id, completed_at, quiz_score, exercises_completed')
        .eq('user_id', user.id);

      if (error) throw error;
      
      setProgress(
        (data || []).map((item) => ({
          lesson_id: item.lesson_id,
          completed_at: item.completed_at,
          quiz_score: item.quiz_score,
          exercises_completed: (item.exercises_completed as string[]) || [],
        }))
      );
    } catch (err) {
      console.error('Error fetching lesson progress:', err);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    fetchProgress();
  }, [fetchProgress]);

  const markLessonCompleted = useCallback(async (lessonId: string, quizScore?: number) => {
    if (!user) return { error: 'Not authenticated' };

    try {
      const existingProgress = progress.find(p => p.lesson_id === lessonId);
      
      if (existingProgress) {
        const { error } = await supabase
          .from('lesson_progress')
          .update({
            completed_at: new Date().toISOString(),
            quiz_score: quizScore ?? existingProgress.quiz_score,
          })
          .eq('user_id', user.id)
          .eq('lesson_id', lessonId);

        if (error) throw error;
      } else {
        const { error } = await supabase
          .from('lesson_progress')
          .insert({
            user_id: user.id,
            lesson_id: lessonId,
            quiz_score: quizScore ?? null,
            exercises_completed: [],
          });

        if (error) throw error;
      }

      await fetchProgress();
      return { error: null };
    } catch (err) {
      console.error('Error marking lesson completed:', err);
      return { error: err instanceof Error ? err.message : 'Failed to save progress' };
    }
  }, [user, progress, fetchProgress]);

  const markExerciseCompleted = useCallback(async (lessonId: string, exerciseId: string) => {
    if (!user) return { error: 'Not authenticated' };

    try {
      const existingProgress = progress.find(p => p.lesson_id === lessonId);
      const currentExercises = existingProgress?.exercises_completed || [];
      
      if (currentExercises.includes(exerciseId)) {
        return { error: null }; // Already completed
      }

      const updatedExercises = [...currentExercises, exerciseId];

      if (existingProgress) {
        const { error } = await supabase
          .from('lesson_progress')
          .update({ exercises_completed: updatedExercises })
          .eq('user_id', user.id)
          .eq('lesson_id', lessonId);

        if (error) throw error;
      } else {
        const { error } = await supabase
          .from('lesson_progress')
          .insert({
            user_id: user.id,
            lesson_id: lessonId,
            exercises_completed: updatedExercises,
          });

        if (error) throw error;
      }

      await fetchProgress();
      return { error: null };
    } catch (err) {
      console.error('Error marking exercise completed:', err);
      return { error: err instanceof Error ? err.message : 'Failed to save progress' };
    }
  }, [user, progress, fetchProgress]);

  const isLessonCompleted = useCallback((lessonId: string) => {
    return progress.some(p => p.lesson_id === lessonId);
  }, [progress]);

  const isExerciseCompleted = useCallback((lessonId: string, exerciseId: string) => {
    const lessonProgress = progress.find(p => p.lesson_id === lessonId);
    return lessonProgress?.exercises_completed?.includes(exerciseId) || false;
  }, [progress]);

  const getLessonQuizScore = useCallback((lessonId: string) => {
    return progress.find(p => p.lesson_id === lessonId)?.quiz_score ?? null;
  }, [progress]);

  const getOverallProgress = useCallback((totalLessons: number) => {
    if (totalLessons === 0) return 0;
    return Math.round((progress.length / totalLessons) * 100);
  }, [progress]);

  const resetProgress = useCallback(async () => {
    if (!user) return { error: 'Not authenticated' };

    try {
      const { error } = await supabase
        .from('lesson_progress')
        .delete()
        .eq('user_id', user.id);

      if (error) throw error;
      
      setProgress([]);
      return { error: null };
    } catch (err) {
      console.error('Error resetting progress:', err);
      return { error: err instanceof Error ? err.message : 'Failed to reset progress' };
    }
  }, [user]);

  const isExamPassed = useCallback((moduleIndex: number) => {
    const examId = `exam-module-${moduleIndex}`;
    const examProgress = progress.find(p => p.lesson_id === examId);
    return examProgress !== undefined && (examProgress.quiz_score ?? 0) >= 16;
  }, [progress]);

  const getExamScore = useCallback((moduleIndex: number) => {
    const examId = `exam-module-${moduleIndex}`;
    return progress.find(p => p.lesson_id === examId)?.quiz_score ?? null;
  }, [progress]);

  const saveExamResult = useCallback(async (moduleIndex: number, score: number) => {
    const examId = `exam-module-${moduleIndex}`;
    return markLessonCompleted(examId, score);
  }, [markLessonCompleted]);

  return {
    progress,
    loading,
    markLessonCompleted,
    markExerciseCompleted,
    isLessonCompleted,
    isExerciseCompleted,
    getLessonQuizScore,
    getOverallProgress,
    resetProgress,
    isExamPassed,
    getExamScore,
    saveExamResult,
    refetch: fetchProgress,
  };
}
