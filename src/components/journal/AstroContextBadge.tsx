import { AstroContextSnapshot } from '@/utils/astroContext';
import { cn } from '@/lib/utils';

interface AstroContextBadgeProps {
  context: AstroContextSnapshot;
  className?: string;
}

/**
 * Compact inline badge showing moon phase + retrograde count for journal list items
 */
export function AstroContextBadge({ context, className }: AstroContextBadgeProps) {
  if (!context) return null;

  return (
    <div className={cn('flex items-center gap-1.5 text-[0.625rem] text-muted-foreground/70', className)}>
      <span>{context.moonPhase.emoji}</span>
      {context.retrogrades.length > 0 && (
        <span className="text-red-400/70">℞{context.retrogrades.length}</span>
      )}
      {context.nearbyEvents.length > 0 && (
        <span className="text-amber-400/70">⚡{context.nearbyEvents.length}</span>
      )}
    </div>
  );
}
