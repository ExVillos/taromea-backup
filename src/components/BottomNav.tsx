import { forwardRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Home, BookOpen, MessageCircle, Scroll, Users } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/contexts/LanguageContext';

interface BottomNavProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

// Prefetch mapping for lazy-loaded views
const viewPrefetchMap: Record<string, () => Promise<unknown>> = {
  'home': () => import('@/components/views/HomeView'),
  'learn': () => import('@/components/views/LearnView'),
  'chat': () => import('@/components/views/ChatView'),
  'mentor-chat': () => import('@/components/views/MentorHubView'),
  'journal': () => import('@/components/views/JournalView'),
};

// Track which views have been prefetched to avoid duplicate calls
const prefetchedViews = new Set<string>();

export const BottomNav = forwardRef<HTMLElement, BottomNavProps>(
  function BottomNav({ activeTab, onTabChange }, ref) {
    const { t } = useLanguage();

    const tabs = [
      { id: 'home', icon: Home, labelKey: 'nav.home' },
      { id: 'learn', icon: BookOpen, labelKey: 'nav.learn' },
      { id: 'chat', icon: MessageCircle, labelKey: 'nav.chat' },
      { id: 'mentor-chat', icon: Users, labelKey: 'nav.mentor' },
      { id: 'journal', icon: Scroll, labelKey: 'nav.journal' }
    ];

    // Prefetch view on mouse enter/touch start
    const handlePrefetch = useCallback((tabId: string) => {
      if (prefetchedViews.has(tabId) || tabId === activeTab) return;
      
      const prefetchFn = viewPrefetchMap[tabId];
      if (prefetchFn) {
        prefetchedViews.add(tabId);
        // Use requestIdleCallback for non-blocking prefetch
        if ('requestIdleCallback' in window) {
          window.requestIdleCallback(() => prefetchFn());
        } else {
          setTimeout(() => prefetchFn(), 100);
        }
      }
    }, [activeTab]);

    return (
      <motion.nav
        ref={ref}
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        className={cn(
          'fixed bottom-0 left-0 right-0 z-50',
          'bg-card/80 backdrop-blur-xl',
          'border-t border-gold/10',
          'px-2 py-2',
          'safe-area-pb'
        )}
      >
        <div className="flex items-center justify-around max-w-lg lg:max-w-4xl mx-auto">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            
            return (
              <motion.button
                key={tab.id}
                whileTap={{ scale: 0.9 }}
                onClick={() => onTabChange(tab.id)}
                onMouseEnter={() => handlePrefetch(tab.id)}
                onTouchStart={() => handlePrefetch(tab.id)}
                className={cn(
                  'flex flex-col items-center gap-1 py-2 px-3 rounded-xl',
                  'transition-colors duration-200',
                  isActive 
                    ? 'text-gold' 
                    : 'text-muted-foreground hover:text-foreground'
                )}
              >
                <div className="relative">
                  <Icon className="w-5 h-5" />
                  {isActive && (
                    <motion.div
                      layoutId="navIndicator"
                      className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-gold"
                      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                    />
                  )}
                </div>
                <span className={cn(
                  'text-[0.625rem] font-display tracking-wide',
                  isActive ? 'opacity-100' : 'opacity-70'
                )}>
                  {t(tab.labelKey)}
                </span>
              </motion.button>
            );
          })}
        </div>
      </motion.nav>
    );
  }
);