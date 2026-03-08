import { memo } from 'react';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface AdminItemProps {
  icon: React.ReactNode;
  title: string;
  description?: string;
  onClick?: () => void;
  badge?: string;
}

function AdminItemComponent({ icon, title, description, onClick, badge }: AdminItemProps) {
  return (
    <motion.div
      whileHover={{ x: 2 }}
      onClick={onClick}
      className={cn(
        'flex items-center gap-4 p-4 rounded-xl',
        'bg-card/50 border border-gold/10',
        onClick && 'cursor-pointer hover:border-gold/30 hover:bg-card/80',
        'transition-all'
      )}
    >
      <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center text-gold">
        {icon}
      </div>
      <div className="flex-1">
        <h4 className="font-display text-foreground text-sm">{title}</h4>
        {description && (
          <p className="text-xs text-muted-foreground mt-0.5">{description}</p>
        )}
      </div>
      {badge && (
        <span className="px-2 py-1 text-xs bg-gold/20 text-gold rounded-full">
          {badge}
        </span>
      )}
      {onClick && <ChevronRight className="w-5 h-5 text-muted-foreground" />}
    </motion.div>
  );
}

export const AdminItem = memo(AdminItemComponent);
