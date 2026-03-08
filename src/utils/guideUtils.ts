import { Guide } from '@/data/guides';

// Preferred order for free guides
export const PREFERRED_FREE_GUIDES = ['modern_oracle', 'concise', 'practical'];

/**
 * Sort guides for display: free guides first (with preferred order), then premium
 */
export function sortGuidesForDisplay(
  guides: Guide[], 
  canUseGuide: (id: string) => boolean
): Guide[] {
  const freeGuides: Guide[] = [];
  const premiumGuides: Guide[] = [];
  
  guides.forEach(guide => {
    if (canUseGuide(guide.id)) {
      freeGuides.push(guide);
    } else {
      premiumGuides.push(guide);
    }
  });
  
  // Sort free guides by preferred order
  freeGuides.sort((a, b) => {
    const aIdx = PREFERRED_FREE_GUIDES.indexOf(a.id);
    const bIdx = PREFERRED_FREE_GUIDES.indexOf(b.id);
    if (aIdx !== -1 && bIdx !== -1) return aIdx - bIdx;
    if (aIdx !== -1) return -1;
    if (bIdx !== -1) return 1;
    return 0;
  });
  
  return [...freeGuides, ...premiumGuides];
}

/**
 * Get the first available free guide ID
 */
export function getFirstAvailableFreeGuide(
  guides: Guide[], 
  canUseGuide: (id: string) => boolean
): string {
  // First try preferred guides in order
  for (const id of PREFERRED_FREE_GUIDES) {
    const guide = guides.find(g => g.id === id);
    if (guide && canUseGuide(id)) {
      return id;
    }
  }
  // Fallback to any free guide
  const anyFree = guides.find(g => canUseGuide(g.id));
  return anyFree?.id || 'modern_oracle';
}
