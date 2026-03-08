import { Skeleton } from "./skeleton";
import { cn } from "@/lib/utils";

interface CardSkeletonProps {
  className?: string;
  showImage?: boolean;
  lines?: number;
}

/**
 * Generic card skeleton for loading states
 */
export function CardSkeleton({ className, showImage = false, lines = 2 }: CardSkeletonProps) {
  return (
    <div className={cn("p-4 rounded-xl bg-card/50 border border-gold/10", className)}>
      {showImage && (
        <Skeleton className="w-full aspect-video rounded-lg mb-3" />
      )}
      <div className="flex items-start gap-3">
        <Skeleton className="w-10 h-10 rounded-lg shrink-0" />
        <div className="flex-1 space-y-2">
          <Skeleton className="h-4 w-3/4" />
          {Array.from({ length: lines }).map((_, i) => (
            <Skeleton key={i} className="h-3 w-full" />
          ))}
        </div>
      </div>
    </div>
  );
}

/**
 * Stats card skeleton for dashboard metrics
 */
export function StatCardSkeleton() {
  return (
    <div className="p-4 rounded-xl bg-card/50 border border-gold/10">
      <div className="flex items-center justify-between mb-2">
        <Skeleton className="h-5 w-5 rounded" />
        <Skeleton className="h-4 w-16 rounded-full" />
      </div>
      <Skeleton className="h-8 w-16 mb-1" />
      <Skeleton className="h-3 w-20" />
    </div>
  );
}

/**
 * Home card skeleton (for affirmation, moon phase, horoscope)
 */
export function HomeCardSkeleton() {
  return (
    <div className="bg-card/60 backdrop-blur-xl rounded-2xl p-4 border border-gold/10">
      <div className="flex items-start gap-3">
        <Skeleton className="w-10 h-10 rounded-lg shrink-0" />
        <div className="flex-1 space-y-2">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-5 w-32" />
          <Skeleton className="h-3 w-full" />
          <Skeleton className="h-3 w-3/4" />
        </div>
      </div>
    </div>
  );
}

/**
 * Grid skeleton for multiple cards
 */
export function CardGridSkeleton({ count = 4, cols = 2 }: { count?: number; cols?: 1 | 2 }) {
  return (
    <div className={cn("grid gap-3", cols === 2 ? "grid-cols-2" : "grid-cols-1")}>
      {Array.from({ length: count }).map((_, i) => (
        <StatCardSkeleton key={i} />
      ))}
    </div>
  );
}
