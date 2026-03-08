import { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, Search, Plus, FileText, BookOpen, Heart, Clock, Loader2, ArrowLeft, Eye, Calendar, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useLanguage } from '@/contexts/LanguageContext';
import { useContent, useCategories, CMSContent } from '@/hooks/useContent';
import { useContentBookmarks } from '@/hooks/useContentBookmarks';
import { useAuth } from '@/hooks/useAuth';
import { useAdmin } from '@/hooks/useAdmin';
import { ContentCard } from './ContentCard';
import { ContentSubmissionForm } from './ContentSubmissionForm';
import { PendingContentList } from './PendingContentList';
import { AuthorProfileView } from './AuthorProfileView';
import { supabase } from '@/integrations/supabase/client';
import { sanitizeHtml } from '@/lib/htmlSanitizer';

interface EducationViewProps {
  onBack: () => void;
  initialContentId?: string;
}

export function EducationView({ onBack, initialContentId }: EducationViewProps) {
  const { language, t } = useLanguage();
  const { user } = useAuth();
  const { isAdmin, isModerator } = useAdmin();
  const { categories } = useCategories();
  const { bookmarks, isBookmarked, toggleBookmark } = useContentBookmarks();

  const [activeTab, setActiveTab] = useState('articles');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedContent, setSelectedContent] = useState<CMSContent | null>(null);
  const [isSubmitFormOpen, setIsSubmitFormOpen] = useState(false);
  const [submitFormType, setSubmitFormType] = useState<'article' | 'guide'>('article');
  const [selectedAuthor, setSelectedAuthor] = useState<{ id: string; name: string } | null>(null);

  const { contents: allContents, isLoading, isLoadingMore, hasMore, loadMore, fetchContents } = useContent({ status: 'published' });
  
  const loadMoreRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !isLoading && !isLoadingMore) {
          loadMore();
        }
      },
      { threshold: 0.1 }
    );
    
    if (loadMoreRef.current) {
      observer.observe(loadMoreRef.current);
    }
    
    return () => observer.disconnect();
  }, [hasMore, isLoading, isLoadingMore, loadMore]);

  const [myPendingContent, setMyPendingContent] = useState<CMSContent[]>([]);

  const fetchMyPending = useCallback(async () => {
    if (!user) return;
    
    try {
      const { data, error } = await supabase
        .from('cms_content')
        .select('*')
        .eq('created_by', user.id)
        .eq('status', 'pending')
        .order('created_at', { ascending: false });

      if (error) throw error;

      const parsedData = (data || []).map(item => ({
        ...item,
        title: typeof item.title === 'string' ? JSON.parse(item.title) : (item.title || {}),
        excerpt: typeof item.excerpt === 'string' ? JSON.parse(item.excerpt) : (item.excerpt || {}),
        content: typeof item.content === 'string' ? JSON.parse(item.content) : (item.content || {}),
        seo_title: typeof item.seo_title === 'string' ? JSON.parse(item.seo_title) : (item.seo_title || {}),
        seo_description: typeof item.seo_description === 'string' ? JSON.parse(item.seo_description) : (item.seo_description || {}),
      })) as unknown as CMSContent[];

      setMyPendingContent(parsedData);
    } catch (error) {
      console.error('Error fetching pending content:', error);
    }
  }, [user]);

  useEffect(() => {
    fetchMyPending();
  }, [fetchMyPending]);

  useEffect(() => {
    if (initialContentId && allContents.length > 0 && !selectedContent) {
      const content = allContents.find(c => c.id === initialContentId);
      if (content) {
        setSelectedContent(content);
      }
    }
  }, [initialContentId, allContents, selectedContent]);

  const getLocalizedText = (field: Record<string, string> | null | undefined) => {
    if (!field) return '';
    return field[language] || field['pl'] || field['en'] || Object.values(field)[0] || '';
  };

  const getCategoryById = (id: string | null) => {
    if (!id) return null;
    return categories.find(c => c.id === id) || null;
  };

  const articles = useMemo(() => 
    allContents.filter(c => c.content_type === 'article'),
    [allContents]
  );

  const guides = useMemo(() => 
    allContents.filter(c => c.content_type === 'guide'),
    [allContents]
  );

  const favoriteContent = useMemo(() => {
    const bookmarkedIds = bookmarks.map(b => b.content_id);
    return allContents.filter(c => bookmarkedIds.includes(c.id));
  }, [allContents, bookmarks]);

  const filterContent = useCallback((content: CMSContent[]) => {
    return content.filter(item => {
      const matchesSearch = !searchQuery || 
        getLocalizedText(item.title).toLowerCase().includes(searchQuery.toLowerCase()) ||
        getLocalizedText(item.excerpt).toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesCategory = !selectedCategory || item.category_id === selectedCategory;
      
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory, language]);

  const filteredArticles = useMemo(() => filterContent(articles), [filterContent, articles]);
  const filteredGuides = useMemo(() => filterContent(guides), [filterContent, guides]);
  const filteredFavorites = useMemo(() => filterContent(favoriteContent), [filterContent, favoriteContent]);

  const activeCategories = useMemo(() => {
    const contentCategoryIds = new Set(allContents.map(c => c.category_id).filter(Boolean));
    return categories.filter(c => contentCategoryIds.has(c.id) && c.is_active);
  }, [allContents, categories]);

  const handleOpenSubmitForm = (type: 'article' | 'guide') => {
    setSubmitFormType(type);
    setIsSubmitFormOpen(true);
  };

  const handleContentClick = async (content: CMSContent) => {
    setSelectedContent(content);
    try {
      await supabase
        .from('cms_content')
        .update({ view_count: (content.view_count || 0) + 1 })
        .eq('id', content.id);
    } catch (error) {
      console.error('Error incrementing view count:', error);
    }
  };

  const handleFormSuccess = () => {
    fetchContents();
    fetchMyPending();
  };

  const formatDate = (dateString: string | null) => {
    if (!dateString) return '';
    return new Date(dateString).toLocaleDateString(language === 'pl' ? 'pl-PL' : 'en-US', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  const handleAuthorClick = (authorId: string, authorName: string) => {
    setSelectedAuthor({ id: authorId, name: authorName });
  };

  if (selectedAuthor) {
    return (
      <AuthorProfileView
        authorId={selectedAuthor.id}
        authorName={selectedAuthor.name}
        onBack={() => setSelectedAuthor(null)}
        onContentClick={(content) => {
          setSelectedAuthor(null);
          setSelectedContent(content);
        }}
      />
    );
  }

  if (selectedContent) {
    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex-1">
        <div className="sticky top-0 z-10 bg-background/80 backdrop-blur-lg border-b border-gold/10 px-4 py-3">
          <Button variant="ghost" size="sm" onClick={() => setSelectedContent(null)} className="text-muted-foreground">
            <ArrowLeft className="w-4 h-4 mr-2" />
            {t('common.back')}
          </Button>
        </div>

        <ScrollArea className="h-[calc(100vh-120px)]">
          <article className="max-w-3xl mx-auto px-4 py-6 space-y-6">
            {selectedContent.featured_image && (
              <img src={selectedContent.featured_image} alt={getLocalizedText(selectedContent.title)} className="w-full aspect-video object-cover rounded-xl" loading="lazy" />
            )}
            <div className="space-y-4">
              {selectedContent.category_id && (
                <Badge variant="outline" className="border-gold/30 text-gold">{getLocalizedText(getCategoryById(selectedContent.category_id)?.name)}</Badge>
              )}
              <h1 className="text-3xl font-bold text-foreground">{getLocalizedText(selectedContent.title)}</h1>
              <div className="flex items-center gap-4 text-sm text-muted-foreground flex-wrap">
                {selectedContent.author?.display_name && selectedContent.created_by && (
                  <button onClick={() => handleAuthorClick(selectedContent.created_by, selectedContent.author!.display_name!)} className="flex items-center gap-1 hover:text-gold transition-colors">
                    <User className="w-4 h-4" />{selectedContent.author.display_name}
                  </button>
                )}
                <span className="flex items-center gap-1"><Eye className="w-4 h-4" />{selectedContent.view_count || 0} {t('education.views')}</span>
                <span className="flex items-center gap-1"><Calendar className="w-4 h-4" />{formatDate(selectedContent.published_at || selectedContent.created_at)}</span>
              </div>
              {getLocalizedText(selectedContent.excerpt) && (
                <p className="text-lg text-muted-foreground italic border-l-4 border-gold/30 pl-4">{getLocalizedText(selectedContent.excerpt)}</p>
              )}
              <div className="flex items-center gap-3">
                <Button variant="outline" size="sm" onClick={() => toggleBookmark(selectedContent.id)} className={isBookmarked(selectedContent.id) ? 'text-red-500 border-red-500/30' : ''}>
                  <Heart className={`w-4 h-4 mr-2 ${isBookmarked(selectedContent.id) ? 'fill-current' : ''}`} />
                  {isBookmarked(selectedContent.id) ? t('education.removeFromFavorites') : t('education.addToFavorites')}
                </Button>
              </div>
            </div>
            <div className="prose prose-invert max-w-none prose-headings:text-foreground prose-p:text-foreground/80 prose-a:text-gold" dangerouslySetInnerHTML={{ __html: sanitizeHtml(getLocalizedText(selectedContent.content)) }} />
          </article>
        </ScrollArea>
      </motion.div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex-1">
      <div className="sticky top-0 z-10 bg-background/80 backdrop-blur-lg border-b border-gold/10 px-4 py-4 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" onClick={onBack} className="text-muted-foreground"><ChevronLeft className="w-5 h-5" /></Button>
            <h1 className="text-xl font-bold text-foreground">{t('education.title')}</h1>
          </div>
          {user && (
            <Button size="sm" className="bg-gold hover:bg-gold/90 text-black" onClick={() => handleOpenSubmitForm('article')}>
              <Plus className="w-4 h-4 mr-1" />{t('education.addNew')}
            </Button>
          )}
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder={t('education.search')} className="pl-10 bg-muted/50" />
        </div>
        {activeCategories.length > 0 && (
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            <Button variant={selectedCategory === null ? 'default' : 'outline'} size="sm" onClick={() => setSelectedCategory(null)} className={selectedCategory === null ? 'bg-gold text-black' : ''}>{t('education.allCategories')}</Button>
            {activeCategories.map(cat => (
              <Button key={cat.id} variant={selectedCategory === cat.id ? 'default' : 'outline'} size="sm" onClick={() => setSelectedCategory(cat.id)} className={selectedCategory === cat.id ? 'bg-gold text-black' : ''}>{getLocalizedText(cat.name)}</Button>
            ))}
          </div>
        )}
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="px-4 pt-4">
        <TabsList className="w-full grid grid-cols-4 bg-muted/30">
          <TabsTrigger value="articles" className="text-xs"><FileText className="w-3 h-3 mr-1" />{t('education.articles')}</TabsTrigger>
          <TabsTrigger value="guides" className="text-xs"><BookOpen className="w-3 h-3 mr-1" />{t('education.guides')}</TabsTrigger>
          <TabsTrigger value="favorites" className="text-xs"><Heart className="w-3 h-3 mr-1" />{t('education.favorites')}</TabsTrigger>
          {(isAdmin || isModerator) && <TabsTrigger value="pending" className="text-xs"><Clock className="w-3 h-3 mr-1" />{t('education.pending')}</TabsTrigger>}
          {!isAdmin && !isModerator && user && <TabsTrigger value="myPending" className="text-xs"><Clock className="w-3 h-3 mr-1" />{t('education.myPending')}</TabsTrigger>}
        </TabsList>

        {isLoading ? (
          <div className="flex items-center justify-center py-12"><Loader2 className="w-8 h-8 animate-spin text-gold" /></div>
        ) : (
          <>
            <TabsContent value="articles" className="mt-4 space-y-4">
              {filteredArticles.length === 0 ? <p className="text-center text-muted-foreground py-8">{t('education.noResults')}</p> : (
                <>
                  <div className="grid gap-4 sm:grid-cols-2">{filteredArticles.map(content => <ContentCard key={content.id} content={content} category={getCategoryById(content.category_id)} authorName={content.author?.display_name || undefined} isBookmarked={isBookmarked(content.id)} onToggleBookmark={() => toggleBookmark(content.id)} onClick={() => handleContentClick(content)} onAuthorClick={handleAuthorClick} />)}</div>
                  <div ref={loadMoreRef} className="h-10 flex items-center justify-center">{isLoadingMore && <Loader2 className="w-6 h-6 animate-spin text-gold" />}</div>
                </>
              )}
            </TabsContent>
            <TabsContent value="guides" className="mt-4 space-y-4">
              {filteredGuides.length === 0 ? <p className="text-center text-muted-foreground py-8">{t('education.noResults')}</p> : (
                <>
                  <div className="grid gap-4 sm:grid-cols-2">{filteredGuides.map(content => <ContentCard key={content.id} content={content} category={getCategoryById(content.category_id)} authorName={content.author?.display_name || undefined} isBookmarked={isBookmarked(content.id)} onToggleBookmark={() => toggleBookmark(content.id)} onClick={() => handleContentClick(content)} onAuthorClick={handleAuthorClick} />)}</div>
                  {hasMore && <div className="h-10 flex items-center justify-center">{isLoadingMore && <Loader2 className="w-6 h-6 animate-spin text-gold" />}</div>}
                </>
              )}
            </TabsContent>
            <TabsContent value="favorites" className="mt-4 space-y-4">
              {filteredFavorites.length === 0 ? <p className="text-center text-muted-foreground py-8">{t('education.noFavorites')}</p> : (
                <div className="grid gap-4 sm:grid-cols-2">{filteredFavorites.map(content => <ContentCard key={content.id} content={content} category={getCategoryById(content.category_id)} authorName={content.author?.display_name || undefined} isBookmarked={true} onToggleBookmark={() => toggleBookmark(content.id)} onClick={() => handleContentClick(content)} onAuthorClick={handleAuthorClick} />)}</div>
              )}
            </TabsContent>
            {(isAdmin || isModerator) && <TabsContent value="pending" className="mt-4"><PendingContentList onContentModerated={() => { fetchContents(); fetchMyPending(); }} /></TabsContent>}
            {!isAdmin && !isModerator && user && (
              <TabsContent value="myPending" className="mt-4 space-y-4">
                {myPendingContent.length === 0 ? <p className="text-center text-muted-foreground py-8">{t('education.noPending')}</p> : (
                  <div className="grid gap-4 sm:grid-cols-2">{myPendingContent.map(content => <ContentCard key={content.id} content={content} category={getCategoryById(content.category_id)} onClick={() => handleContentClick(content)} showStatus />)}</div>
                )}
              </TabsContent>
            )}
          </>
        )}
      </Tabs>

      <ContentSubmissionForm isOpen={isSubmitFormOpen} onClose={() => setIsSubmitFormOpen(false)} onSuccess={handleFormSuccess} defaultType={submitFormType} />
    </motion.div>
  );
}
