import { forwardRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { cn } from '@/lib/utils';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  onBack?: () => void;
  rightContent?: React.ReactNode;
}

export const PageHeader = forwardRef<HTMLElement, PageHeaderProps>(
  function PageHeader({ title, subtitle, onBack, rightContent }, ref) {
    return (
      <motion.header
        ref={ref}
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative flex items-center justify-between py-4 px-4"
      >
        {/* Left - Back button */}
        <div className="w-10">
          {onBack && (
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={onBack}
              className={cn(
                'w-10 h-10 rounded-full',
                'flex items-center justify-center',
                'bg-card/50 border border-gold/20',
                'text-muted-foreground hover:text-gold',
                'transition-colors'
              )}
            >
              <ArrowLeft className="w-5 h-5" />
            </motion.button>
          )}
        </div>

        {/* Center - Title */}
        <div className="flex-1 text-center">
          <h1 className="font-display text-lg text-gold">{title}</h1>
          {subtitle && (
            <p className="text-xs text-muted-foreground mt-0.5">{subtitle}</p>
          )}
        </div>

        {/* Right - Optional content */}
        <div className="w-10 flex justify-end">
          {rightContent}
        </div>
      </motion.header>
    );
  }
);
