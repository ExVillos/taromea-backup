import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, Plus, Star, Clock, SortAsc, Heart, User, Crown } from 'lucide-react';
import { PageHeader } from '@/components/PageHeader';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useLanguage } from '@/contexts/LanguageContext';
import { useCommunitySpreads, CommunitySpread } from '@/hooks/useCommunitySpreads';
import { CommunitySpreadCard } from '@/components/community/CommunitySpreadCard';
import { CreateCommunitySpreadDialog } from '@/components/community/CreateCommunitySpreadDialog';
import { CommunitySpreadDetailDialog } from '@/components/community/CommunitySpreadDetailDialog';
import { useAuth } from '@/hooks/useAuth';
import { useSubscription } from '@/hooks/useSubscription';
import { UpgradeModal } from '@/components/premium/UpgradeModal';

const CATEGORY_KEYS = ['all', 'love', 'family', 'karmic', 'money', 'problems', 'personality', 'travel', 'education', 'zodiac', 'other'] as const;

interface CommunitySpreadsViewProps {
  onBack: () => void;
  onSelectSpread: (spread: CommunitySpread) => void;
}

export function CommunitySpreadsView({
  onBack,
  onSelectSpread
}: CommunitySpreadsViewProps) {
  const { t, language } = useLanguage();
  const { user } = useAuth();
  const { canUseFeature } = useSubscription();
  const { spreads, isLoading, fetchSpreads, toggleFavorite, rateSpread } = useCommunitySpreads();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'rating' | 'newest' | 'alphabetical'>('rating');
  const [filter, setFilter] = useState<'all' | 'favorites' | 'mine'>('all');
  const [category, setCategory] = useState<string>('all');
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [selectedSpread, setSelectedSpread] = useState<CommunitySpread | null>(null);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  
  const canCreate = canUseFeature('create_community_spreads');

  useEffect(() => {
    fetchSpreads({ 
      search: searchQuery || undefined,
      sortBy,
      filter,
      category: category !== 'all' ? category : undefined
    });
  }, [fetchSpreads, searchQuery, sortBy, filter, category]);

  // Reset category when switching tabs
  useEffect(() => {
    setCategory('all');
  }, [filter]);

  const handleUseSpread = (spread: CommunitySpread) => {
    setSelectedSpread(null);
    onSelectSpread(spread);
  };

  return (
    <div className="flex-1">
      <PageHeader
        title={t('communitySpreads.title')}
        subtitle={t('communitySpreads.subtitle')}
        onBack={onBack}
      />

      <div className="px-4 space-y-4">
        {/* Search and Create */}
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t('communitySpreads.search')}
              className="pl-9"
            />
          </div>
          
          {user && (
            canCreate ? (
              <Button
                variant="mystical"
                size="icon"
                onClick={() => setShowCreateDialog(true)}
              >
                <Plus className="w-5 h-5" />
              </Button>
            ) : (
              <Button
                variant="outline"
                size="icon"
                onClick={() => setShowUpgradeModal(true)}
                className="border-gold/30 relative"
              >
                <Plus className="w-5 h-5 text-muted-foreground" />
                <Crown className="absolute -top-1 -right-1 w-3 h-3 text-gold" />
              </Button>
            )
          )}
        </div>

        {/* Filters */}
        <div className="flex gap-2 flex-wrap">
          <Tabs value={filter} onValueChange={(v) => setFilter(v as typeof filter)}>
            <TabsList className="bg-card/60">
              <TabsTrigger value="all" className="text-xs">
                {t('communitySpreads.filterAll')}
              </TabsTrigger>
              <TabsTrigger value="favorites" className="text-xs">
                <Heart className="w-3 h-3 mr-1" />
                {t('communitySpreads.favorites')}
              </TabsTrigger>
              {user && (
                <TabsTrigger value="mine" className="text-xs">
                  <User className="w-3 h-3 mr-1" />
                  {t('communitySpreads.mine')}
                </TabsTrigger>
              )}
            </TabsList>
          </Tabs>

          <Select value={sortBy} onValueChange={(v) => setSortBy(v as typeof sortBy)}>
            <SelectTrigger className="w-auto bg-card/60">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="rating">
                <span className="flex items-center gap-2">
                  <Star className="w-3 h-3" />
                  {t('communitySpreads.sortByRating')}
                </span>
              </SelectItem>
              <SelectItem value="newest">
                <span className="flex items-center gap-2">
                  <Clock className="w-3 h-3" />
                  {t('communitySpreads.sortByNewest')}
                </span>
              </SelectItem>
              <SelectItem value="alphabetical">
                <span className="flex items-center gap-2">
                  <SortAsc className="w-3 h-3" />
                  {t('communitySpreads.sortByName')}
                </span>
              </SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Category filter */}
        <div className="flex gap-1.5 flex-wrap">
          {CATEGORY_KEYS.map((key) => (
            <button
              key={key}
              onClick={() => setCategory(key)}
              className={cn(
                'px-2.5 py-1 rounded-full text-xs transition-colors border',
                category === key
                  ? 'bg-gold/20 border-gold/40 text-gold'
                  : 'bg-card/40 border-gold/10 text-muted-foreground hover:border-gold/20 hover:text-foreground'
              )}
            >
              {key === 'all' ? t('communitySpreads.allCategories') : t(`communitySpreads.category.${key}`)}
            </button>
          ))}
        </div>

        {/* Results */}
        {isLoading ? (
          <div className="grid grid-cols-1 gap-3">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="h-40 bg-muted/30 rounded-xl animate-pulse" />
            ))}
          </div>
        ) : spreads.length > 0 ? (
          <motion.div 
            className="grid grid-cols-1 gap-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            {spreads.map((spread, index) => (
              <CommunitySpreadCard
                key={spread.id}
                spread={spread}
                onSelect={() => setSelectedSpread(spread)}
                onToggleFavorite={() => toggleFavorite(spread.id)}
                onRate={(rating) => rateSpread(spread.id, rating)}
                delay={index * 0.03}
              />
            ))}
          </motion.div>
        ) : (
          <div className="text-center py-12 text-muted-foreground">
            <Search className="w-12 h-12 mx-auto mb-3 opacity-30" />
            <p className="text-lg mb-2">{t('communitySpreads.noResults')}</p>
            {(filter !== 'all' || category !== 'all') && (
              <Button
                variant="link"
                className="text-gold"
                onClick={() => { setFilter('all'); setCategory('all'); }}
              >
                {t('communitySpreads.clearFilters')}
              </Button>
            )}
            {user && filter === 'all' && category === 'all' && !searchQuery && (
              <Button
                variant="mystical"
                className="mt-4"
                onClick={() => setShowCreateDialog(true)}
              >
                <Plus className="w-4 h-4 mr-2" />
                {t('communitySpreads.createFirst')}
              </Button>
            )}
          </div>
        )}
      </div>

      {/* Create dialog */}
      <CreateCommunitySpreadDialog
        open={showCreateDialog}
        onOpenChange={setShowCreateDialog}
        onSuccess={() => fetchSpreads({ sortBy, filter })}
      />

      {/* Detail dialog */}
      <CommunitySpreadDetailDialog
        spread={selectedSpread}
        open={!!selectedSpread}
        onOpenChange={(open) => !open && setSelectedSpread(null)}
        onUseSpread={handleUseSpread}
        onToggleFavorite={() => selectedSpread && toggleFavorite(selectedSpread.id)}
        onRate={(rating) => selectedSpread && rateSpread(selectedSpread.id, rating)}
      />

      {/* Upgrade Modal */}
      <UpgradeModal 
        open={showUpgradeModal} 
        onOpenChange={setShowUpgradeModal}
        feature="create_community_spreads"
      />
    </div>
  );
}

function cn(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(' ');
}
