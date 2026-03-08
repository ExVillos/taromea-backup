/**
 * Input sanitization utilities for security
 * Prevents XSS, SQL injection patterns, and other malicious input
 */

/**
 * Escapes HTML special characters to prevent XSS
 */
export function escapeHtml(text: string): string {
  const htmlEscapes: Record<string, string> = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#x27;',
    '/': '&#x2F;',
  };
  return text.replace(/[&<>"'/]/g, (char) => htmlEscapes[char] || char);
}

/**
 * Removes potentially dangerous characters from user input
 * Use for plain text fields (names, titles, etc.)
 */
export function sanitizeTextInput(input: string | null | undefined): string {
  if (!input) return '';
  
  return input
    // Remove null bytes
    .replace(/\0/g, '')
    // Remove control characters except newlines and tabs
    .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '')
    // Trim whitespace
    .trim();
}

/**
 * Sanitizes user input for search queries
 * Removes special regex characters and SQL injection patterns
 */
export function sanitizeSearchQuery(query: string | null | undefined): string {
  if (!query) return '';
  
  return query
    // Basic sanitization
    .replace(/\0/g, '')
    // Remove SQL injection patterns
    .replace(/['";\\]|--|\/\*|\*\/|union\s+select|drop\s+table|insert\s+into|delete\s+from/gi, '')
    // Remove regex special characters for ILIKE safety
    .replace(/[%_]/g, '')
    // Limit length
    .slice(0, 200)
    .trim();
}

/**
 * Validates and sanitizes email input
 */
export function sanitizeEmail(email: string | null | undefined): string {
  if (!email) return '';
  
  const sanitized = email
    .toLowerCase()
    .trim()
    .slice(0, 254); // Max email length per RFC
  
  // Basic email format check
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  return emailRegex.test(sanitized) ? sanitized : '';
}

/**
 * Sanitizes URL input
 */
export function sanitizeUrl(url: string | null | undefined): string {
  if (!url) return '';
  
  const trimmed = url.trim();
  
  // Only allow http, https, and relative URLs
  if (trimmed.startsWith('http://') || 
      trimmed.startsWith('https://') || 
      trimmed.startsWith('/')) {
    // Remove javascript: and data: protocols that might be hidden
    if (trimmed.toLowerCase().includes('javascript:') || 
        trimmed.toLowerCase().includes('data:')) {
      return '';
    }
    return trimmed;
  }
  
  return '';
}

/**
 * Sanitizes numeric input
 */
export function sanitizeNumber(
  input: string | number | null | undefined, 
  options: { min?: number; max?: number; defaultValue?: number } = {}
): number {
  const { min = -Infinity, max = Infinity, defaultValue = 0 } = options;
  
  if (input === null || input === undefined) return defaultValue;
  
  const num = typeof input === 'string' ? parseFloat(input) : input;
  
  if (isNaN(num)) return defaultValue;
  
  return Math.min(Math.max(num, min), max);
}

/**
 * Sanitizes UUID input
 */
export function sanitizeUuid(uuid: string | null | undefined): string {
  if (!uuid) return '';
  
  const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  const trimmed = uuid.trim().toLowerCase();
  
  return uuidRegex.test(trimmed) ? trimmed : '';
}

/**
 * Strips all HTML tags from input
 * Use when you need plain text only
 */
export function stripHtml(html: string | null | undefined): string {
  if (!html) return '';
  
  return html
    // Remove script tags and content
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
    // Remove style tags and content
    .replace(/<style\b[^<]*(?:(?!<\/style>)<[^<]*)*<\/style>/gi, '')
    // Remove all remaining HTML tags
    .replace(/<[^>]+>/g, '')
    // Decode HTML entities
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#x27;/g, "'")
    .trim();
}

/**
 * Validates that input matches expected format
 * Returns null if invalid, sanitized value if valid
 */
export function validateInput<T extends string>(
  input: string | null | undefined,
  allowedValues: readonly T[]
): T | null {
  if (!input) return null;
  
  const trimmed = input.trim() as T;
  return allowedValues.includes(trimmed) ? trimmed : null;
}

/**
 * Rate limiting helper - tracks attempts by key
 */
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();

export function checkRateLimit(
  key: string, 
  maxAttempts: number = 5, 
  windowMs: number = 60000
): boolean {
  const now = Date.now();
  const record = rateLimitMap.get(key);
  
  if (!record || now > record.resetAt) {
    rateLimitMap.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }
  
  if (record.count >= maxAttempts) {
    return false;
  }
  
  record.count++;
  return true;
}

/**
 * Clears old rate limit entries (call periodically)
 */
export function cleanupRateLimits(): void {
  const now = Date.now();
  for (const [key, record] of rateLimitMap.entries()) {
    if (now > record.resetAt) {
      rateLimitMap.delete(key);
    }
  }
}
