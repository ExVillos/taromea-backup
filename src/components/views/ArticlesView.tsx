import { useState, useMemo, useEffect } from 'react';
import { motion } from 'framer-motion';
import { PageHeader } from '@/components/PageHeader';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Skeleton } from '@/components/ui/skeleton';
import { useContent, useCategories, CMSContent, CMSCategory } from '@/hooks/useContent';
import { useContentBookmarks } from '@/hooks/useContentBookmarks';
import { useLanguage } from '@/contexts/LanguageContext';
import { AuthorProfileView } from '@/components/education/AuthorProfileView';
import { sanitizeHtml } from '@/lib/htmlSanitizer';
import { 
  BookOpen, 
  Search, 
  Calendar, 
  Eye, 
  ChevronRight, 
  FolderOpen,
  Sparkles,
  User
} from 'lucide-react';
import { format } from 'date-fns';
import { pl, enUS, de, fr, es, it, pt, nl, sv, nb, ru, uk } from 'date-fns/locale';

const dateLocales: Record<string, typeof pl> = {
  pl, en: enUS, de, fr, es, it, pt, nl, sv, no: nb, ru, uk
};

interface ArticlesViewProps {
  onBack?: () => void;
}

export function ArticlesView({ onBack }: ArticlesViewProps) {
  const { language } = useLanguage();
  const { contents, isLoading } = useContent({ status: 'published' });
  const { categories } = useCategories();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<CMSContent | null>(null);
  const [selectedAuthor, setSelectedAuthor] = useState<{ id: string; name: string } | null>(null);

  // Get translated text from multilingual field
  const getLocalizedText = (field: Record<string, string> | null | undefined, fallbackLang = 'pl'): string => {
    if (!field) return '';
    return field[language] || field[fallbackLang] || field['en'] || Object.values(field)[0] || '';
  };

  // Filter and sort articles
  const filteredArticles = useMemo(() => {
    let filtered = contents.filter(c => c.status === 'published');
    
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(c => {
        const title = getLocalizedText(c.title).toLowerCase();
        const excerpt = getLocalizedText(c.excerpt).toLowerCase();
        return title.includes(query) || excerpt.includes(query);
      });
    }
    
    if (selectedCategory) {
      filtered = filtered.filter(c => c.category_id === selectedCategory);
    }
    
    // Sort by published date, newest first
    return filtered.sort((a, b) => {
      const dateA = a.published_at ? new Date(a.published_at).getTime() : 0;
      const dateB = b.published_at ? new Date(b.published_at).getTime() : 0;
      return dateB - dateA;
    });
  }, [contents, searchQuery, selectedCategory, language]);

  // Get category by ID
  const getCategoryById = (id: string | null): CMSCategory | undefined => {
    if (!id) return undefined;
    return categories.find(c => c.id === id);
  };

  // Format date with locale
  const formatDate = (dateString: string | null) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return format(date, 'dd MMM yyyy', { locale: dateLocales[language] || dateLocales['pl'] });
  };

  // Active categories (those with published content)
  const activeCategories = useMemo(() => {
    const categoryIds = new Set(contents.filter(c => c.status === 'published').map(c => c.category_id).filter(Boolean));
    return categories.filter(c => categoryIds.has(c.id) && c.is_active);
  }, [contents, categories]);

  const handleAuthorClick = (authorId: string, authorName: string) => {
    setSelectedAuthor({ id: authorId, name: authorName });
  };

  // Author Profile View
  if (selectedAuthor) {
    return (
      <AuthorProfileView
        authorId={selectedAuthor.id}
        authorName={selectedAuthor.name}
        onBack={() => setSelectedAuthor(null)}
        onContentClick={(content) => {
          setSelectedAuthor(null);
          setSelectedArticle(content);
        }}
      />
    );
  }

  // Article detail view
  if (selectedArticle) {
    const category = getCategoryById(selectedArticle.category_id);
    
    return (
      <div className="flex-1">
        <PageHeader
          title={getLocalizedText(selectedArticle.title)}
          onBack={() => setSelectedArticle(null)}
        />
        
        <div className="px-4 py-6 space-y-6">
          {/* Article meta */}
          <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
            {selectedArticle.author?.display_name && selectedArticle.created_by && (
              <button 
                onClick={() => handleAuthorClick(selectedArticle.created_by, selectedArticle.author!.display_name!)}
                className="flex items-center gap-1 hover:text-primary transition-colors"
              >
                <User className="w-3.5 h-3.5" />
                {selectedArticle.author.display_name}
              </button>
            )}
            {category && (
              <Badge variant="secondary" className="gap-1">
                <FolderOpen className="w-3 h-3" />
                {getLocalizedText(category.name)}
              </Badge>
            )}
            {selectedArticle.published_at && (
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" />
                {formatDate(selectedArticle.published_at)}
              </span>
            )}
            {(selectedArticle.view_count ?? 0) > 0 && (
              <span className="flex items-center gap-1">
                <Eye className="w-3.5 h-3.5" />
                {selectedArticle.view_count}
              </span>
            )}
          </div>

          {/* Featured image */}
          {selectedArticle.featured_image && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-xl overflow-hidden"
            >
              <img 
                src={selectedArticle.featured_image} 
                alt={getLocalizedText(selectedArticle.title)}
                className="w-full h-48 object-cover"
              />
            </motion.div>
          )}

          {/* Excerpt */}
          {getLocalizedText(selectedArticle.excerpt) && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="text-lg text-muted-foreground italic border-l-2 border-primary/50 pl-4"
            >
              {getLocalizedText(selectedArticle.excerpt)}
            </motion.p>
          )}

          {/* Content */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="prose prose-invert prose-gold max-w-none"
            dangerouslySetInnerHTML={{ __html: sanitizeHtml(getLocalizedText(selectedArticle.content)) }}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1">
      <PageHeader
        title="Artykuły i Poradniki"
        subtitle="Wiedza o tarocie"
        onBack={onBack}
      />

      <div className="px-4 py-6 space-y-6">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Szukaj artykułów..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-card/50 border-border/50"
          />
        </div>

        {/* Categories filter */}
        {activeCategories.length > 0 && (
          <ScrollArea className="w-full">
            <div className="flex gap-2 pb-2">
              <Button
                variant={selectedCategory === null ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(null)}
                className="shrink-0"
              >
                Wszystkie
              </Button>
              {activeCategories.map(category => (
                <Button
                  key={category.id}
                  variant={selectedCategory === category.id ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(category.id)}
                  className="shrink-0 gap-1"
                >
                  {category.icon && <span>{category.icon}</span>}
                  {getLocalizedText(category.name)}
                </Button>
              ))}
            </div>
          </ScrollArea>
        )}

        {/* Articles list */}
        <div className="space-y-4">
          {isLoading ? (
            // Loading skeletons
            Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="p-4 rounded-xl bg-card/50 border border-border/30 space-y-3">
                <Skeleton className="h-5 w-3/4" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-2/3" />
                <div className="flex gap-2">
                  <Skeleton className="h-5 w-20" />
                  <Skeleton className="h-5 w-24" />
                </div>
              </div>
            ))
          ) : filteredArticles.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-12"
            >
              <BookOpen className="w-12 h-12 mx-auto mb-4 text-muted-foreground/50" />
              <h3 className="text-lg font-medium text-foreground/70">
                {searchQuery ? 'Brak wyników wyszukiwania' : 'Brak artykułów'}
              </h3>
              <p className="text-sm text-muted-foreground mt-1">
                {searchQuery ? 'Spróbuj innych słów kluczowych' : 'Nowe treści pojawią się wkrótce'}
              </p>
            </motion.div>
          ) : (
            filteredArticles.map((article, index) => {
              const category = getCategoryById(article.category_id);
              
              return (
                <motion.article
                  key={article.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() => setSelectedArticle(article)}
                  className="group p-4 rounded-xl bg-card/50 border border-border/30 hover:border-primary/50 hover:bg-card/80 transition-all cursor-pointer"
                >
                  <div className="flex gap-4">
                    {/* Thumbnail */}
                    {article.featured_image ? (
                      <div className="shrink-0 w-20 h-20 rounded-lg overflow-hidden bg-muted">
                        <img 
                          src={article.featured_image} 
                          alt=""
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                        />
                      </div>
                    ) : (
                      <div className="shrink-0 w-20 h-20 rounded-lg bg-gradient-to-br from-primary/20 to-cosmic/20 flex items-center justify-center">
                        <Sparkles className="w-8 h-8 text-primary/50" />
                      </div>
                    )}
                    
                    {/* Content */}
                    <div className="flex-1 min-w-0 space-y-2">
                      <h3 className="font-medium text-foreground line-clamp-2 group-hover:text-primary transition-colors">
                        {getLocalizedText(article.title)}
                      </h3>
                      
                      {getLocalizedText(article.excerpt) && (
                        <p className="text-sm text-muted-foreground line-clamp-2">
                          {getLocalizedText(article.excerpt)}
                        </p>
                      )}
                      
                      <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                        {article.author?.display_name && article.created_by && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleAuthorClick(article.created_by, article.author!.display_name!);
                            }}
                            className="flex items-center gap-1 hover:text-primary transition-colors"
                          >
                            <User className="w-3 h-3" />
                            {article.author.display_name}
                          </button>
                        )}
                        {category && (
                          <Badge variant="outline" className="gap-1 text-xs">
                            {category.icon && <span>{category.icon}</span>}
                            {getLocalizedText(category.name)}
                          </Badge>
                        )}
                        {article.published_at && (
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {formatDate(article.published_at)}
                          </span>
                        )}
                      </div>
                    </div>
                    
                    {/* Arrow */}
                    <div className="shrink-0 self-center">
                      <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                    </div>
                  </div>
                </motion.article>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
