import { useState, useCallback, useRef } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { CustomField } from './useCustomSpreads';
import { Guide } from '@/data/guides';

interface StepGuidanceRequest {
  step: 'description' | 'fields' | 'mentor' | 'draw' | 'reveal' | 'reading';
  spreadName: string;
  spreadDescription?: string;
  language: string;
}

interface IntentValidationResult {
  isValid: boolean;
  message: string;
  suggestion?: string;
}

interface GuideSuggestionResult {
  guideId?: string;
  mentorId?: string; // backward compatibility
  reason: string;
  confidence: 'high' | 'medium' | 'low';
}

// Backward compatibility alias
type MentorSuggestionResult = GuideSuggestionResult;

interface FieldHelpResult {
  message: string;
}

interface PreparationResult {
  message: string;
}

export function useFlowGuidance() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const cache = useRef<Map<string, unknown>>(new Map());

  const getCacheKey = (mode: string, ...params: unknown[]) => {
    return `${mode}:${JSON.stringify(params)}`;
  };

  const callGuidanceAPI = useCallback(async (body: Record<string, unknown>) => {
    const { data, error } = await supabase.functions.invoke('generate-flow-guidance', {
      body,
    });

    if (error) throw error;
    if (!data.success) throw new Error(data.error || 'Unknown error');
    return data.data;
  }, []);

  const getStepGuidance = useCallback(async (request: StepGuidanceRequest): Promise<string | null> => {
    const cacheKey = getCacheKey('step_intro', request.step, request.spreadName, request.language);
    const cached = cache.current.get(cacheKey);
    if (cached) return cached as string;

    setIsLoading(true);
    setError(null);

    try {
      const result = await callGuidanceAPI({
        mode: 'step_intro',
        step: request.step,
        spreadName: request.spreadName,
        spreadDescription: request.spreadDescription,
        language: request.language,
      });

      const message = result.message || null;
      if (message) {
        cache.current.set(cacheKey, message);
      }
      return message;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
      return null;
    } finally {
      setIsLoading(false);
    }
  }, [callGuidanceAPI]);

  const validateUserIntent = useCallback(async (
    question: string,
    spreadName: string,
    spreadDescription: string | undefined,
    language: string
  ): Promise<IntentValidationResult | null> => {
    if (!question.trim()) return null;

    setIsLoading(true);
    setError(null);

    try {
      const result = await callGuidanceAPI({
        mode: 'validate_intent',
        spreadName,
        spreadDescription,
        userQuestion: question,
        language,
      });

      return result as IntentValidationResult;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
      return null;
    } finally {
      setIsLoading(false);
    }
  }, [callGuidanceAPI]);

  const suggestGuide = useCallback(async (
    spreadName: string,
    customFieldValues: Record<string, string | boolean>,
    guides: Guide[],
    language: string
  ): Promise<GuideSuggestionResult | null> => {
    const cacheKey = getCacheKey('guide_match', spreadName, customFieldValues, language);
    const cached = cache.current.get(cacheKey);
    if (cached) return cached as GuideSuggestionResult;

    setIsLoading(true);
    setError(null);

    try {
      const guideData = guides.map(g => ({
        id: g.id,
        name: g.fullName || g.name,
        description: g.description,
        style: g.style,
      }));

      const result = await callGuidanceAPI({
        mode: 'guide_match',
        spreadName,
        customFieldValues,
        guides: guideData,
        language,
      });

      // Handle both guideId and mentorId from API response
      const resultId = result.guideId || result.mentorId;
      if (resultId) {
        const normalizedResult = { ...result, guideId: resultId, mentorId: resultId };
        cache.current.set(cacheKey, normalizedResult);
        return normalizedResult as GuideSuggestionResult;
      }
      return result as GuideSuggestionResult;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
      return null;
    } finally {
      setIsLoading(false);
    }
  }, [callGuidanceAPI]);

  // Backward compatibility alias
  const suggestMentor = suggestGuide;

  const getFieldHelp = useCallback(async (
    field: CustomField,
    spreadName: string,
    language: string
  ): Promise<FieldHelpResult | null> => {
    const cacheKey = getCacheKey('field_help', field.id, spreadName, language);
    const cached = cache.current.get(cacheKey);
    if (cached) return cached as FieldHelpResult;

    setIsLoading(true);
    setError(null);

    try {
      const result = await callGuidanceAPI({
        mode: 'field_help',
        spreadName,
        fieldName: field.label || field.id,
        fieldPurpose: field.purpose,
        language,
      });

      if (result.message) {
        cache.current.set(cacheKey, result);
      }
      return result as FieldHelpResult;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
      return null;
    } finally {
      setIsLoading(false);
    }
  }, [callGuidanceAPI]);

  const getPreparation = useCallback(async (
    spreadName: string,
    spreadDescription: string | undefined,
    userQuestion: string | undefined,
    language: string
  ): Promise<PreparationResult | null> => {
    const cacheKey = getCacheKey('pre_interpretation', spreadName, userQuestion, language);
    const cached = cache.current.get(cacheKey);
    if (cached) return cached as PreparationResult;

    setIsLoading(true);
    setError(null);

    try {
      const result = await callGuidanceAPI({
        mode: 'pre_interpretation',
        spreadName,
        spreadDescription,
        userQuestion,
        language,
      });

      if (result.message) {
        cache.current.set(cacheKey, result);
      }
      return result as PreparationResult;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
      return null;
    } finally {
      setIsLoading(false);
    }
  }, [callGuidanceAPI]);

  const clearCache = useCallback(() => {
    cache.current.clear();
  }, []);

  return {
    getStepGuidance,
    validateUserIntent,
    suggestGuide,
    suggestMentor, // backward compatibility
    getFieldHelp,
    getPreparation,
    isLoading,
    error,
    clearCache,
  };
}
