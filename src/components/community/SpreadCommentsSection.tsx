import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { 
  MessageCircle, 
  Send, 
  Trash2, 
  Flag,
  User,
  Loader2,
  Reply,
  X,
  Globe
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useSpreadComments, SpreadComment } from '@/hooks/useSpreadComments';
import { useAuth } from '@/hooks/useAuth';
import { useLanguage } from '@/contexts/LanguageContext';
import { UserProfileDialog } from '@/components/profile/UserProfileDialog';
import { format } from 'date-fns';

interface SpreadCommentsSectionProps {
  spreadId: string;
  spreadStatus?: string;
}

export function SpreadCommentsSection({ spreadId, spreadStatus }: SpreadCommentsSectionProps) {
  const { user } = useAuth();
  const { t, language } = useLanguage();
  const [newComment, setNewComment] = useState('');
  const [isExpanded, setIsExpanded] = useState(false);
  const [replyingTo, setReplyingTo] = useState<SpreadComment | null>(null);
  const [profileUserId, setProfileUserId] = useState<string | null>(null);
  const [showProfileDialog, setShowProfileDialog] = useState(false);
  
  const {
    comments,
    isLoading,
    isSubmitting,
    fetchComments,
    addComment,
    deleteComment,
    flagComment
  } = useSpreadComments(spreadId);

  // Fetch comments on mount to show correct count
  useEffect(() => {
    if (spreadStatus === 'approved') {
      fetchComments();
    }
  }, [spreadStatus, fetchComments]);

  const handleSubmit = async () => {
    if (!newComment.trim()) return;
    
    const success = await addComment(newComment, replyingTo?.id);
    if (success) {
      setNewComment('');
      setReplyingTo(null);
    }
  };

  const handleReply = (comment: SpreadComment) => {
    setReplyingTo(comment);
  };

  const handleOpenProfile = (userId: string) => {
    setProfileUserId(userId);
    setShowProfileDialog(true);
  };

  const formatTimestamp = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    
    if (diffMins < 1) return t('spreadComments.justNow');
    if (diffMins < 60) return `${diffMins} min`;
    if (diffMins < 1440) return `${Math.floor(diffMins / 60)} h`;
    
    return format(date, 'd MMM HH:mm');
  };

  // Don't show comments for non-approved spreads
  if (spreadStatus !== 'approved') {
    return (
      <div className="p-3 rounded-lg bg-muted/30 border border-gold/10">
        <p className="text-xs text-muted-foreground text-center">{t('spreadComments.notApproved')}</p>
      </div>
    );
  }

  // Group comments: top-level first, then replies under parents
  const topLevelComments = comments.filter(c => !c.parent_id);
  const repliesMap = new Map<string, SpreadComment[]>();
  comments.filter(c => c.parent_id).forEach(c => {
    const existing = repliesMap.get(c.parent_id!) || [];
    existing.push(c);
    repliesMap.set(c.parent_id!, existing);
  });

  return (
    <div className="space-y-3">
      {/* Toggle Button */}
      <Button
        variant="ghost"
        className="w-full justify-between text-muted-foreground hover:text-foreground"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <span className="flex items-center gap-2">
          <MessageCircle className="w-4 h-4" />
          {t('spreadComments.comments')} ({comments.length})
        </span>
        <motion.span
          animate={{ rotate: isExpanded ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          ▼
        </motion.span>
      </Button>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1, overflow: 'visible' }}
            exit={{ height: 0, opacity: 0, overflow: 'hidden' }}
            transition={{ duration: 0.3 }}
            style={{ overflow: 'hidden' }}
          >
            <div className="space-y-3 pt-2 pb-1">
              {/* Reply indicator */}
              {replyingTo && (
                <div className="flex items-center gap-2 px-3 py-2 bg-gold/10 rounded-lg border border-gold/20 text-xs">
                  <Reply className="w-3 h-3 text-gold shrink-0" />
                  <span className="text-muted-foreground truncate">
                    {t('spreadComments.replyingTo').replace('{name}', replyingTo.author_name || 'Anonim')}
                  </span>
                  <button
                    onClick={() => setReplyingTo(null)}
                    className="ml-auto text-muted-foreground hover:text-foreground"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              )}

              {/* Comment Input */}
              {user ? (
                <div className="flex gap-2">
                  <Textarea
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    placeholder={replyingTo ? t('spreadComments.reply') + '...' : t('spreadComments.addComment')}
                    className="min-h-[60px] bg-card/50 border-gold/20 resize-none"
                    maxLength={500}
                  />
                  <Button
                    onClick={handleSubmit}
                    disabled={isSubmitting || !newComment.trim()}
                    size="sm"
                    className="h-auto"
                  >
                    {isSubmitting ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Send className="w-4 h-4" />
                    )}
                  </Button>
                </div>
              ) : (
                <p className="text-xs text-center text-muted-foreground py-2">
                  {t('spreadComments.loginToComment')}
                </p>
              )}

              {/* Comments List */}
              <div className="space-y-2 max-h-[400px] overflow-y-auto">
                {isLoading ? (
                  <div className="flex items-center justify-center py-4">
                    <Loader2 className="w-5 h-5 animate-spin text-muted-foreground" />
                    <span className="ml-2 text-xs text-muted-foreground">{t('spreadComments.loading')}</span>
                  </div>
                ) : topLevelComments.length > 0 || comments.length > 0 ? (
                  topLevelComments.map((comment, index) => (
                    <div key={comment.id}>
                      <CommentItem
                        comment={comment}
                        isOwn={user?.id === comment.user_id}
                        onDelete={() => deleteComment(comment.id)}
                        onFlag={() => flagComment(comment.id)}
                        onReply={() => handleReply(comment)}
                        onOpenProfile={() => handleOpenProfile(comment.user_id)}
                        formatTimestamp={formatTimestamp}
                        labels={{ 
                          delete: t('spreadComments.delete'), 
                          report: t('spreadComments.report'),
                          reply: t('spreadComments.reply')
                        }}
                        index={index}
                        isLoggedIn={!!user}
                        language={language}
                      />
                      {/* Replies */}
                      {repliesMap.get(comment.id)?.map((reply, rIndex) => (
                        <div key={reply.id} className="ml-6 mt-1 border-l-2 border-gold/10 pl-3">
                          <CommentItem
                            comment={reply}
                            isOwn={user?.id === reply.user_id}
                            onDelete={() => deleteComment(reply.id)}
                            onFlag={() => flagComment(reply.id)}
                            onReply={() => handleReply(reply)}
                            onOpenProfile={() => handleOpenProfile(reply.user_id)}
                            formatTimestamp={formatTimestamp}
                            labels={{ 
                              delete: t('spreadComments.delete'), 
                              report: t('spreadComments.report'),
                              reply: t('spreadComments.reply')
                            }}
                            index={rIndex}
                            isLoggedIn={!!user}
                            replyToAuthor={reply.reply_to_author}
                            language={language}
                          />
                        </div>
                      ))}
                    </div>
                  ))
                ) : (
                  <div className="text-center py-4">
                    <MessageCircle className="w-8 h-8 mx-auto mb-2 text-muted-foreground/30" />
                    <p className="text-sm text-muted-foreground">{t('spreadComments.noComments')}</p>
                    <p className="text-xs text-muted-foreground/60">{t('spreadComments.beFirst')}</p>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* User Profile Dialog */}
      <UserProfileDialog
        userId={profileUserId}
        open={showProfileDialog}
        onOpenChange={(open) => {
          setShowProfileDialog(open);
          if (!open) setProfileUserId(null);
        }}
        currentUser={user || null}
      />
    </div>
  );
}

interface CommentItemProps {
  comment: SpreadComment;
  isOwn: boolean;
  onDelete: () => void;
  onFlag: () => void;
  onReply: () => void;
  onOpenProfile: () => void;
  formatTimestamp: (date: string) => string;
  labels: { delete: string; report: string; reply: string };
  index: number;
  isLoggedIn: boolean;
  replyToAuthor?: string;
  language: string;
}

function CommentItem({ 
  comment, 
  isOwn, 
  onDelete, 
  onFlag,
  onReply,
  onOpenProfile,
  formatTimestamp,
  labels,
  index,
  isLoggedIn,
  replyToAuthor,
  language
}: CommentItemProps) {
  const [translatedText, setTranslatedText] = useState<string | null>(null);
  const [isTranslating, setIsTranslating] = useState(false);
  const [showTranslation, setShowTranslation] = useState(false);

  const handleTranslate = async () => {
    if (translatedText) {
      setShowTranslation(!showTranslation);
      return;
    }
    setIsTranslating(true);
    try {
      const response = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/translate-comment`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
          },
          body: JSON.stringify({ text: comment.content, targetLanguage: language }),
        }
      );
      if (!response.ok) throw new Error('Translation failed');
      const data = await response.json();
      setTranslatedText(data.translatedText);
      setShowTranslation(true);
    } catch (e) {
      console.error('Translation error:', e);
    } finally {
      setIsTranslating(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className={cn(
        "p-3 rounded-lg bg-card/30 border border-gold/5",
        comment.is_flagged && "opacity-50"
      )}
    >
      <div className="flex items-start gap-2">
        <Avatar className="w-7 h-7 cursor-pointer" onClick={onOpenProfile}>
          <AvatarImage src={comment.author_avatar || undefined} />
          <AvatarFallback className="bg-gold/20 text-gold text-xs">
            <User className="w-3 h-3" />
          </AvatarFallback>
        </Avatar>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <button
              onClick={onOpenProfile}
              className="text-xs font-medium text-foreground truncate cursor-pointer hover:text-gold transition-colors"
            >
              {comment.author_name}
            </button>
            <span className="text-[0.625rem] text-muted-foreground shrink-0">
              {formatTimestamp(comment.created_at)}
            </span>
          </div>
          {replyToAuthor && (
            <div className="flex items-center gap-1 text-[0.6rem] text-gold/70 mt-0.5">
              <Reply className="w-2.5 h-2.5" />
              <span>@{replyToAuthor}</span>
            </div>
          )}
          <p className="text-xs text-muted-foreground mt-1 whitespace-pre-wrap break-words">
            {comment.content}
          </p>
          {showTranslation && translatedText && (
            <p className="text-xs text-foreground/80 mt-1 whitespace-pre-wrap break-words italic border-l-2 border-gold/20 pl-2">
              {translatedText}
            </p>
          )}
          <div className="flex items-center gap-3 mt-2">
            {isLoggedIn && (
              <button
                onClick={onReply}
                className="flex items-center gap-1 text-[0.625rem] text-muted-foreground hover:text-gold transition-colors"
              >
                <Reply className="w-3 h-3" />
                {labels.reply}
              </button>
            )}
            <button
              onClick={handleTranslate}
              disabled={isTranslating}
              className="flex items-center gap-1 text-[0.625rem] text-muted-foreground hover:text-gold transition-colors"
            >
              {isTranslating ? (
                <Loader2 className="w-3 h-3 animate-spin" />
              ) : (
                <Globe className="w-3 h-3" />
              )}
              {showTranslation ? labels.reply && '✓' : ''}
            </button>
            {isOwn ? (
              <button
                onClick={onDelete}
                className="flex items-center gap-1 text-[0.625rem] text-red-400 hover:text-red-300 transition-colors"
              >
                <Trash2 className="w-3 h-3" />
                {labels.delete}
              </button>
            ) : (
              <button
                onClick={onFlag}
                className="flex items-center gap-1 text-[0.625rem] text-muted-foreground hover:text-yellow-400 transition-colors"
                disabled={comment.is_flagged}
              >
                <Flag className="w-3 h-3" />
                {labels.report}
              </button>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
