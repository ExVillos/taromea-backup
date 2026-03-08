import { UserPlus, UserMinus, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuthorFollows } from '@/hooks/useAuthorFollows';
import { useAuth } from '@/hooks/useAuth';
import { useLanguage } from '@/contexts/LanguageContext';
import { cn } from '@/lib/utils';

interface FollowAuthorButtonProps {
  authorId: string;
  variant?: 'default' | 'outline' | 'ghost';
  size?: 'default' | 'sm' | 'lg' | 'icon';
  showText?: boolean;
  className?: string;
}

export function FollowAuthorButton({
  authorId,
  variant = 'outline',
  size = 'sm',
  showText = true,
  className
}: FollowAuthorButtonProps) {
  const { user } = useAuth();
  const { t } = useLanguage();
  const { isFollowing, toggleFollow, isLoading } = useAuthorFollows();
  
  const following = isFollowing(authorId);

  // Don't show if not logged in or if trying to follow yourself
  if (!user || user.id === authorId) {
    return null;
  }

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleFollow(authorId);
  };

  return (
    <Button
      variant={following ? 'default' : variant}
      size={size}
      onClick={handleClick}
      disabled={isLoading}
      className={cn(
        following && 'bg-gold hover:bg-gold/90 text-black',
        className
      )}
    >
      {isLoading ? (
        <Loader2 className="w-4 h-4 animate-spin" />
      ) : following ? (
        <>
          <UserMinus className="w-4 h-4" />
          {showText && <span className="ml-1">{t('followAuthor.following')}</span>}
        </>
      ) : (
        <>
          <UserPlus className="w-4 h-4" />
          {showText && <span className="ml-1">{t('followAuthor.follow')}</span>}
        </>
      )}
    </Button>
  );
}
