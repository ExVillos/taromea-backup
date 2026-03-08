import { memo } from 'react';
import { Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface LoadingSpinnerProps {
  /** Size of the spinner: 'xs' = 16px, 'sm' = 20px, 'md' = 32px, 'lg' = 48px */
  size?: 'xs' | 'sm' | 'md' | 'lg';
  /** Additional CSS classes */
  className?: string;
  /** Text to display below the spinner */
  text?: string;
  /** Whether to center the spinner in its container */
  centered?: boolean;
  /** Padding when centered */
  padding?: 'sm' | 'md' | 'lg';
}

const sizeClasses = {
  xs: 'w-4 h-4',
  sm: 'w-5 h-5',
  md: 'w-8 h-8',
  lg: 'w-12 h-12',
};

const paddingClasses = {
  sm: 'py-4',
  md: 'py-8',
  lg: 'py-12',
};

function LoadingSpinnerComponent({
  size = 'md',
  className,
  text,
  centered = false,
  padding = 'lg',
}: LoadingSpinnerProps) {
  const spinner = (
    <Loader2 className={cn(sizeClasses[size], 'animate-spin text-gold', className)} />
  );

  if (centered) {
    return (
      <div className={cn('flex flex-col items-center justify-center', paddingClasses[padding])}>
        {spinner}
        {text && (
          <p className="mt-2 text-sm text-muted-foreground">{text}</p>
        )}
      </div>
    );
  }

  if (text) {
    return (
      <div className="flex items-center gap-2">
        {spinner}
        <span className="text-sm text-muted-foreground">{text}</span>
      </div>
    );
  }

  return spinner;
}

export const LoadingSpinner = memo(LoadingSpinnerComponent);
