import { useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from './use-toast';
import { CustomField } from './useCustomSpreads';

export interface GenerateFieldsRequest {
  spreadName: string;
  spreadDescription: string;
  existingFields?: CustomField[];
  mode: 'generate' | 'validate' | 'enhance';
  fieldCount?: string;
  description?: string;
}

export interface GenerateFieldsResult {
  fields: CustomField[];
  suggestions?: string[];
}

export interface ValidateFieldsResult {
  valid: boolean;
  errors: string[];
  warnings: string[];
  suggestions: string[];
  fields: CustomField[];
}

export function useAIFieldsGenerator() {
  const { toast } = useToast();
  const [isGenerating, setIsGenerating] = useState(false);

  const generateFields = async (request: GenerateFieldsRequest): Promise<GenerateFieldsResult | null> => {
    setIsGenerating(true);
    try {
      const { data, error } = await supabase.functions.invoke('generate-custom-fields', {
        body: {
          mode: 'generate',
          spreadName: request.spreadName,
          spreadDescription: request.spreadDescription,
          fieldCount: request.fieldCount || '2-3',
          description: request.description,
        }
      });

      if (error) {
        console.error('Error generating fields:', error);
        toast({
          title: 'Błąd generowania',
          description: error.message || 'Nie udało się wygenerować pól',
          variant: 'destructive'
        });
        return null;
      }

      if (data.error) {
        console.error('API error:', data.error);
        toast({
          title: 'Błąd API',
          description: data.error,
          variant: 'destructive'
        });
        return null;
      }

      toast({
        title: 'Sukces',
        description: `Wygenerowano ${data.fields?.length || 0} pól`
      });

      return {
        fields: data.fields || [],
        suggestions: data.suggestions
      };
    } catch (err) {
      console.error('Exception generating fields:', err);
      toast({
        title: 'Błąd',
        description: 'Wystąpił nieoczekiwany błąd',
        variant: 'destructive'
      });
      return null;
    } finally {
      setIsGenerating(false);
    }
  };

  const validateFields = async (fields: CustomField[]): Promise<ValidateFieldsResult | null> => {
    setIsGenerating(true);
    try {
      const { data, error } = await supabase.functions.invoke('generate-custom-fields', {
        body: {
          mode: 'validate',
          existingFields: fields,
        }
      });

      if (error) {
        console.error('Error validating fields:', error);
        toast({
          title: 'Błąd walidacji',
          description: error.message || 'Nie udało się zwalidować pól',
          variant: 'destructive'
        });
        return null;
      }

      if (data.error) {
        console.error('API error:', data.error);
        toast({
          title: 'Błąd API',
          description: data.error,
          variant: 'destructive'
        });
        return null;
      }

      if (data.valid) {
        toast({
          title: 'Schemat poprawny',
          description: data.suggestions?.length 
            ? `${data.suggestions.length} sugestii` 
            : 'Brak uwag'
        });
      } else {
        toast({
          title: 'Znaleziono problemy',
          description: `${data.errors?.length || 0} błędów, ${data.warnings?.length || 0} ostrzeżeń`,
          variant: 'destructive'
        });
      }

      return {
        valid: data.valid ?? true,
        errors: data.errors || [],
        warnings: data.warnings || [],
        suggestions: data.suggestions || [],
        fields: data.fields || fields
      };
    } catch (err) {
      console.error('Exception validating fields:', err);
      toast({
        title: 'Błąd',
        description: 'Wystąpił nieoczekiwany błąd',
        variant: 'destructive'
      });
      return null;
    } finally {
      setIsGenerating(false);
    }
  };

  const enhanceFields = async (
    fields: CustomField[],
    spreadName?: string,
    spreadDescription?: string
  ): Promise<GenerateFieldsResult | null> => {
    setIsGenerating(true);
    try {
      const { data, error } = await supabase.functions.invoke('generate-custom-fields', {
        body: {
          mode: 'enhance',
          existingFields: fields,
          spreadName,
          spreadDescription,
        }
      });

      if (error) {
        console.error('Error enhancing fields:', error);
        toast({
          title: 'Błąd uzupełniania',
          description: error.message || 'Nie udało się uzupełnić pól',
          variant: 'destructive'
        });
        return null;
      }

      if (data.error) {
        console.error('API error:', data.error);
        toast({
          title: 'Błąd API',
          description: data.error,
          variant: 'destructive'
        });
        return null;
      }

      toast({
        title: 'Sukces',
        description: 'Pola zostały uzupełnione'
      });

      return {
        fields: data.fields || [],
        suggestions: data.suggestions
      };
    } catch (err) {
      console.error('Exception enhancing fields:', err);
      toast({
        title: 'Błąd',
        description: 'Wystąpił nieoczekiwany błąd',
        variant: 'destructive'
      });
      return null;
    } finally {
      setIsGenerating(false);
    }
  };

  return {
    generateFields,
    validateFields,
    enhanceFields,
    isGenerating
  };
}
