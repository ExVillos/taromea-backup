import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Check, X, Eye, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { useLanguage } from '@/contexts/LanguageContext';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { CMSContent, useCategories } from '@/hooks/useContent';
import { createModerationNotification } from '@/hooks/useNotifications';
import { sanitizeHtml } from '@/lib/htmlSanitizer';

interface PendingContentListProps {
  onContentModerated: () => void;
}

export function PendingContentList({ onContentModerated }: PendingContentListProps) {
  const { t, language } = useLanguage();
  const { toast } = useToast();
  const { categories } = useCategories();

  const [pendingContent, setPendingContent] = useState<CMSContent[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedContent, setSelectedContent] = useState<CMSContent | null>(null);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [rejectReason, setRejectReason] = useState('');
  const [showRejectDialog, setShowRejectDialog] = useState(false);
  const [contentToReject, setContentToReject] = useState<CMSContent | null>(null);

  const fetchPendingContent = useCallback(async () => {
    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from('cms_content')
        .select('*')
        .eq('status', 'pending')
        .order('created_at', { ascending: true });

      if (error) throw error;

      const parsedData = (data || []).map(item => ({
        ...item,
        title: typeof item.title === 'string' ? JSON.parse(item.title) : (item.title || {}),
        excerpt: typeof item.excerpt === 'string' ? JSON.parse(item.excerpt) : (item.excerpt || {}),
        content: typeof item.content === 'string' ? JSON.parse(item.content) : (item.content || {}),
      })) as CMSContent[];

      setPendingContent(parsedData);
    } catch (error) {
      console.error('Error fetching pending content:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPendingContent();
  }, [fetchPendingContent]);

  const getLocalizedText = (field: Record<string, string> | null | undefined) => {
    if (!field) return '';
    return field[language] || field['pl'] || field['en'] || Object.values(field)[0] || '';
  };

  const getCategoryName = (categoryId: string | null) => {
    if (!categoryId) return '';
    const category = categories.find(c => c.id === categoryId);
    return category ? getLocalizedText(category.name) : '';
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString(language === 'pl' ? 'pl-PL' : 'en-US', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const handleApprove = async (content: CMSContent) => {
    setIsProcessing(true);
    try {
      const { error } = await supabase
        .from('cms_content')
        .update({
          status: 'published',
          published_at: new Date().toISOString()
        })
        .eq('id', content.id);

      if (error) throw error;

      const contentTitle = getLocalizedText(content.title);
      await createModerationNotification(content.created_by, content.id, contentTitle, true, undefined, language);

      toast({
        title: t('common.saved'),
        description: t('pendingContent.approved')
      });

      fetchPendingContent();
      onContentModerated();
    } catch (error) {
      console.error('Error approving content:', error);
      toast({
        title: t('common.error'),
        description: t('pendingContent.approveError'),
        variant: 'destructive'
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const handleReject = async () => {
    if (!contentToReject) return;
    
    setIsProcessing(true);
    try {
      const { error } = await supabase
        .from('cms_content')
        .update({
          status: 'archived'
        })
        .eq('id', contentToReject.id);

      if (error) throw error;

      const contentTitle = getLocalizedText(contentToReject.title);
      await createModerationNotification(contentToReject.created_by, contentToReject.id, contentTitle, false, rejectReason, language);

      toast({
        title: t('pendingContent.rejected'),
        description: rejectReason || undefined
      });

      setShowRejectDialog(false);
      setContentToReject(null);
      setRejectReason('');
      fetchPendingContent();
      onContentModerated();
    } catch (error) {
      console.error('Error rejecting content:', error);
      toast({
        title: t('common.error'),
        description: t('pendingContent.rejectError'),
        variant: 'destructive'
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const openRejectDialog = (content: CMSContent) => {
    setContentToReject(content);
    setShowRejectDialog(true);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="w-8 h-8 animate-spin text-gold" />
      </div>
    );
  }

  if (pendingContent.length === 0) {
    return (
      <div className="text-center py-12 text-muted-foreground">
        <p>{t('pendingContent.noContent')}</p>
      </div>
    );
  }

  return (
    <>
      <div className="space-y-4">
        {pendingContent.map((content, index) => (
          <motion.div
            key={content.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-card/50 border border-gold/10 rounded-xl p-4 space-y-3"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs text-gold">
                    {content.content_type === 'article' 
                      ? t('contentSubmission.article') 
                      : t('contentSubmission.guide')}
                  </span>
                  {content.category_id && (
                    <span className="text-xs text-muted-foreground">
                      • {getCategoryName(content.category_id)}
                    </span>
                  )}
                </div>
                <h3 className="font-semibold text-foreground truncate">
                  {getLocalizedText(content.title)}
                </h3>
                <p className="text-sm text-muted-foreground line-clamp-2 mt-1">
                  {getLocalizedText(content.excerpt)}
                </p>
                <p className="text-xs text-muted-foreground mt-2">
                  {t('pendingContent.submittedAt')}: {formatDate(content.created_at)}
                </p>
              </div>
            </div>

            <div className="flex gap-2 pt-2 border-t border-border/50">
              <Button
                variant="outline"
                size="sm"
                className="flex-1"
                onClick={() => {
                  setSelectedContent(content);
                  setIsPreviewOpen(true);
                }}
              >
                <Eye className="w-4 h-4 mr-1" />
                {t('pendingContent.preview')}
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="flex-1 border-green-500/30 text-green-400 hover:bg-green-500/10"
                onClick={() => handleApprove(content)}
                disabled={isProcessing}
              >
                <Check className="w-4 h-4 mr-1" />
                {t('pendingContent.approve')}
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="flex-1 border-red-500/30 text-red-400 hover:bg-red-500/10"
                onClick={() => openRejectDialog(content)}
                disabled={isProcessing}
              >
                <X className="w-4 h-4 mr-1" />
                {t('pendingContent.reject')}
              </Button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Preview Dialog */}
      <Dialog open={isPreviewOpen} onOpenChange={setIsPreviewOpen}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{getLocalizedText(selectedContent?.title)}</DialogTitle>
          </DialogHeader>
          {selectedContent && (
            <div className="space-y-4 py-4">
              {selectedContent.featured_image && (
                <img
                  src={selectedContent.featured_image}
                  alt=""
                  className="w-full aspect-video object-cover rounded-lg"
                  loading="lazy"
                />
              )}
              {getLocalizedText(selectedContent.excerpt) && (
                <p className="text-muted-foreground italic">
                  {getLocalizedText(selectedContent.excerpt)}
                </p>
              )}
              <div 
                className="prose prose-invert max-w-none"
                dangerouslySetInnerHTML={{ __html: sanitizeHtml(getLocalizedText(selectedContent.content)) }}
              />
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Reject Dialog */}
      <Dialog open={showRejectDialog} onOpenChange={setShowRejectDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t('pendingContent.reject')}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">
                {t('pendingContent.rejectReason')}
              </label>
              <Textarea
                value={rejectReason}
                onChange={(e) => setRejectReason(e.target.value)}
                placeholder={t('pendingContent.rejectPlaceholder')}
                rows={3}
              />
            </div>
            <div className="flex gap-3">
              <Button
                variant="outline"
                className="flex-1"
                onClick={() => setShowRejectDialog(false)}
              >
                {t('common.cancel')}
              </Button>
              <Button
                className="flex-1 bg-red-500 hover:bg-red-600"
                onClick={handleReject}
                disabled={isProcessing}
              >
                {t('pendingContent.rejectConfirm')}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}