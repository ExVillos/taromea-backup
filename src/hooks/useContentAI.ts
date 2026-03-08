import { useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

export interface TitleSuggestion {
  title: string;
  excerpt: string;
  keywords: string[];
}

export interface ContentDraft {
  title: string;
  excerpt: string;
  content: string;
  suggestedTags: string[];
}

export function useContentAI() {
  const [isGenerating, setIsGenerating] = useState(false);
  const { toast } = useToast();

  const suggestTitles = async (
    keywords: string[],
    contentType: string,
    language: string = 'pl'
  ): Promise<TitleSuggestion[]> => {
    setIsGenerating(true);
    try {
      const { data, error } = await supabase.functions.invoke('generate-content', {
        body: {
          action: 'suggest_titles',
          keywords,
          contentType,
          language
        }
      });

      if (error) throw error;
      return data.suggestions || [];
    } catch (error) {
      console.error('Error suggesting titles:', error);
      toast({
        title: 'Błąd',
        description: 'Nie udało się wygenerować sugestii tytułów',
        variant: 'destructive'
      });
      return [];
    } finally {
      setIsGenerating(false);
    }
  };

  const generateExcerpt = async (
    title: string,
    contentType: string,
    language: string = 'pl'
  ): Promise<string> => {
    setIsGenerating(true);
    try {
      const { data, error } = await supabase.functions.invoke('generate-content', {
        body: {
          action: 'generate_excerpt',
          title,
          contentType,
          language
        }
      });

      if (error) throw error;
      return data.excerpt || '';
    } catch (error) {
      console.error('Error generating excerpt:', error);
      toast({
        title: 'Błąd',
        description: 'Nie udało się wygenerować opisu',
        variant: 'destructive'
      });
      return '';
    } finally {
      setIsGenerating(false);
    }
  };

  const generateDraft = async (
    topic: string,
    contentType: string,
    keywords: string[],
    language: string = 'pl'
  ): Promise<ContentDraft | null> => {
    setIsGenerating(true);
    try {
      const { data, error } = await supabase.functions.invoke('generate-content', {
        body: {
          action: 'generate_draft',
          topic,
          contentType,
          keywords,
          language
        }
      });

      if (error) throw error;
      return data.draft || null;
    } catch (error) {
      console.error('Error generating draft:', error);
      toast({
        title: 'Błąd',
        description: 'Nie udało się wygenerować szkicu',
        variant: 'destructive'
      });
      return null;
    } finally {
      setIsGenerating(false);
    }
  };

  const suggestTags = async (
    title: string,
    content: string,
    language: string = 'pl'
  ): Promise<string[]> => {
    setIsGenerating(true);
    try {
      const { data, error } = await supabase.functions.invoke('generate-content', {
        body: {
          action: 'suggest_tags',
          title,
          existingContent: content,
          language
        }
      });

      if (error) throw error;
      return data.tags || [];
    } catch (error) {
      console.error('Error suggesting tags:', error);
      toast({
        title: 'Błąd',
        description: 'Nie udało się wygenerować sugestii tagów',
        variant: 'destructive'
      });
      return [];
    } finally {
      setIsGenerating(false);
    }
  };

  const translateContent = async (
    content: {
      title?: string;
      excerpt?: string;
      content?: string;
    },
    sourceLanguage: string,
    targetLanguages: string[]
  ): Promise<{
    title: Record<string, string>;
    excerpt: Record<string, string>;
    content: Record<string, string>;
  } | null> => {
    setIsGenerating(true);
    try {
      const { data, error } = await supabase.functions.invoke('generate-content', {
        body: {
          action: 'translate',
          existingContent: content,
          sourceLanguage,
          targetLanguages
        }
      });

      if (error) throw error;
      return data.translations || null;
    } catch (error) {
      console.error('Error translating content:', error);
      toast({
        title: 'Błąd',
        description: 'Nie udało się przetłumaczyć treści',
        variant: 'destructive'
      });
      return null;
    } finally {
      setIsGenerating(false);
    }
  };

  const improveContent = async (
    content: string,
    instruction: string,
    language: string = 'pl'
  ): Promise<string> => {
    setIsGenerating(true);
    try {
      const { data, error } = await supabase.functions.invoke('generate-content', {
        body: {
          action: 'improve',
          existingContent: content,
          instruction,
          language
        }
      });

      if (error) throw error;
      return data.improved || content;
    } catch (error) {
      console.error('Error improving content:', error);
      toast({
        title: 'Błąd',
        description: 'Nie udało się poprawić treści',
        variant: 'destructive'
      });
      return content;
    } finally {
      setIsGenerating(false);
    }
  };

  return {
    isGenerating,
    suggestTitles,
    generateExcerpt,
    generateDraft,
    suggestTags,
    translateContent,
    improveContent
  };
}
