import { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { useState } from 'react';

interface AdminSectionProps {
  title: string;
  icon: ReactNode;
  color?: string;
  children: ReactNode;
  defaultOpen?: boolean;
  badge?: number;
}

export function AdminSection({ 
  title, 
  icon, 
  color = 'text-gold', 
  children,
  defaultOpen = true,
  badge
}: AdminSectionProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <Collapsible open={isOpen} onOpenChange={setIsOpen}>
      <CollapsibleTrigger className="w-full">
        <div className="flex items-center gap-3 py-2 group">
          <div className={cn("w-8 h-8 rounded-lg bg-card/50 flex items-center justify-center", color)}>
            {icon}
          </div>
          <h3 className="text-sm font-display text-foreground flex-1 text-left">{title}</h3>
          {badge !== undefined && badge > 0 && (
            <span className="px-2 py-0.5 text-xs bg-red-500/20 text-red-400 rounded-full">
              {badge}
            </span>
          )}
          <motion.div
            animate={{ rotate: isOpen ? 180 : 0 }}
            transition={{ duration: 0.2 }}
          >
            <ChevronDown className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors" />
          </motion.div>
        </div>
      </CollapsibleTrigger>
      <CollapsibleContent>
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="space-y-2 pl-11 pb-4"
        >
          {children}
        </motion.div>
      </CollapsibleContent>
    </Collapsible>
  );
}
