import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Users, Plus, ChevronRight, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useLanguage } from '@/contexts/LanguageContext';
import { useCommunitySpreads, CommunitySpread } from '@/hooks/useCommunitySpreads';
import { CommunitySpreadCard } from './CommunitySpreadCard';
import { CreateCommunitySpreadDialog } from './CreateCommunitySpreadDialog';
import { useAuth } from '@/hooks/useAuth';

interface CommunitySpreadSectionProps {
  onOpenFullView: () => void;
  onSelectSpread: (spread: CommunitySpread) => void;
}

export function CommunitySpreadSection({
  onOpenFullView,
  onSelectSpread
}: CommunitySpreadSectionProps) {
  const { t } = useLanguage();
  const { user } = useAuth();
  const { spreads, isLoading, fetchSpreads, toggleFavorite, rateSpread } = useCommunitySpreads();
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    fetchSpreads({ sortBy: 'rating', limit: 4 });
  }, [fetchSpreads]);

  const filteredSpreads = searchQuery
    ? spreads.filter(s => 
        s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.description?.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : spreads;

  const displayedSpreads = filteredSpreads.slice(0, 4);

  return (
    <div className="px-4 mb-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-card/60 backdrop-blur-xl rounded-2xl p-4 border border-gold/10"
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Users className="w-5 h-5 text-gold" />
            <h2 className="font-display text-lg text-foreground">
              {t('communitySpreads.title')}
            </h2>
          </div>
          
          {user && (
            <Button
              variant="mystical"
              size="sm"
              onClick={() => setShowCreateDialog(true)}
            >
              <Plus className="w-4 h-4 mr-1" />
              {t('communitySpreads.create')}
            </Button>
          )}
        </div>

        {/* Search */}
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t('communitySpreads.search')}
            className="pl-9 bg-background/50"
          />
        </div>

        {/* Spreads grid */}
        {isLoading ? (
          <div className="grid grid-cols-2 gap-3">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="h-32 bg-muted/30 rounded-xl animate-pulse" />
            ))}
          </div>
        ) : displayedSpreads.length > 0 ? (
          <div className="grid grid-cols-2 gap-3">
            {displayedSpreads.map((spread, index) => (
              <CommunitySpreadCard
                key={spread.id}
                spread={spread}
                onSelect={() => onSelectSpread(spread)}
                onToggleFavorite={() => toggleFavorite(spread.id)}
                onRate={(rating) => rateSpread(spread.id, rating)}
                delay={index * 0.05}
                compact
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-8 text-muted-foreground">
            <Users className="w-12 h-12 mx-auto mb-2 opacity-30" />
            <p>{t('communitySpreads.empty')}</p>
            {user && (
              <Button
                variant="link"
                className="text-gold mt-2"
                onClick={() => setShowCreateDialog(true)}
              >
                {t('communitySpreads.createFirst')}
              </Button>
            )}
          </div>
        )}

        {/* See more button */}
        {spreads.length > 0 && (
          <Button
            variant="ghost"
            className="w-full mt-4 text-gold hover:text-gold/80"
            onClick={onOpenFullView}
          >
            {t('communitySpreads.seeMore')}
            <ChevronRight className="w-4 h-4 ml-1" />
          </Button>
        )}
      </motion.div>

      {/* Create dialog */}
      <CreateCommunitySpreadDialog
        open={showCreateDialog}
        onOpenChange={setShowCreateDialog}
        onSuccess={() => fetchSpreads({ sortBy: 'rating', limit: 4 })}
      />
    </div>
  );
}
