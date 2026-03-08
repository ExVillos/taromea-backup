import { useState, useMemo, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, FileText, BookOpen, Eye, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Skeleton } from '@/components/ui/skeleton';
import { useLanguage } from '@/contexts/LanguageContext';
import { useCategories, CMSContent, CMSCategory } from '@/hooks/useContent';
import { ContentCard } from './ContentCard';
import { FollowAuthorButton } from './FollowAuthorButton';
import { useContentBookmarks } from '@/hooks/useContentBookmarks';
import { supabase } from '@/integrations/supabase/client';

interface AuthorProfileViewProps {
  authorId: string;
  authorName: string;
  onBack: () => void;
  onContentClick: (content: CMSContent) => void;
}

export function AuthorProfileView({ 
  authorId, 
  authorName, 
  onBack, 
  onContentClick 
}: AuthorProfileViewProps) {
  const { t, language } = useLanguage();
  const { categories } = useCategories();
  const { isBookmarked, toggleBookmark } = useContentBookmarks();
  
  const [authorContents, setAuthorContents] = useState<CMSContent[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchAuthorContent = async () => {
      setIsLoading(true);
      try {
        const { data, error } = await supabase
          .from('cms_content')
          .select('*')
          .eq('created_by', authorId)
          .eq('status', 'published')
          .order('published_at', { ascending: false });

        if (error) throw error;

        const parsedData = (data || []).map(item => ({
          ...item,
          title: typeof item.title === 'string' ? JSON.parse(item.title) : (item.title || {}),
          excerpt: typeof item.excerpt === 'string' ? JSON.parse(item.excerpt) : (item.excerpt || {}),
          content: typeof item.content === 'string' ? JSON.parse(item.content) : (item.content || {}),
          seo_title: typeof item.seo_title === 'string' ? JSON.parse(item.seo_title) : (item.seo_title || {}),
          seo_description: typeof item.seo_description === 'string' ? JSON.parse(item.seo_description) : (item.seo_description || {}),
          author: { id: authorId, display_name: authorName }
        })) as unknown as CMSContent[];

        setAuthorContents(parsedData);
      } catch (error) {
        console.error('Error fetching author content:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchAuthorContent();
  }, [authorId, authorName]);

  const getLocalizedText = (field: Record<string, string> | null | undefined) => {
    if (!field) return '';
    return field[language] || field['pl'] || field['en'] || Object.values(field)[0] || '';
  };

  const getCategoryById = (id: string | null): CMSCategory | null => {
    if (!id) return null;
    return categories.find(c => c.id === id) || null;
  };

  const articles = useMemo(() => 
    authorContents.filter(c => c.content_type === 'article'),
    [authorContents]
  );

  const guides = useMemo(() => 
    authorContents.filter(c => c.content_type === 'guide'),
    [authorContents]
  );

  const totalViews = useMemo(() => 
    authorContents.reduce((sum, c) => sum + (c.view_count || 0), 0),
    [authorContents]
  );

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen pb-24"
    >
      {/* Header */}
      <div className="sticky top-0 z-10 bg-background/80 backdrop-blur-lg border-b border-gold/10 px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              onClick={onBack}
              className="text-muted-foreground"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>
            <div>
              <p className="text-xs text-muted-foreground">
                {t('authorProfile.title')}
              </p>
              <h1 className="text-xl font-bold text-foreground">
                {authorName}
              </h1>
            </div>
          </div>
          <FollowAuthorButton authorId={authorId} />
        </div>
      </div>

      <ScrollArea className="h-[calc(100vh-120px)]">
        <div className="px-4 py-6 space-y-6">
          {/* Author Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-3 gap-3"
          >
            <div className="bg-card/50 backdrop-blur-sm border border-gold/10 rounded-xl p-4 text-center">
              <div className="flex items-center justify-center gap-1 text-gold mb-1">
                <FileText className="w-4 h-4" />
              </div>
              <p className="text-2xl font-bold text-foreground">{articles.length}</p>
              <p className="text-xs text-muted-foreground">{t('authorProfile.articles')}</p>
            </div>
            <div className="bg-card/50 backdrop-blur-sm border border-gold/10 rounded-xl p-4 text-center">
              <div className="flex items-center justify-center gap-1 text-gold mb-1">
                <BookOpen className="w-4 h-4" />
              </div>
              <p className="text-2xl font-bold text-foreground">{guides.length}</p>
              <p className="text-xs text-muted-foreground">{t('authorProfile.guides')}</p>
            </div>
            <div className="bg-card/50 backdrop-blur-sm border border-gold/10 rounded-xl p-4 text-center">
              <div className="flex items-center justify-center gap-1 text-gold mb-1">
                <Eye className="w-4 h-4" />
              </div>
              <p className="text-2xl font-bold text-foreground">{totalViews}</p>
              <p className="text-xs text-muted-foreground">{t('authorProfile.totalViews')}</p>
            </div>
          </motion.div>

          {/* Content List */}
          {isLoading ? (
            <div className="grid gap-4 sm:grid-cols-2">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="bg-card/50 border border-gold/10 rounded-xl p-4 space-y-3">
                  <Skeleton className="h-32 w-full rounded-lg" />
                  <Skeleton className="h-5 w-3/4" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-1/2" />
                </div>
              ))}
            </div>
          ) : authorContents.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-12"
            >
              <User className="w-12 h-12 mx-auto mb-4 text-muted-foreground/50" />
              <p className="text-muted-foreground">
                {t('authorProfile.noContent')}
              </p>
            </motion.div>
          ) : (
            <>
              {/* Articles Section */}
              {articles.length > 0 && (
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <FileText className="w-5 h-5 text-gold" />
                    <h2 className="text-lg font-semibold text-foreground">
                      {t('authorProfile.articles')} ({articles.length})
                    </h2>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    {articles.map(content => (
                      <ContentCard
                        key={content.id}
                        content={content}
                        category={getCategoryById(content.category_id)}
                        isBookmarked={isBookmarked(content.id)}
                        onToggleBookmark={() => toggleBookmark(content.id)}
                        onClick={() => onContentClick(content)}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Guides Section */}
              {guides.length > 0 && (
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-gold" />
                    <h2 className="text-lg font-semibold text-foreground">
                      {t('authorProfile.guides')} ({guides.length})
                    </h2>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    {guides.map(content => (
                      <ContentCard
                        key={content.id}
                        content={content}
                        category={getCategoryById(content.category_id)}
                        isBookmarked={isBookmarked(content.id)}
                        onToggleBookmark={() => toggleBookmark(content.id)}
                        onClick={() => onContentClick(content)}
                      />
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </ScrollArea>
    </motion.div>
  );
}