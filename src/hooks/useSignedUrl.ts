import { useState, useEffect, useCallback, useRef } from 'react';
import { supabase } from '@/integrations/supabase/client';

// Cache for signed URLs with expiration tracking
interface CachedUrl {
  signedUrl: string;
  expiresAt: number;
}

const urlCache = new Map<string, CachedUrl>();

// Default expiration: 1 hour (in seconds)
const DEFAULT_EXPIRATION_SECONDS = 3600;
// Refresh buffer: refresh URL 5 minutes before expiration
const REFRESH_BUFFER_MS = 5 * 60 * 1000;

/**
 * Extract bucket and path from a Supabase storage URL or path
 * Handles both full URLs and path strings
 */
function parseStorageUrl(url: string): { bucket: string; path: string } | null {
  if (!url) return null;

  // Check if it's a full Supabase storage URL
  const supabasePattern = /\/storage\/v1\/object\/(?:public|sign)\/([^/]+)\/(.+?)(?:\?|$)/;
  const match = url.match(supabasePattern);
  
  if (match) {
    return { bucket: match[1], path: decodeURIComponent(match[2]) };
  }

  // Check for bucket/path format (e.g., "avatars/user-id/avatar.jpg")
  const parts = url.split('/');
  if (parts.length >= 2) {
    const bucket = parts[0];
    const path = parts.slice(1).join('/');
    // Only treat as bucket/path if bucket matches known buckets
    if (['avatars', 'tarot-card-images'].includes(bucket)) {
      return { bucket, path };
    }
  }

  return null;
}

/**
 * Generate a signed URL for a storage object
 */
async function generateSignedUrl(
  bucket: string,
  path: string,
  expiresIn: number = DEFAULT_EXPIRATION_SECONDS
): Promise<string | null> {
  try {
    const { data, error } = await supabase.storage
      .from(bucket)
      .createSignedUrl(path, expiresIn);

    if (error) {
      console.error('Error creating signed URL:', error);
      return null;
    }

    return data.signedUrl;
  } catch (err) {
    console.error('Error generating signed URL:', err);
    return null;
  }
}

/**
 * Get a signed URL from cache or generate a new one
 */
async function getSignedUrl(
  bucket: string,
  path: string,
  expiresIn: number = DEFAULT_EXPIRATION_SECONDS
): Promise<string | null> {
  const cacheKey = `${bucket}/${path}`;
  const cached = urlCache.get(cacheKey);
  const now = Date.now();

  // Return cached URL if still valid (with buffer time)
  if (cached && cached.expiresAt - REFRESH_BUFFER_MS > now) {
    return cached.signedUrl;
  }

  // Generate new signed URL
  const signedUrl = await generateSignedUrl(bucket, path, expiresIn);
  
  if (signedUrl) {
    urlCache.set(cacheKey, {
      signedUrl,
      expiresAt: now + (expiresIn * 1000)
    });
  }

  return signedUrl;
}

/**
 * Hook to get a signed URL for a storage object
 * Automatically refreshes before expiration
 */
export function useSignedUrl(
  url: string | null | undefined,
  options: { enabled?: boolean; expiresIn?: number } = {}
) {
  const { enabled = true, expiresIn = DEFAULT_EXPIRATION_SECONDS } = options;
  const [signedUrl, setSignedUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const refreshTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const fetchSignedUrl = useCallback(async () => {
    if (!url || !enabled) {
      setSignedUrl(null);
      return;
    }

    // Check if this is a storage URL that needs signing
    const parsed = parseStorageUrl(url);
    
    if (!parsed) {
      // Not a storage URL, use as-is (e.g., external URLs, local assets)
      setSignedUrl(url);
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const signed = await getSignedUrl(parsed.bucket, parsed.path, expiresIn);
      
      if (signed) {
        setSignedUrl(signed);
        
        // Schedule refresh before expiration
        const refreshIn = (expiresIn * 1000) - REFRESH_BUFFER_MS;
        if (refreshIn > 0) {
          refreshTimeoutRef.current = setTimeout(() => {
            fetchSignedUrl();
          }, refreshIn);
        }
      } else {
        setError('Failed to generate signed URL');
        // Fallback to original URL
        setSignedUrl(url);
      }
    } catch (err) {
      console.error('Error fetching signed URL:', err);
      setError(err instanceof Error ? err.message : 'Unknown error');
      // Fallback to original URL
      setSignedUrl(url);
    } finally {
      setIsLoading(false);
    }
  }, [url, enabled, expiresIn]);

  useEffect(() => {
    fetchSignedUrl();

    return () => {
      if (refreshTimeoutRef.current) {
        clearTimeout(refreshTimeoutRef.current);
      }
    };
  }, [fetchSignedUrl]);

  return { signedUrl, isLoading, error, refresh: fetchSignedUrl };
}

/**
 * Utility to convert a public URL to a signed URL (for one-time use)
 */
export async function toSignedUrl(url: string): Promise<string> {
  if (!url) return url;
  
  const parsed = parseStorageUrl(url);
  if (!parsed) return url;

  const signedUrl = await getSignedUrl(parsed.bucket, parsed.path);
  return signedUrl || url;
}

/**
 * Clear the URL cache (useful for testing or when storage changes)
 */
export function clearSignedUrlCache(): void {
  urlCache.clear();
}
