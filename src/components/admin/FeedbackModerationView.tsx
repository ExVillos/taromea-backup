import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { PageHeader } from '@/components/PageHeader';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  ThumbsUp, 
  ThumbsDown, 
  Flag, 
  CheckCircle, 
  RefreshCw, 
  MessageSquare,
  Clock,
  User,
  Trash2,
  Eye
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAIFeedback, AIFeedback } from '@/hooks/useAIFeedback';
import { guides } from '@/data/guides';
import { format, Locale } from 'date-fns';
import { pl, enUS, de, nl, ru, uk, pt, it, es, fr, sv, nb } from 'date-fns/locale';
import { useLanguage } from '@/contexts/LanguageContext';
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
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { supabase } from '@/integrations/supabase/client';

interface FeedbackModerationViewProps {
  onBack: () => void;
}

const dateLocales: Record<string, Locale> = {
  pl, en: enUS, de, nl, ru, uk, pt, it, es, fr, sv, no: nb
};

export function FeedbackModerationView({ onBack }: FeedbackModerationViewProps) {
  const { t, language } = useLanguage();
  const dateLocale = dateLocales[language] || enUS;

  const {
    feedbackList,
    stats,
    isLoading,
    fetchFeedbackStats,
    fetchAllFeedback,
    markAsReviewed,
    deleteFeedback
  } = useAIFeedback();

  const [filterMentor, setFilterMentor] = useState<string>('all');
  const [filterType, setFilterType] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [selectedFeedback, setSelectedFeedback] = useState<AIFeedback | null>(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const [journalEntry, setJournalEntry] = useState<any | null>(null);
  const [isLoadingEntry, setIsLoadingEntry] = useState(false);

  const loadData = useCallback(async () => {
    await fetchFeedbackStats();
    await fetchAllFeedback({
      guideId: filterMentor !== 'all' ? filterMentor : undefined,
      readingType: filterType !== 'all' ? filterType : undefined,
      flaggedOnly: filterStatus === 'flagged',
      pendingOnly: filterStatus === 'pending'
    });
  }, [fetchFeedbackStats, fetchAllFeedback, filterMentor, filterType, filterStatus]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleViewDetails = async (feedback: AIFeedback) => {
    setSelectedFeedback(feedback);
    
    if (feedback.journal_entry_id) {
      setIsLoadingEntry(true);
      try {
        const { data, error } = await supabase
          .from('journal_entries')
          .select('*')
          .eq('id', feedback.journal_entry_id)
          .single();
        
        if (!error && data) {
          setJournalEntry(data);
        }
      } catch (err) {
        console.error('Error loading journal entry:', err);
      } finally {
        setIsLoadingEntry(false);
      }
    }
  };

  const handleMarkReviewed = async (id: string) => {
    await markAsReviewed(id);
    await loadData();
  };

  const handleDelete = async () => {
    if (deleteConfirmId) {
      await deleteFeedback(deleteConfirmId);
      setDeleteConfirmId(null);
      await loadData();
    }
  };

  const getMentorName = (mentorId: string | null | undefined) => {
    if (!mentorId) return t('admin.feedback.noMentor');
    const mentor = guides.find(m => m.id === mentorId);
    return mentor?.name || mentorId;
  };

  const getReadingTypeLabel = (type: string) => {
    switch (type) {
      case 'spread': return t('admin.feedback.typeSpread');
      case 'chat': return t('admin.feedback.typeChat');
      case 'card-of-day': return t('admin.feedback.typeCardOfDay');
      default: return type;
    }
  };

  return (
    <div className="min-h-screen pb-24">
      <PageHeader title={t('admin.feedback.title')} onBack={onBack} />

      <div className="px-4 space-y-6">
        {/* Statistics Cards */}
        {stats && (
          <div className="grid grid-cols-2 gap-3">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-card/50 rounded-xl p-4 border border-gold/10"
            >
              <div className="flex items-center gap-2 mb-2">
                <ThumbsUp className="w-4 h-4 text-green-500" />
                <span className="text-xs text-muted-foreground">{t('admin.feedback.positiveFeedback')}</span>
              </div>
              <div className="flex items-end gap-2">
                <span className="text-2xl font-display text-green-500">{stats.helpfulPercentage}%</span>
                <span className="text-xs text-muted-foreground mb-1">({stats.helpful}/{stats.total})</span>
              </div>
              <Progress value={stats.helpfulPercentage} className="h-1 mt-2" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-card/50 rounded-xl p-4 border border-gold/10"
            >
              <div className="flex items-center gap-2 mb-2">
                <Flag className="w-4 h-4 text-red-500" />
                <span className="text-xs text-muted-foreground">{t('admin.feedback.reports')}</span>
              </div>
              <div className="flex items-end gap-2">
                <span className="text-2xl font-display text-red-500">{stats.flagged}</span>
                <span className="text-xs text-muted-foreground mb-1">
                  ({stats.pendingReview} {t('admin.feedback.toReview')})
                </span>
              </div>
            </motion.div>
          </div>
        )}

        {/* Filters */}
        <div className="flex gap-2 flex-wrap">
          <Select value={filterMentor} onValueChange={setFilterMentor}>
            <SelectTrigger className="w-[140px] bg-card/50 border-gold/20">
              <SelectValue placeholder="Mentor" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t('admin.feedback.allMentors')}</SelectItem>
              {guides.map(m => (
                <SelectItem key={m.id} value={m.id}>{m.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={filterType} onValueChange={setFilterType}>
            <SelectTrigger className="w-[140px] bg-card/50 border-gold/20">
              <SelectValue placeholder="Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t('admin.feedback.allTypes')}</SelectItem>
              <SelectItem value="spread">{t('admin.feedback.spreads')}</SelectItem>
              <SelectItem value="chat">{t('admin.feedback.conversations')}</SelectItem>
              <SelectItem value="card-of-day">{t('admin.feedback.cardOfDay')}</SelectItem>
            </SelectContent>
          </Select>

          <Select value={filterStatus} onValueChange={setFilterStatus}>
            <SelectTrigger className="w-[140px] bg-card/50 border-gold/20">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t('admin.feedback.all')}</SelectItem>
              <SelectItem value="flagged">{t('admin.feedback.flagged')}</SelectItem>
              <SelectItem value="pending">{t('admin.feedback.pending')}</SelectItem>
            </SelectContent>
          </Select>

          <Button
            variant="outline"
            size="icon"
            onClick={loadData}
            disabled={isLoading}
            className="border-gold/20"
          >
            <RefreshCw className={cn("w-4 h-4", isLoading && "animate-spin")} />
          </Button>
        </div>

        {/* Feedback List */}
        <ScrollArea className="h-[calc(100vh-350px)]">
          <div className="space-y-3">
            {feedbackList.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                <MessageSquare className="w-12 h-12 mx-auto mb-3 opacity-50" />
                <p>{t('admin.feedback.noFeedback')}</p>
              </div>
            ) : (
              feedbackList.map((feedback, index) => (
                <motion.div
                  key={feedback.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className={cn(
                    'bg-card/50 rounded-xl p-4 border',
                    feedback.flagged_as_harmful 
                      ? 'border-red-500/30 bg-red-500/5' 
                      : 'border-gold/10'
                  )}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-2">
                        {feedback.helpful ? (
                          <Badge variant="outline" className="bg-green-500/10 text-green-500 border-green-500/30">
                            <ThumbsUp className="w-3 h-3 mr-1" />
                            {t('admin.feedback.helpful')}
                          </Badge>
                        ) : (
                          <Badge variant="outline" className="bg-red-500/10 text-red-500 border-red-500/30">
                            <ThumbsDown className="w-3 h-3 mr-1" />
                            {t('admin.feedback.notHelpful')}
                          </Badge>
                        )}
                        
                        <Badge variant="outline" className="bg-card border-gold/20 text-xs">
                          {getReadingTypeLabel(feedback.reading_type)}
                        </Badge>
                        
                        {feedback.flagged_as_harmful && (
                          <Badge variant="destructive" className="gap-1">
                            <Flag className="w-3 h-3" />
                            {t('admin.feedback.reported')}
                          </Badge>
                        )}
                        
                        {feedback.reviewed && (
                          <Badge variant="outline" className="bg-green-500/10 text-green-500 border-green-500/30">
                            <CheckCircle className="w-3 h-3 mr-1" />
                            {t('admin.feedback.reviewed')}
                          </Badge>
                        )}
                      </div>

                      <div className="text-xs text-muted-foreground flex items-center gap-3 mb-2">
                        <span className="flex items-center gap-1">
                          <User className="w-3 h-3" />
                          {getMentorName(feedback.mentor_id)}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {format(new Date(feedback.created_at), 'dd MMM yyyy, HH:mm', { locale: dateLocale })}
                        </span>
                      </div>

                      {feedback.comment && (
                        <p className="text-sm text-foreground/80 mb-2 line-clamp-2">
                          "{feedback.comment}"
                        </p>
                      )}

                      {feedback.flag_reason && (
                        <p className="text-sm text-red-500/80 mb-2">
                          <strong>{t('admin.feedback.flagReason')}</strong> {feedback.flag_reason}
                        </p>
                      )}
                    </div>

                    <div className="flex gap-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleViewDetails(feedback)}
                        className="h-8 w-8"
                      >
                        <Eye className="w-4 h-4" />
                      </Button>
                      
                      {feedback.flagged_as_harmful && !feedback.reviewed && (
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleMarkReviewed(feedback.id)}
                          className="h-8 w-8 text-green-500 hover:text-green-400"
                        >
                          <CheckCircle className="w-4 h-4" />
                        </Button>
                      )}
                      
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setDeleteConfirmId(feedback.id)}
                        className="h-8 w-8 text-destructive hover:text-destructive"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </motion.div>
              ))
            )}
          </div>
        </ScrollArea>
      </div>

      {/* Details Dialog */}
      <Dialog open={!!selectedFeedback} onOpenChange={() => {
        setSelectedFeedback(null);
        setJournalEntry(null);
      }}>
        <DialogContent className="max-w-lg max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{t('admin.feedback.details')}</DialogTitle>
          </DialogHeader>
          
          {selectedFeedback && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">{t('admin.feedback.type')}</span>
                  <p className="font-medium">{getReadingTypeLabel(selectedFeedback.reading_type)}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">{t('admin.feedback.mentor')}</span>
                  <p className="font-medium">{getMentorName(selectedFeedback.mentor_id)}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">{t('admin.feedback.rating')}</span>
                  <p className="font-medium">
                    {selectedFeedback.helpful ? t('admin.feedback.ratingHelpful') : t('admin.feedback.ratingNotHelpful')}
                  </p>
                </div>
                <div>
                  <span className="text-muted-foreground">{t('admin.feedback.date')}</span>
                  <p className="font-medium">
                    {format(new Date(selectedFeedback.created_at), 'dd MMMM yyyy, HH:mm', { locale: dateLocale })}
                  </p>
                </div>
              </div>

              {selectedFeedback.comment && (
                <div>
                  <span className="text-muted-foreground text-sm">{t('admin.feedback.comment')}</span>
                  <p className="mt-1 p-3 bg-card/50 rounded-lg border border-gold/10">
                    {selectedFeedback.comment}
                  </p>
                </div>
              )}

              {selectedFeedback.flag_reason && (
                <div>
                  <span className="text-red-500 text-sm">{t('admin.feedback.flagReason')}</span>
                  <p className="mt-1 p-3 bg-red-500/10 rounded-lg border border-red-500/20 text-red-500">
                    {selectedFeedback.flag_reason}
                  </p>
                </div>
              )}

              {isLoadingEntry ? (
                <div className="text-center py-4">
                  <RefreshCw className="w-6 h-6 animate-spin mx-auto text-muted-foreground" />
                </div>
              ) : journalEntry && (
                <div>
                  <span className="text-muted-foreground text-sm">{t('admin.feedback.relatedEntry')}</span>
                  <div className="mt-1 p-3 bg-card/50 rounded-lg border border-gold/10 space-y-2">
                    <p className="font-medium">{journalEntry.spread_name}</p>
                    {journalEntry.question && (
                      <p className="text-sm text-muted-foreground">{t('admin.feedback.question')} {journalEntry.question}</p>
                    )}
                    {journalEntry.ai_analysis && (
                      <div className="max-h-40 overflow-y-auto">
                        <p className="text-sm">{journalEntry.ai_analysis.substring(0, 500)}...</p>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation */}
      <AlertDialog open={!!deleteConfirmId} onOpenChange={() => setDeleteConfirmId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{t('admin.feedback.deleteTitle')}</AlertDialogTitle>
            <AlertDialogDescription>
              {t('admin.feedback.deleteDesc')}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{t('admin.feedback.cancel')}</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} className="bg-destructive text-destructive-foreground">
              {t('admin.feedback.delete')}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
