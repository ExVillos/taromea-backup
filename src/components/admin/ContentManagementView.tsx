import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { PageHeader } from '@/components/PageHeader';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Plus, Search, FileText, BookOpen, User, Info,
  Eye, Edit, Trash2, Calendar, MoreHorizontal,
  Archive, Send, Clock, UserCircle
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useContent, useCategories, CMSContent } from '@/hooks/useContent';
import { useLanguage } from '@/contexts/LanguageContext';
import { format, Locale } from 'date-fns';
import { pl, enUS, de, nl, ru, uk, pt, it, es, fr, sv, nb } from 'date-fns/locale';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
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
import { Skeleton } from '@/components/ui/skeleton';

interface ContentManagementViewProps {
  onBack: () => void;
  onEdit: (content: CMSContent) => void;
  onNew: () => void;
}

const dateLocales: Record<string, Locale> = {
  pl, en: enUS, de, nl, ru, uk, pt, it, es, fr, sv, no: nb
};

export function ContentManagementView({ onBack, onEdit, onNew }: ContentManagementViewProps) {
  const { language, t } = useLanguage();
  const [search, setSearch] = useState('');
  const [contentType, setContentType] = useState('all');
  const [status, setStatus] = useState('all');
  const [deleteConfirm, setDeleteConfirm] = useState<CMSContent | null>(null);

  const contentTypes = useMemo(() => [
    { value: 'all', label: t('admin.content.allTypes'), icon: FileText },
    { value: 'article', label: t('admin.content.articles'), icon: FileText },
    { value: 'guide', label: t('admin.content.guides'), icon: BookOpen },
    { value: 'mentor_profile', label: t('admin.content.mentorProfiles'), icon: User },
    { value: 'info_page', label: t('admin.content.infoPages'), icon: Info },
  ], [t]);

  const statusOptions = useMemo(() => [
    { value: 'all', label: t('admin.content.allStatuses') },
    { value: 'draft', label: t('admin.content.drafts') },
    { value: 'pending', label: t('admin.content.pending') },
    { value: 'scheduled', label: t('admin.content.scheduled') },
    { value: 'published', label: t('admin.content.published') },
    { value: 'archived', label: t('admin.content.archived') },
  ], [t]);

  const getStatusBadge = (statusValue: string) => {
    switch (statusValue) {
      case 'draft':
        return <Badge variant="secondary" className="bg-muted/50">{t('admin.content.statusDraft')}</Badge>;
      case 'pending':
        return <Badge className="bg-orange-500/20 text-orange-400 border-orange-500/30">{t('admin.content.pending')}</Badge>;
      case 'scheduled':
        return <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30">{t('admin.content.statusScheduled')}</Badge>;
      case 'published':
        return <Badge className="bg-green-500/20 text-green-400 border-green-500/30">{t('admin.content.statusPublished')}</Badge>;
      case 'archived':
        return <Badge variant="outline" className="text-muted-foreground">{t('admin.content.statusArchived')}</Badge>;
      default:
        return <Badge variant="secondary">{statusValue}</Badge>;
    }
  };

  const getContentTypeIcon = (type: string) => {
    switch (type) {
      case 'article': return <FileText className="w-4 h-4" />;
      case 'guide': return <BookOpen className="w-4 h-4" />;
      case 'mentor_profile': return <User className="w-4 h-4" />;
      case 'info_page': return <Info className="w-4 h-4" />;
      default: return <FileText className="w-4 h-4" />;
    }
  };

  const { 
    contents, 
    isLoading, 
    deleteContent, 
    publishContent, 
    archiveContent,
    unpublishContent 
  } = useContent({
    contentType: contentType !== 'all' ? contentType : undefined,
    status: status !== 'all' ? status : undefined,
    search: search || undefined,
  });

  const { categories } = useCategories();

  const handleDelete = async () => {
    if (deleteConfirm) {
      await deleteContent(deleteConfirm.id);
      setDeleteConfirm(null);
    }
  };

  const getCategoryName = (categoryId: string | null) => {
    if (!categoryId) return null;
    const category = categories.find(c => c.id === categoryId);
    return category?.name[language] || category?.name.pl || null;
  };

  const locale = dateLocales[language] || enUS;

  return (
    <div className="min-h-screen pb-24">
      <PageHeader title={t('admin.content.title')} onBack={onBack} />
      
      <div className="px-4 mb-4 flex justify-end">
        <Button onClick={onNew} size="sm" className="gap-2">
          <Plus className="w-4 h-4" />
          {t('admin.content.newContent')}
        </Button>
      </div>

      <div className="px-4 space-y-4">
        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder={t('admin.content.searchPlaceholder')}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9"
            />
          </div>
          <Select value={contentType} onValueChange={setContentType}>
            <SelectTrigger className="w-full sm:w-[180px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {contentTypes.map(type => (
                <SelectItem key={type.value} value={type.value}>
                  <div className="flex items-center gap-2">
                    <type.icon className="w-4 h-4" />
                    {type.label}
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={status} onValueChange={setStatus}>
            <SelectTrigger className="w-full sm:w-[160px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {statusOptions.map(opt => (
                <SelectItem key={opt.value} value={opt.value}>
                  {opt.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Content list */}
        <ScrollArea className="h-[calc(100vh-280px)]">
          {isLoading ? (
            <div className="space-y-3">
              {[...Array(5)].map((_, i) => (
                <Skeleton key={i} className="h-24 rounded-xl" />
              ))}
            </div>
          ) : contents.length === 0 ? (
            <div className="text-center py-12">
              <FileText className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="font-display text-lg text-foreground mb-2">
                {t('admin.content.noContent')}
              </h3>
              <p className="text-sm text-muted-foreground mb-4">
                {t('admin.content.noContentDesc')}
              </p>
              <Button onClick={onNew} variant="outline" className="gap-2">
                <Plus className="w-4 h-4" />
                {t('admin.content.createFirst')}
              </Button>
            </div>
          ) : (
            <div className="space-y-3">
              {contents.map((content, index) => (
                <motion.div
                  key={content.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className={cn(
                    'p-4 rounded-xl border transition-all',
                    'bg-card/50 border-gold/10 hover:border-gold/30'
                  )}
                >
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center text-gold shrink-0">
                      {getContentTypeIcon(content.content_type)}
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="font-display text-foreground line-clamp-1">
                            {content.title[language] || content.title.pl || t('admin.content.noTitle')}
                          </h3>
                          {content.excerpt[language] && (
                            <p className="text-sm text-muted-foreground line-clamp-2 mt-1">
                              {content.excerpt[language]}
                            </p>
                          )}
                        </div>
                        
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                              <MoreHorizontal className="w-4 h-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => onEdit(content)}>
                              <Edit className="w-4 h-4 mr-2" />
                              {t('admin.content.edit')}
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Eye className="w-4 h-4 mr-2" />
                              {t('admin.content.preview')}
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            {(content.status === 'draft' || content.status === 'pending') && (
                              <DropdownMenuItem onClick={() => publishContent(content.id)}>
                                <Send className="w-4 h-4 mr-2" />
                                {t('admin.content.publish')}
                              </DropdownMenuItem>
                            )}
                            {content.status === 'published' && (
                              <DropdownMenuItem onClick={() => unpublishContent(content.id)}>
                                <Clock className="w-4 h-4 mr-2" />
                                {t('admin.content.unpublish')}
                              </DropdownMenuItem>
                            )}
                            {content.status !== 'archived' && (
                              <DropdownMenuItem onClick={() => archiveContent(content.id)}>
                                <Archive className="w-4 h-4 mr-2" />
                                {t('admin.content.archive')}
                              </DropdownMenuItem>
                            )}
                            <DropdownMenuSeparator />
                            <DropdownMenuItem 
                              onClick={() => setDeleteConfirm(content)}
                              className="text-destructive focus:text-destructive"
                            >
                              <Trash2 className="w-4 h-4 mr-2" />
                              {t('admin.content.delete')}
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                      
                      <div className="flex flex-wrap items-center gap-2 mt-3">
                        {getStatusBadge(content.status)}
                        {getCategoryName(content.category_id) && (
                          <Badge variant="outline" className="text-xs">
                            {getCategoryName(content.category_id)}
                          </Badge>
                        )}
                        {content.author && (
                          <span className="text-xs text-muted-foreground flex items-center gap-1">
                            <UserCircle className="w-3 h-3" />
                            {content.author.display_name || t('admin.content.user')}
                          </span>
                        )}
                        <span className="text-xs text-muted-foreground flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {format(new Date(content.created_at), 'dd MMM yyyy', { locale })}
                        </span>
                        {content.view_count > 0 && (
                          <span className="text-xs text-muted-foreground flex items-center gap-1">
                            <Eye className="w-3 h-3" />
                            {content.view_count}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </ScrollArea>
      </div>

      {/* Delete confirmation */}
      <AlertDialog open={!!deleteConfirm} onOpenChange={() => setDeleteConfirm(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{t('admin.content.deleteTitle')}</AlertDialogTitle>
            <AlertDialogDescription>
              {t('admin.content.deleteDesc').replace('{title}', deleteConfirm?.title[language] || deleteConfirm?.title.pl || '')}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{t('admin.content.cancel')}</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} className="bg-destructive hover:bg-destructive/90">
              {t('admin.content.delete')}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}