import { useState } from 'react';
import { Send, X, FileText, BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useLanguage } from '@/contexts/LanguageContext';
import { useCategories } from '@/hooks/useContent';
import { useAuth } from '@/hooks/useAuth';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { sanitizeHtml } from '@/lib/htmlSanitizer';

interface ContentSubmissionFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  defaultType?: 'article' | 'guide';
}

export function ContentSubmissionForm({ isOpen, onClose, onSuccess, defaultType = 'article' }: ContentSubmissionFormProps) {
  const { t, language } = useLanguage();
  const { user } = useAuth();
  const { toast } = useToast();
  const { categories } = useCategories();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [contentType, setContentType] = useState<'article' | 'guide'>(defaultType);
  const [titlePl, setTitlePl] = useState('');
  const [titleEn, setTitleEn] = useState('');
  const [excerptPl, setExcerptPl] = useState('');
  const [excerptEn, setExcerptEn] = useState('');
  const [contentPl, setContentPl] = useState('');
  const [contentEn, setContentEn] = useState('');
  const [categoryId, setCategoryId] = useState('');

  const getLocalizedText = (field: Record<string, string> | null | undefined) => {
    if (!field) return '';
    return field[language] || field['pl'] || field['en'] || Object.values(field)[0] || '';
  };

  const generateSlug = (title: string) => {
    return title
      .toLowerCase()
      .replace(/[ąàáâãäå]/g, 'a')
      .replace(/[ćčç]/g, 'c')
      .replace(/[ęèéêë]/g, 'e')
      .replace(/[ìíîï]/g, 'i')
      .replace(/[łĺľ]/g, 'l')
      .replace(/[ńñň]/g, 'n')
      .replace(/[óòôõö]/g, 'o')
      .replace(/[śšş]/g, 's')
      .replace(/[ùúûü]/g, 'u')
      .replace(/[ýÿ]/g, 'y')
      .replace(/[źżž]/g, 'z')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .substring(0, 100);
  };

  const handleSubmit = async () => {
    if (!user) {
      toast({
        title: t('common.error'),
        description: t('contentSubmission.loginRequired'),
        variant: 'destructive'
      });
      return;
    }

    const hasTitle = titlePl.trim() || titleEn.trim();
    const hasContent = contentPl.trim() || contentEn.trim();

    if (!hasTitle || !hasContent) {
      toast({
        title: t('common.error'),
        description: t('contentSubmission.requiredFields'),
        variant: 'destructive'
      });
      return;
    }

    setIsSubmitting(true);
    try {
      const slug = generateSlug(titlePl || titleEn) + '-' + Date.now();

      const { error } = await supabase
        .from('cms_content')
        .insert([{
          slug,
          content_type: contentType,
          title: { pl: titlePl, en: titleEn },
          excerpt: { pl: excerptPl, en: excerptEn },
          content: { 
            pl: sanitizeHtml(contentPl), 
            en: sanitizeHtml(contentEn) 
          },
          featured_image: null,
          category_id: categoryId || null,
          status: 'pending',
          created_by: user.id,
          author_id: user.id
        }]);

      if (error) throw error;

      toast({
        title: t('common.saved'),
        description: t('contentSubmission.success')
      });

      // Reset form
      setTitlePl('');
      setTitleEn('');
      setExcerptPl('');
      setExcerptEn('');
      setContentPl('');
      setContentEn('');
      setCategoryId('');

      onSuccess();
      onClose();
    } catch (error) {
      console.error('Error submitting content:', error);
      toast({
        title: t('common.error'),
        description: t('contentSubmission.error'),
        variant: 'destructive'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            {contentType === 'article' ? <FileText className="w-5 h-5" /> : <BookOpen className="w-5 h-5" />}
            {contentType === 'article' ? t('contentSubmission.addArticle') : t('contentSubmission.addGuide')}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Content Type */}
          <div className="space-y-2">
            <Label>{t('contentSubmission.contentType')}</Label>
            <Select value={contentType} onValueChange={(v) => setContentType(v as 'article' | 'guide')}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="article">
                  <span className="flex items-center gap-2">
                    <FileText className="w-4 h-4" />
                    {t('contentSubmission.article')}
                  </span>
                </SelectItem>
                <SelectItem value="guide">
                  <span className="flex items-center gap-2">
                    <BookOpen className="w-4 h-4" />
                    {t('contentSubmission.guide')}
                  </span>
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Category */}
          <div className="space-y-2">
            <Label>{t('contentSubmission.category')}</Label>
            <Select value={categoryId} onValueChange={setCategoryId}>
              <SelectTrigger>
                <SelectValue placeholder={t('contentSubmission.selectCategory')} />
              </SelectTrigger>
              <SelectContent>
                {categories.map(cat => (
                  <SelectItem key={cat.id} value={cat.id}>
                    {getLocalizedText(cat.name)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Title & Content in Tabs */}
          <Tabs defaultValue="pl" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="pl">{t('contentSubmission.polish')}</TabsTrigger>
              <TabsTrigger value="en">{t('contentSubmission.english')}</TabsTrigger>
            </TabsList>

            <TabsContent value="pl" className="space-y-4 mt-4">
              <div className="space-y-2">
                <Label>{t('contentSubmission.titleLabel')} (PL)</Label>
                <Input
                  value={titlePl}
                  onChange={(e) => setTitlePl(e.target.value)}
                  placeholder={t('contentSubmission.titlePlaceholderPl')}
                />
              </div>
              <div className="space-y-2">
                <Label>{t('contentSubmission.excerpt')} (PL)</Label>
                <Textarea
                  value={excerptPl}
                  onChange={(e) => setExcerptPl(e.target.value)}
                  placeholder={t('contentSubmission.excerptPlaceholderPl')}
                  rows={2}
                />
              </div>
              <div className="space-y-2">
                <Label>{t('contentSubmission.content')} (PL)</Label>
                <Textarea
                  value={contentPl}
                  onChange={(e) => setContentPl(e.target.value)}
                  placeholder={t('contentSubmission.contentPlaceholderPl')}
                  rows={8}
                />
              </div>
            </TabsContent>

            <TabsContent value="en" className="space-y-4 mt-4">
              <div className="space-y-2">
                <Label>{t('contentSubmission.titleLabel')} (EN)</Label>
                <Input
                  value={titleEn}
                  onChange={(e) => setTitleEn(e.target.value)}
                  placeholder={t('contentSubmission.titlePlaceholderEn')}
                />
              </div>
              <div className="space-y-2">
                <Label>{t('contentSubmission.excerpt')} (EN)</Label>
                <Textarea
                  value={excerptEn}
                  onChange={(e) => setExcerptEn(e.target.value)}
                  placeholder={t('contentSubmission.excerptPlaceholderEn')}
                  rows={2}
                />
              </div>
              <div className="space-y-2">
                <Label>{t('contentSubmission.content')} (EN)</Label>
                <Textarea
                  value={contentEn}
                  onChange={(e) => setContentEn(e.target.value)}
                  placeholder={t('contentSubmission.contentPlaceholderEn')}
                  rows={8}
                />
              </div>
            </TabsContent>
          </Tabs>

          {/* Info about pending */}
          <p className="text-sm text-muted-foreground bg-muted/50 rounded-lg p-3">
            ℹ️ {t('contentSubmission.pendingInfo')}
          </p>

          {/* Actions */}
          <div className="flex gap-3 pt-4">
            <Button variant="outline" className="flex-1" onClick={onClose}>
              <X className="w-4 h-4 mr-2" />
              {t('common.cancel')}
            </Button>
            <Button 
              className="flex-1 bg-gold hover:bg-gold/90 text-black"
              onClick={handleSubmit}
              disabled={isSubmitting}
            >
              <Send className="w-4 h-4 mr-2" />
              {t('contentSubmission.submit')}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}