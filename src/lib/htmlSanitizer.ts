import DOMPurify from 'dompurify';

/**
 * Allowed HTML tags for CMS content (matches TipTap editor capabilities)
 * This whitelist ensures only safe formatting tags are allowed
 */
const ALLOWED_TAGS = [
  // Text formatting
  'p', 'br', 'strong', 'b', 'em', 'i', 'u', 's', 'strike',
  // Headings
  'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
  // Lists
  'ul', 'ol', 'li',
  // Block elements
  'blockquote', 'pre', 'code', 'hr',
  // Media
  'img', 'figure', 'figcaption',
  // Links
  'a',
  // Tables (if used)
  'table', 'thead', 'tbody', 'tr', 'th', 'td',
  // Divs and spans for styling
  'div', 'span'
];

/**
 * Allowed attributes for HTML tags
 */
const ALLOWED_ATTR = [
  // Links
  'href', 'target', 'rel',
  // Images
  'src', 'alt', 'title', 'width', 'height', 'loading',
  // Styling
  'class', 'style',
  // Tables
  'colspan', 'rowspan'
];

/**
 * Configure DOMPurify with safe defaults
 */
const createPurifyConfig = () => ({
  ALLOWED_TAGS,
  ALLOWED_ATTR,
  // Allow safe URL schemes only
  ALLOWED_URI_REGEXP: /^(?:(?:https?|mailto|tel):|[^a-z]|[a-z+.-]+(?:[^a-z+.\-:]|$))/i,
  // Remove any data: URLs for images (can be used for XSS)
  FORBID_ATTR: ['onerror', 'onload', 'onclick', 'onmouseover', 'onfocus', 'onblur'],
  // Keep content structure intact
  KEEP_CONTENT: true,
  // Force links to open in new tab and add security attributes
  ADD_ATTR: ['target', 'rel'],
});

/**
 * Sanitizes HTML content to prevent XSS attacks
 * This should be used before rendering any user-submitted HTML content
 * 
 * @param html - The HTML string to sanitize
 * @returns Sanitized HTML string safe for rendering
 */
export function sanitizeHtml(html: string | null | undefined): string {
  if (!html) return '';
  
  // Configure DOMPurify
  const config = createPurifyConfig();
  
  // Add hook to ensure all links have proper security attributes
  DOMPurify.addHook('afterSanitizeAttributes', (node) => {
    if (node.tagName === 'A') {
      node.setAttribute('target', '_blank');
      node.setAttribute('rel', 'noopener noreferrer');
    }
    // Force lazy loading on images
    if (node.tagName === 'IMG') {
      node.setAttribute('loading', 'lazy');
    }
  });
  
  const sanitized = DOMPurify.sanitize(html, config);
  
  // Remove hook after use to prevent memory leaks
  DOMPurify.removeHook('afterSanitizeAttributes');
  
  return sanitized;
}

/**
 * Sanitizes localized content object (e.g., { pl: "...", en: "..." })
 * 
 * @param content - Object with language keys containing HTML
 * @returns Object with sanitized HTML for each language
 */
export function sanitizeLocalizedContent(
  content: Record<string, string | null | undefined> | null | undefined
): Record<string, string> {
  if (!content) return {};
  
  const sanitized: Record<string, string> = {};
  
  for (const [lang, html] of Object.entries(content)) {
    sanitized[lang] = sanitizeHtml(html);
  }
  
  return sanitized;
}

/**
 * Helper to get sanitized localized text
 * Use this when rendering CMS content with dangerouslySetInnerHTML
 * 
 * @param content - Localized content object
 * @param language - Current language code
 * @param fallbackLanguage - Fallback language if current not found
 * @returns Sanitized HTML string
 */
export function getSanitizedLocalizedHtml(
  content: Record<string, string | null | undefined> | string | null | undefined,
  language: string,
  fallbackLanguage: string = 'en'
): string {
  if (!content) return '';
  
  if (typeof content === 'string') {
    return sanitizeHtml(content);
  }
  
  const html = content[language] || content[fallbackLanguage] || Object.values(content)[0] || '';
  return sanitizeHtml(html);
}
