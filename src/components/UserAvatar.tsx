import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';
import { useSignedUrl } from '@/hooks/useSignedUrl';

interface UserAvatarProps {
  avatarUrl?: string | null;
  displayName?: string | null;
  email?: string | null;
  className?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
}

const sizeClasses = {
  xs: 'h-6 w-6 text-[0.625rem]',
  sm: 'h-8 w-8 text-xs',
  md: 'h-10 w-10 text-sm',
  lg: 'h-12 w-12 text-base',
  xl: 'h-16 w-16 text-lg',
};

export function UserAvatar({ 
  avatarUrl, 
  displayName, 
  email, 
  className,
  size = 'md' 
}: UserAvatarProps) {
  // Use signed URL for private storage buckets
  const { signedUrl } = useSignedUrl(avatarUrl);

  const getInitials = () => {
    if (displayName) {
      const names = displayName.split(' ');
      if (names.length >= 2) {
        return `${names[0][0]}${names[1][0]}`.toUpperCase();
      }
      return displayName.slice(0, 2).toUpperCase();
    }
    if (email) {
      return email.slice(0, 2).toUpperCase();
    }
    return '??';
  };

  return (
    <Avatar className={cn(sizeClasses[size], 'shrink-0', className)}>
      {signedUrl && (
        <AvatarImage 
          src={signedUrl} 
          alt={displayName || 'User avatar'}
          className="object-cover"
        />
      )}
      <AvatarFallback className="bg-cosmic/20 text-cosmic-light border border-cosmic/30">
        {getInitials()}
      </AvatarFallback>
    </Avatar>
  );
}
