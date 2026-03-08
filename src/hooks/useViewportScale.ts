import { useState, useEffect, useCallback } from 'react';

interface ViewportInfo {
  width: number;
  height: number;
  vh: number;
  isMobile: boolean;
  isTablet: boolean;
  isDesktop: boolean;
  safeAreaTop: number;
  safeAreaBottom: number;
  safeAreaLeft: number;
  safeAreaRight: number;
}

/**
 * Hook for tracking viewport dimensions and device type.
 * Automatically sets CSS custom properties for use in styles.
 */
export function useViewportScale(): ViewportInfo {
  const [viewport, setViewport] = useState<ViewportInfo>(() => ({
    width: typeof window !== 'undefined' ? window.innerWidth : 1024,
    height: typeof window !== 'undefined' ? window.innerHeight : 768,
    vh: typeof window !== 'undefined' ? window.innerHeight * 0.01 : 7.68,
    isMobile: typeof window !== 'undefined' ? window.innerWidth < 768 : false,
    isTablet: typeof window !== 'undefined' ? window.innerWidth >= 768 && window.innerWidth < 1024 : false,
    isDesktop: typeof window !== 'undefined' ? window.innerWidth >= 1024 : true,
    safeAreaTop: 0,
    safeAreaBottom: 0,
    safeAreaLeft: 0,
    safeAreaRight: 0,
  }));

  const updateViewport = useCallback(() => {
    const vh = window.innerHeight * 0.01;
    const width = window.innerWidth;
    const height = window.innerHeight;
    
    // Set CSS custom property for vh
    document.documentElement.style.setProperty('--vh', `${vh}px`);
    document.documentElement.style.setProperty('--app-height', `${height}px`);
    
    // Get safe area insets from computed styles
    const computedStyle = getComputedStyle(document.documentElement);
    const safeAreaTop = parseInt(computedStyle.getPropertyValue('--safe-area-top') || '0', 10) || 0;
    const safeAreaBottom = parseInt(computedStyle.getPropertyValue('--safe-area-bottom') || '0', 10) || 0;
    const safeAreaLeft = parseInt(computedStyle.getPropertyValue('--safe-area-left') || '0', 10) || 0;
    const safeAreaRight = parseInt(computedStyle.getPropertyValue('--safe-area-right') || '0', 10) || 0;
    
    setViewport({
      width,
      height,
      vh,
      isMobile: width < 768,
      isTablet: width >= 768 && width < 1024,
      isDesktop: width >= 1024,
      safeAreaTop,
      safeAreaBottom,
      safeAreaLeft,
      safeAreaRight,
    });
  }, []);

  useEffect(() => {
    // Initial update
    updateViewport();
    
    // Listen to resize and orientation changes
    window.addEventListener('resize', updateViewport);
    window.addEventListener('orientationchange', updateViewport);
    
    // Also listen for visual viewport changes (handles mobile keyboard, etc.)
    if (window.visualViewport) {
      window.visualViewport.addEventListener('resize', updateViewport);
    }
    
    return () => {
      window.removeEventListener('resize', updateViewport);
      window.removeEventListener('orientationchange', updateViewport);
      if (window.visualViewport) {
        window.visualViewport.removeEventListener('resize', updateViewport);
      }
    };
  }, [updateViewport]);

  return viewport;
}
