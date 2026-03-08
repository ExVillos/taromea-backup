import { useState, useRef, useCallback } from 'react';

interface SwipeConfig {
  threshold?: number;
  preventDefaultTouchmoveEvent?: boolean;
}

export function useSwipeNavigation(
  tabs: string[],
  currentTab: string,
  onTabChange: (tab: string) => void,
  config: SwipeConfig = {}
) {
  const { threshold = 50, preventDefaultTouchmoveEvent = false } = config;
  
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);
  const [isSwiping, setIsSwiping] = useState(false);

  const currentIndex = tabs.indexOf(currentTab);

  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX;
    touchEndX.current = null;
    setIsSwiping(true);
  }, []);

  const handleTouchMove = useCallback((e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
    
    if (preventDefaultTouchmoveEvent && touchStartX.current !== null) {
      const diff = touchStartX.current - touchEndX.current;
      if (Math.abs(diff) > 10) {
        // User is swiping horizontally, prevent vertical scroll
        e.preventDefault();
      }
    }
  }, [preventDefaultTouchmoveEvent]);

  const handleTouchEnd = useCallback(() => {
    if (touchStartX.current === null || touchEndX.current === null) {
      setIsSwiping(false);
      return;
    }

    const diff = touchStartX.current - touchEndX.current;
    const isLeftSwipe = diff > threshold;
    const isRightSwipe = diff < -threshold;

    if (isLeftSwipe && currentIndex < tabs.length - 1) {
      // Swipe left - go to next tab
      onTabChange(tabs[currentIndex + 1]);
    } else if (isRightSwipe && currentIndex > 0) {
      // Swipe right - go to previous tab
      onTabChange(tabs[currentIndex - 1]);
    }

    touchStartX.current = null;
    touchEndX.current = null;
    setIsSwiping(false);
  }, [currentIndex, tabs, onTabChange, threshold]);

  return {
    handlers: {
      onTouchStart: handleTouchStart,
      onTouchMove: handleTouchMove,
      onTouchEnd: handleTouchEnd,
    },
    isSwiping,
    currentIndex,
  };
}
