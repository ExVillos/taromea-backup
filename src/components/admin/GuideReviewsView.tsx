import { useState, useEffect, useMemo, useCallback } from 'react';
import { motion } from 'framer-motion';
import { PageHeader } from '@/components/PageHeader';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { 
  Star, 
  Check, 
  X, 
  Trash2, 
  Flag,
  RefreshCw,
  MessageSquare
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useGuideReviews } from '@/hooks/useGuideReviews';
import { useCustomGuides } from '@/hooks/useCustomGuides';
import { format } from 'date-fns';
import { pl } from 'date-fns/locale';

interface GuideReviewsViewProps {
  onBack: () => void;
}

function StarDisplay({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={cn(
            'w-4 h-4',
            star <= rating ? 'fill-gold text-gold' : 'text-muted-foreground/30'
          )}
        />
      ))}
    </div>
  );
}

export function GuideReviewsView({ onBack }: GuideReviewsViewProps) {
  const { 
    reviews, 
    isLoading, 
    fetchAllReviews, 
    moderateReview, 
    deleteReview 
  } = useGuideReviews();
  const { guides, fetchGuides } = useCustomGuides();

  const [filter, setFilter] = useState<'all' | 'pending' | 'approved' | 'flagged'>('pending');
  const [selectedGuideId, setSelectedGuideId] = useState<string>('all');
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  useEffect(() => {
    fetchGuides();
    fetchAllReviews(filter);
  }, [fetchGuides, fetchAllReviews, filter]);

  const getGuideName = useCallback((guideId: string): string => {
    const guide = guides.find(g => g.id === guideId);
    return guide?.name || 'Nieznany przewodnik';
  }, [guides]);

  const filteredReviews = useMemo(() => 
    selectedGuideId === 'all' 
      ? reviews 
      : reviews.filter(r => r.guide_id === selectedGuideId),
    [reviews, selectedGuideId]
  );

  const pendingCount = useMemo(() => 
    reviews.filter(r => !r.is_approved && !r.is_flagged).length,
    [reviews]
  );

  const flaggedCount = useMemo(() => 
    reviews.filter(r => r.is_flagged).length,
    [reviews]
  );

  const handleApprove = async (reviewId: string) => {
    await moderateReview(reviewId, true);
  };

  const handleReject = async (reviewId: string) => {
    await moderateReview(reviewId, false);
  };

  const handleDelete = async () => {
    if (!deleteConfirmId) return;
    await deleteReview(deleteConfirmId);
    setDeleteConfirmId(null);
  };

  return (
    <div className="min-h-screen pb-24">
      <PageHeader title="Moderacja recenzji" onBack={onBack} />
      
      <ScrollArea className="h-[calc(100vh-180px)]">
        <div className="px-4 space-y-6">
          {/* Filters */}
          <div className="flex flex-col gap-3">
            <div className="flex gap-2">
              <Select value={filter} onValueChange={(v) => setFilter(v as typeof filter)}>
                <SelectTrigger className="flex-1 bg-card/50 border-gold/20">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="pending">
                    Oczekujące {pendingCount > 0 && `(${pendingCount})`}
                  </SelectItem>
                  <SelectItem value="approved">Zatwierdzone</SelectItem>
                  <SelectItem value="flagged">
                    Zgłoszone {flaggedCount > 0 && `(${flaggedCount})`}
                  </SelectItem>
                  <SelectItem value="all">Wszystkie</SelectItem>
                </SelectContent>
              </Select>

              <Button
                variant="outline"
                size="icon"
                onClick={() => fetchAllReviews(filter)}
                className="border-gold/30"
              >
                <RefreshCw className={cn('w-4 h-4', isLoading && 'animate-spin')} />
              </Button>
            </div>

            <Select value={selectedGuideId} onValueChange={setSelectedGuideId}>
              <SelectTrigger className="bg-card/50 border-gold/20">
                <SelectValue placeholder="Filtruj wg przewodnika" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Wszyscy przewodnicy</SelectItem>
                {guides.map((guide) => (
                  <SelectItem key={guide.id} value={guide.id}>
                    {guide.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Reviews list */}
          {isLoading ? (
            <div className="flex items-center justify-center py-12">
              <RefreshCw className="w-8 h-8 text-gold animate-spin" />
            </div>
          ) : filteredReviews.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              <MessageSquare className="w-12 h-12 mx-auto mb-3 opacity-30" />
              <p>Brak recenzji do wyświetlenia</p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredReviews.map((review) => (
                <motion.div
                  key={review.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={cn(
                    'p-4 rounded-xl bg-card/50 border transition-all',
                    review.is_flagged 
                      ? 'border-red-500/30' 
                      : review.is_approved 
                        ? 'border-green-500/30' 
                        : 'border-gold/20'
                  )}
                >
                  {/* Header */}
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <StarDisplay rating={review.rating} />
                        <span className="text-sm text-muted-foreground">
                          ({review.rating}/5)
                        </span>
                      </div>
                      <p className="text-sm text-cosmic">
                        Przewodnik: {getGuideName(review.guide_id)}
                      </p>
                    </div>

                    <div className="flex flex-col items-end gap-1">
                      {review.is_approved && (
                        <Badge variant="outline" className="bg-green-500/10 text-green-400 border-green-500/30">
                          Zatwierdzona
                        </Badge>
                      )}
                      {review.is_flagged && (
                        <Badge variant="outline" className="bg-red-500/10 text-red-400 border-red-500/30">
                          <Flag className="w-3 h-3 mr-1" />
                          Zgłoszona
                        </Badge>
                      )}
                      {!review.is_approved && !review.is_flagged && (
                        <Badge variant="outline" className="bg-yellow-500/10 text-yellow-400 border-yellow-500/30">
                          Oczekuje
                        </Badge>
                      )}
                    </div>
                  </div>

                  {/* Review text */}
                  {review.review_text && (
                    <p className="text-sm text-foreground/80 mb-3 italic">
                      "{review.review_text}"
                    </p>
                  )}

                  {/* Detailed ratings */}
                  {(review.helpfulness || review.accuracy || review.communication) && (
                    <div className="flex flex-wrap gap-3 mb-3 text-xs text-muted-foreground">
                      {review.helpfulness && (
                        <span>Pomocność: {review.helpfulness}/5</span>
                      )}
                      {review.accuracy && (
                        <span>Trafność: {review.accuracy}/5</span>
                      )}
                      {review.communication && (
                        <span>Komunikacja: {review.communication}/5</span>
                      )}
                    </div>
                  )}

                  {/* Flag reason */}
                  {review.is_flagged && review.flag_reason && (
                    <div className="p-2 mb-3 rounded-lg bg-red-500/10 border border-red-500/20">
                      <p className="text-xs text-red-400">
                        Powód zgłoszenia: {review.flag_reason}
                      </p>
                    </div>
                  )}

                  {/* Meta */}
                  <div className="flex items-center justify-between text-xs text-muted-foreground mb-3">
                    <span>
                      {format(new Date(review.created_at), 'd MMM yyyy, HH:mm', { locale: pl })}
                    </span>
                    {review.moderated_at && (
                      <span>
                        Moderacja: {format(new Date(review.moderated_at), 'd MMM yyyy', { locale: pl })}
                      </span>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2">
                    {!review.is_approved && (
                      <Button
                        size="sm"
                        onClick={() => handleApprove(review.id)}
                        className="flex-1 bg-green-500/20 text-green-400 hover:bg-green-500/30 border-0"
                      >
                        <Check className="w-4 h-4 mr-1" />
                        Zatwierdź
                      </Button>
                    )}
                    {review.is_approved && (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleReject(review.id)}
                        className="flex-1 border-yellow-500/30 text-yellow-400"
                      >
                        <X className="w-4 h-4 mr-1" />
                        Cofnij
                      </Button>
                    )}
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => setDeleteConfirmId(review.id)}
                      className="border-red-500/30 text-red-400 hover:bg-red-500/10"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </ScrollArea>

      {/* Delete confirmation */}
      <AlertDialog open={!!deleteConfirmId} onOpenChange={() => setDeleteConfirmId(null)}>
        <AlertDialogContent className="bg-card border-gold/20">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-red-400">Usuń recenzję</AlertDialogTitle>
            <AlertDialogDescription>
              Czy na pewno chcesz usunąć tę recenzję? Ta operacja jest nieodwracalna.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="border-gold/20">Anuluj</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} className="bg-red-500 hover:bg-red-600">
              Usuń
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
