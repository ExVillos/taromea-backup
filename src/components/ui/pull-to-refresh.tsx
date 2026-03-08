import { motion } from 'framer-motion';
import { RefreshCw } from 'lucide-react';
import { cn } from '@/lib/utils';

interface PullToRefreshIndicatorProps {
  pullDistance: number;
  pullProgress: number;
  isRefreshing: boolean;
  className?: string;
}

export function PullToRefreshIndicator({
  pullDistance,
  pullProgress,
  isRefreshing,
  className
}: PullToRefreshIndicatorProps) {
  if (pullDistance <= 0 && !isRefreshing) return null;

  return (
    <motion.div
      className={cn(
        "absolute left-0 right-0 flex items-center justify-center z-10",
        className
      )}
      style={{
        top: -40,
        transform: `translateY(${pullDistance}px)`
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: pullProgress > 0.2 ? 1 : pullProgress * 5 }}
    >
      <div 
        className={cn(
          "w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center shadow-lg",
          isRefreshing && "animate-pulse"
        )}
      >
        <RefreshCw 
          className={cn(
            "w-5 h-5 text-primary transition-transform",
            isRefreshing && "animate-spin"
          )}
          style={{
            transform: isRefreshing ? 'rotate(0deg)' : `rotate(${pullProgress * 360}deg)`
          }}
        />
      </div>
    </motion.div>
  );
}
