import { z } from 'zod';

// Schema for multi-language labels
const customFieldLabelsSchema = z.object({
  pl: z.string().max(100, 'Etykieta musi mieć maksymalnie 100 znaków'),
  en: z.string().max(100).optional(),
  de: z.string().max(100).optional(),
  nl: z.string().max(100).optional(),
  ru: z.string().max(100).optional(),
  uk: z.string().max(100).optional(),
  pt: z.string().max(100).optional(),
  it: z.string().max(100).optional(),
  es: z.string().max(100).optional(),
  fr: z.string().max(100).optional(),
  sv: z.string().max(100).optional(),
  no: z.string().max(100).optional(),
}).optional();

// Schema for multi-language placeholders
const customFieldPlaceholdersSchema = z.object({
  pl: z.string().max(200).optional(),
  en: z.string().max(200).optional(),
  de: z.string().max(200).optional(),
  nl: z.string().max(200).optional(),
  ru: z.string().max(200).optional(),
  uk: z.string().max(200).optional(),
  pt: z.string().max(200).optional(),
  it: z.string().max(200).optional(),
  es: z.string().max(200).optional(),
  fr: z.string().max(200).optional(),
  sv: z.string().max(200).optional(),
  no: z.string().max(200).optional(),
}).optional();

// NEW: Schema for field validation rules
export const fieldValidationRulesSchema = z.object({
  minLength: z.number().min(0).optional(),
  maxLength: z.number().max(5000).optional(),
  pattern: z.string().optional(),
  patternMessage: z.string().max(200).optional(),
  min: z.number().optional(),
  max: z.number().optional(),
  minDate: z.enum(['past', 'today', 'future']).or(z.string()).optional(),
  maxDate: z.enum(['past', 'today', 'future']).or(z.string()).optional(),
}).optional();

// Validation schema for custom field
export const customFieldSchema = z.object({
  id: z.string().min(1, 'ID jest wymagane'),
  type: z.enum(['text', 'textarea', 'select', 'checkbox', 'date'], {
    errorMap: () => ({ message: 'Nieprawidłowy typ pola' })
  }),
  label: z.string().min(1, 'Etykieta jest wymagana').max(100, 'Etykieta musi mieć maksymalnie 100 znaków'),
  label_en: z.string().max(100, 'Etykieta EN musi mieć maksymalnie 100 znaków').optional(),
  labels: customFieldLabelsSchema,
  placeholder: z.string().max(200, 'Placeholder musi mieć maksymalnie 200 znaków').optional(),
  placeholders: customFieldPlaceholdersSchema,
  required: z.boolean(),
  options: z.array(z.string()).optional(),
  purpose: z.string().min(1, 'Przeznaczenie jest wymagane').max(500, 'Przeznaczenie musi mieć maksymalnie 500 znaków'),
  validation: fieldValidationRulesSchema,
  helpText: z.string().max(300).optional(),
  conditional: z.object({
    fieldId: z.string(),
    operator: z.enum(['equals', 'notEquals', 'contains', 'isEmpty', 'isNotEmpty']),
    value: z.string().optional()
  }).optional()
});

// Validation schema for spread position
export const spreadPositionSchema = z.object({
  index: z.number().min(1, 'Indeks musi być większy od 0'),
  title: z.string().min(1, 'Tytuł jest wymagany').max(100, 'Tytuł musi mieć maksymalnie 100 znaków'),
  description: z.string().max(500, 'Opis musi mieć maksymalnie 500 znaków')
});

// Validation schema for custom spread
export const customSpreadSchema = z.object({
  spread_id: z.string().min(1, 'ID rozkładu jest wymagane').max(50, 'ID rozkładu musi mieć maksymalnie 50 znaków'),
  name: z.string().min(1, 'Nazwa jest wymagana').max(100, 'Nazwa musi mieć maksymalnie 100 znaków'),
  name_en: z.string().max(100, 'Nazwa EN musi mieć maksymalnie 100 znaków').optional(),
  description: z.string().max(2000, 'Opis musi mieć maksymalnie 2000 znaków').optional(),
  card_count: z.number().min(1, 'Minimalna liczba kart to 1').max(78, 'Maksymalna liczba kart to 78'),
  positions: z.array(spreadPositionSchema).min(1, 'Wymagana jest co najmniej 1 pozycja'),
  custom_fields: z.array(customFieldSchema).optional(),
  category_id: z.string().min(1, 'Kategoria jest wymagana')
});

// Type exports from schemas
export type ValidatedCustomField = z.infer<typeof customFieldSchema>;
export type ValidatedSpreadPosition = z.infer<typeof spreadPositionSchema>;
export type ValidatedCustomSpread = z.infer<typeof customSpreadSchema>;
export type FieldValidationRules = z.infer<typeof fieldValidationRulesSchema>;

// Validation helper functions
export function validateCustomField(field: unknown): { success: boolean; error?: string } {
  const result = customFieldSchema.safeParse(field);
  if (result.success) {
    return { success: true };
  }
  return { 
    success: false, 
    error: result.error.errors.map(e => e.message).join(', ')
  };
}

export function validateCustomFields(fields: unknown[]): { success: boolean; errors: string[] } {
  const errors: string[] = [];
  fields.forEach((field, index) => {
    const result = validateCustomField(field);
    if (!result.success) {
      errors.push(`Pole ${index + 1}: ${result.error}`);
    }
  });
  return { success: errors.length === 0, errors };
}

export function validateSpreadData(spread: unknown): { success: boolean; error?: string } {
  const result = customSpreadSchema.safeParse(spread);
  if (result.success) {
    return { success: true };
  }
  return { 
    success: false, 
    error: result.error.errors.map(e => e.message).join(', ')
  };
}

// Runtime validation for field values
export interface FieldValidationResult {
  valid: boolean;
  error?: string;
}

export function validateFieldValue(
  value: string | boolean | undefined,
  type: string,
  validation?: FieldValidationRules
): FieldValidationResult {
  if (type === 'checkbox') {
    return { valid: true };
  }

  const strValue = String(value || '');
  
  if (!validation) {
    return { valid: true };
  }

  // Length validation
  if (validation.minLength !== undefined && strValue.length < validation.minLength) {
    return { 
      valid: false, 
      error: `Minimum ${validation.minLength} znaków` 
    };
  }
  
  if (validation.maxLength !== undefined && strValue.length > validation.maxLength) {
    return { 
      valid: false, 
      error: `Maximum ${validation.maxLength} znaków` 
    };
  }

  // Pattern validation
  if (validation.pattern && strValue) {
    try {
      const regex = new RegExp(validation.pattern);
      if (!regex.test(strValue)) {
        return { 
          valid: false, 
          error: validation.patternMessage || 'Nieprawidłowy format' 
        };
      }
    } catch {
      // Invalid regex, skip validation
    }
  }

  // Date validation
  if (type === 'date' && strValue) {
    const dateValue = new Date(strValue);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (validation.minDate === 'today' && dateValue < today) {
      return { valid: false, error: 'Data musi być dzisiaj lub w przyszłości' };
    }
    if (validation.minDate === 'future' && dateValue <= today) {
      return { valid: false, error: 'Data musi być w przyszłości' };
    }
    if (validation.minDate === 'past' && dateValue >= today) {
      return { valid: false, error: 'Data musi być w przeszłości' };
    }

    if (validation.maxDate === 'today' && dateValue > today) {
      return { valid: false, error: 'Data musi być dzisiaj lub w przeszłości' };
    }
    if (validation.maxDate === 'past' && dateValue >= today) {
      return { valid: false, error: 'Data musi być w przeszłości' };
    }
    if (validation.maxDate === 'future' && dateValue <= today) {
      return { valid: false, error: 'Data musi być w przyszłości' };
    }

    // ISO date validation
    if (typeof validation.minDate === 'string' && validation.minDate.match(/^\d{4}-\d{2}-\d{2}$/)) {
      const minDate = new Date(validation.minDate);
      if (dateValue < minDate) {
        return { valid: false, error: `Data musi być po ${validation.minDate}` };
      }
    }
    if (typeof validation.maxDate === 'string' && validation.maxDate.match(/^\d{4}-\d{2}-\d{2}$/)) {
      const maxDate = new Date(validation.maxDate);
      if (dateValue > maxDate) {
        return { valid: false, error: `Data musi być przed ${validation.maxDate}` };
      }
    }
  }

  // Number validation (for text fields with numeric input)
  if (validation.min !== undefined && strValue) {
    const numValue = parseFloat(strValue);
    if (!isNaN(numValue) && numValue < validation.min) {
      return { valid: false, error: `Wartość minimalna: ${validation.min}` };
    }
  }
  if (validation.max !== undefined && strValue) {
    const numValue = parseFloat(strValue);
    if (!isNaN(numValue) && numValue > validation.max) {
      return { valid: false, error: `Wartość maksymalna: ${validation.max}` };
    }
  }

  return { valid: true };
}
