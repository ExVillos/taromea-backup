import { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { PageHeader } from '@/components/PageHeader';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useSharedThemes, SharedTheme } from '@/hooks/useSharedThemes';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/hooks/useAuth';
import { useToast } from '@/hooks/use-toast';
import { Heart, Eye, Check, Crown } from 'lucide-react';
import { LoadingSpinner } from '@/components/ui/loading-spinner';
import { EmptyState } from '@/components/ui/empty-state';
import { cn } from '@/lib/utils';
import { ThemePreviewModal } from './ThemePreviewModal';
import { useSubscription, FREE_LIMITS } from '@/hooks/useSubscription';
import { UpgradeModal } from '@/components/premium/UpgradeModal';

interface ThemeGalleryProps {
  onBack: () => void;
}

interface ThemeCardProps {
  theme: SharedTheme;
  isLiked: boolean;
  onLike: () => void;
  onApply: () => void;
  onPreview: () => void;
  isActive: boolean;
  t: (key: string) => string;
}

function ThemeCard({ theme, isLiked, onLike, onApply, onPreview, isActive, t }: ThemeCardProps) {
  const [showInlinePreview, setShowInlinePreview] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn(
        'rounded-xl border overflow-hidden',
        isActive ? 'border-gold/60 bg-gold/5' : 'border-gold/10 bg-card/50'
      )}
    >
      {/* Color preview */}
      <div 
        className="h-16 flex items-center justify-center gap-2 p-3"
        style={{ backgroundColor: `hsl(${theme.colors.background})` }}
      >
        <div 
          className="w-8 h-8 rounded-full border-2"
          style={{ 
            backgroundColor: `hsl(${theme.colors.gold})`,
            borderColor: `hsl(${theme.colors.foreground} / 0.2)`
          }}
        />
        <div 
          className="w-8 h-8 rounded-full border-2"
          style={{ 
            backgroundColor: `hsl(${theme.colors.cosmicPurple})`,
            borderColor: `hsl(${theme.colors.foreground} / 0.2)`
          }}
        />
        <div 
          className="w-8 h-8 rounded-full border-2"
          style={{ 
            backgroundColor: `hsl(${theme.colors.card})`,
            borderColor: `hsl(${theme.colors.foreground} / 0.2)`
          }}
        />
      </div>

      {/* Info */}
      <div className="p-4 space-y-3">
        <div>
          <h4 className="font-display text-foreground text-sm">{theme.name}</h4>
          {theme.description && (
            <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{theme.description}</p>
          )}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={onLike}
            className={cn(
              'flex-1 h-8',
              isLiked ? 'text-red-400' : 'text-muted-foreground'
            )}
          >
            <Heart className={cn('w-4 h-4 mr-1', isLiked && 'fill-current')} />
            {theme.likes_count}
          </Button>

          <Button
            variant="ghost"
            size="sm"
            onClick={onPreview}
            className="flex-1 h-8 text-muted-foreground"
          >
            <Eye className="w-4 h-4 mr-1" />
            {t('themeGallery.preview')}
          </Button>

          <Button
            variant={isActive ? 'mystical' : 'outline'}
            size="sm"
            onClick={onApply}
            className="flex-1 h-8"
            disabled={isActive}
          >
            {isActive ? (
              <>
                <Check className="w-4 h-4 mr-1" />
                {t('themeGallery.active')}
              </>
            ) : (
              t('themeGallery.apply')
            )}
          </Button>
        </div>

        {/* Inline preview expansion */}
        {showInlinePreview && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="pt-3 border-t border-gold/10"
          >
            <div 
              className="rounded-lg p-3"
              style={{ backgroundColor: `hsl(${theme.colors.background})` }}
            >
              <div 
                className="p-2 rounded"
                style={{ backgroundColor: `hsl(${theme.colors.card})` }}
              >
                <p 
                  className="text-xs font-display"
                  style={{ color: `hsl(${theme.colors.foreground})` }}
                >
                  {t('themeGallery.sampleText')}
                </p>
                <p 
                  className="text-[0.625rem] mt-1"
                  style={{ color: `hsl(${theme.colors.mutedForeground})` }}
                >
                  {t('themeGallery.secondaryText')}
                </p>
              </div>
              <div className="flex gap-1.5 mt-2">
                <span 
                   className="px-2 py-0.5 rounded text-[0.625rem]"
                  style={{ 
                    backgroundColor: `hsl(${theme.colors.gold})`,
                    color: `hsl(${theme.colors.background})`
                  }}
                >
                  Gold
                </span>
                <span 
                  className="px-2 py-0.5 rounded text-[0.625rem]"
                  style={{ 
                    backgroundColor: `hsl(${theme.colors.cosmicPurple})`,
                    color: `hsl(${theme.colors.foreground})`
                  }}
                >
                  Accent
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}

export function ThemeGallery({ onBack }: ThemeGalleryProps) {
  const { t } = useLanguage();
  const { user } = useAuth();
  const { isPremium } = useSubscription();
  const { 
    themes, 
    loading, 
    fetchPublicThemes, 
    fetchUserLikes,
    likeTheme,
    hasLiked 
  } = useSharedThemes();
  const { toast } = useToast();
  
  const [sortBy, setSortBy] = useState<'popular' | 'recent'>('popular');
  const [appliedThemeId, setAppliedThemeId] = useState<string | null>(null);
  const [previewTheme, setPreviewTheme] = useState<SharedTheme | null>(null);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  
  // Limit themes for free users
  const themeLimit = FREE_LIMITS.themes_available;
  const visibleThemes = useMemo(() => {
    if (isPremium) return themes;
    return themes.slice(0, themeLimit);
  }, [themes, isPremium, themeLimit]);
  
  const hiddenThemesCount = themes.length - visibleThemes.length;

  useEffect(() => {
    fetchPublicThemes(sortBy);
    if (user) {
      fetchUserLikes();
    }
  }, [sortBy, fetchPublicThemes, fetchUserLikes, user]);

  const handleLike = async (themeId: string) => {
    if (!user) {
      toast({
        title: t('themeGallery.signIn'),
        description: t('themeGallery.mustSignIn'),
        variant: 'destructive'
      });
      return;
    }
    
    await likeTheme(themeId);
  };

  const handleApply = (sharedTheme: SharedTheme) => {
    // Apply colors directly to CSS variables
    const root = document.documentElement;
    const colors = sharedTheme.colors;
    
    root.style.setProperty('--background', colors.background);
    root.style.setProperty('--foreground', colors.foreground);
    root.style.setProperty('--card', colors.card);
    root.style.setProperty('--card-foreground', colors.cardForeground);
    root.style.setProperty('--primary', colors.primary);
    root.style.setProperty('--primary-foreground', colors.primaryForeground);
    root.style.setProperty('--secondary', colors.secondary);
    root.style.setProperty('--secondary-foreground', colors.secondaryForeground);
    root.style.setProperty('--muted', colors.muted);
    root.style.setProperty('--muted-foreground', colors.mutedForeground);
    root.style.setProperty('--accent', colors.accent);
    root.style.setProperty('--accent-foreground', colors.accentForeground);
    root.style.setProperty('--border', colors.border);
    root.style.setProperty('--gold', colors.gold);
    root.style.setProperty('--gold-light', colors.goldLight);
    root.style.setProperty('--gold-dark', colors.goldDark);
    root.style.setProperty('--cosmic-purple', colors.cosmicPurple);
    root.style.setProperty('--cosmic-purple-light', colors.cosmicPurpleLight);
    root.style.setProperty('--cosmic-purple-dark', colors.cosmicPurpleDark);
    root.style.setProperty('--mystic-blue', colors.mysticBlue);
    root.style.setProperty('--mystic-blue-light', colors.mysticBlueLight);
    
    setAppliedThemeId(sharedTheme.id);
    
    toast({
      title: t('themeGallery.applied'),
      description: sharedTheme.name
    });
  };

  return (
    <div className="flex-1">
      <PageHeader 
        title={t('themeGallery.title')} 
        onBack={onBack} 
      />
      
      {/* Sort */}
      <div className="px-4 pb-4">
        <Select value={sortBy} onValueChange={(v) => setSortBy(v as 'popular' | 'recent')}>
          <SelectTrigger className="w-40 bg-card/50 border-gold/20">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="popular">
              {t('themeGallery.popular')}
            </SelectItem>
            <SelectItem value="recent">
              {t('themeGallery.recent')}
            </SelectItem>
          </SelectContent>
        </Select>
      </div>
      
      <ScrollArea className="h-[calc(100vh-220px)]">
        <div className="px-4 space-y-4">
          {loading ? (
            <LoadingSpinner centered size="md" />
          ) : themes.length === 0 ? (
            <EmptyState
              message={t('themeGallery.noThemes')}
            />
          ) : (
            <div className="grid grid-cols-1 gap-4">
              {visibleThemes.map((theme) => (
                <ThemeCard
                  key={theme.id}
                  theme={theme}
                  isLiked={hasLiked(theme.id)}
                  onLike={() => handleLike(theme.id)}
                  onApply={() => handleApply(theme)}
                  onPreview={() => setPreviewTheme(theme)}
                  isActive={appliedThemeId === theme.id}
                  t={t}
                />
              ))}
              
              {/* Premium notice for hidden themes */}
              {hiddenThemesCount > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 rounded-xl bg-gold/10 border border-gold/20 text-center"
                >
                  <Crown className="w-6 h-6 text-gold mx-auto mb-2" />
                  <p className="text-sm text-foreground mb-2">
                    +{hiddenThemesCount} {t('themeGallery.moreWithPremium')}
                  </p>
                  <Button
                    variant="mystical"
                    size="sm"
                    onClick={() => setShowUpgradeModal(true)}
                  >
                    {t('themeGallery.unlockAll')}
                  </Button>
                </motion.div>
              )}
            </div>
          )}
        </div>
      </ScrollArea>

      {/* Theme Preview Modal */}
      <ThemePreviewModal
        theme={previewTheme}
        isOpen={!!previewTheme}
        onClose={() => setPreviewTheme(null)}
        onApply={() => {
          if (previewTheme) {
            handleApply(previewTheme);
            setPreviewTheme(null);
          }
        }}
      />
      
      {/* Upgrade Modal */}
      <UpgradeModal 
        open={showUpgradeModal} 
        onOpenChange={setShowUpgradeModal}
        feature="all_themes"
      />
    </div>
  );
}
