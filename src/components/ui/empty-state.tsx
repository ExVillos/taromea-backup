import { memo, ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { LucideIcon } from 'lucide-react';

export interface EmptyStateProps {
  /** Icon to display */
  icon?: LucideIcon;
  /** Custom icon element (alternative to icon prop) */
  iconElement?: ReactNode;
  /** Main message to display */
  message: string;
  /** Secondary description text */
  description?: string;
  /** Action button or other content */
  action?: ReactNode;
  /** Additional CSS classes for the container */
  className?: string;
  /** Size variant */
  size?: 'sm' | 'md' | 'lg';
}

const sizeConfig = {
  sm: {
    container: 'py-6',
    icon: 'w-8 h-8',
    message: 'text-sm',
    description: 'text-xs',
  },
  md: {
    container: 'py-8',
    icon: 'w-10 h-10',
    message: 'text-base',
    description: 'text-sm',
  },
  lg: {
    container: 'py-12',
    icon: 'w-12 h-12',
    message: 'text-lg',
    description: 'text-sm',
  },
};

function EmptyStateComponent({
  icon: Icon,
  iconElement,
  message,
  description,
  action,
  className,
  size = 'lg',
}: EmptyStateProps) {
  const config = sizeConfig[size];

  return (
    <div className={cn('flex flex-col items-center justify-center text-center', config.container, className)}>
      {(Icon || iconElement) && (
        <div className="mb-3 text-muted-foreground/30">
          {iconElement || (Icon && <Icon className={config.icon} />)}
        </div>
      )}
      <p className={cn('text-muted-foreground', config.message)}>
        {message}
      </p>
      {description && (
        <p className={cn('text-muted-foreground/70 mt-1 max-w-sm', config.description)}>
          {description}
        </p>
      )}
      {action && (
        <div className="mt-4">
          {action}
        </div>
      )}
    </div>
  );
}

export const EmptyState = memo(EmptyStateComponent);
