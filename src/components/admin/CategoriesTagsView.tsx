import { useState } from 'react';
import { motion } from 'framer-motion';
import { PageHeader } from '@/components/PageHeader';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Switch } from '@/components/ui/switch';
import { 
  Plus, Edit, Trash2, FolderOpen, Tag, 
  GripVertical, Save, X
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useCategories, useTags, CMSCategory, CMSTag } from '@/hooks/useContent';
import { useLanguage } from '@/contexts/LanguageContext';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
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

interface CategoriesTagsViewProps {
  onBack: () => void;
}

const LANGUAGES = ['pl', 'en', 'de', 'fr', 'es', 'it', 'nl', 'ru', 'uk', 'pt', 'sv', 'no'];

export function CategoriesTagsView({ onBack }: CategoriesTagsViewProps) {
  const { language, t } = useLanguage();
  const [activeTab, setActiveTab] = useState('categories');
  
  // Categories state
  const { 
    categories, 
    isLoading: isLoadingCategories, 
    createCategory, 
    updateCategory, 
    deleteCategory 
  } = useCategories();
  const [editCategory, setEditCategory] = useState<CMSCategory | null>(null);
  const [newCategory, setNewCategory] = useState(false);
  const [deleteConfirmCategory, setDeleteConfirmCategory] = useState<CMSCategory | null>(null);
  const [categoryForm, setCategoryForm] = useState({
    slug: '',
    name: {} as Record<string, string>,
    description: {} as Record<string, string>,
    icon: '',
    is_active: true,
  });

  // Tags state
  const { 
    tags, 
    isLoading: isLoadingTags, 
    createTag, 
    updateTag, 
    deleteTag 
  } = useTags();
  const [editTag, setEditTag] = useState<CMSTag | null>(null);
  const [newTag, setNewTag] = useState(false);
  const [deleteConfirmTag, setDeleteConfirmTag] = useState<CMSTag | null>(null);
  const [tagForm, setTagForm] = useState({
    slug: '',
    name: {} as Record<string, string>,
    color: '#8B5CF6',
  });

  // Category handlers
  const openCategoryEdit = (category?: CMSCategory) => {
    if (category) {
      setEditCategory(category);
      setCategoryForm({
        slug: category.slug,
        name: category.name,
        description: category.description,
        icon: category.icon || '',
        is_active: category.is_active,
      });
    } else {
      setNewCategory(true);
      setCategoryForm({
        slug: '',
        name: {},
        description: {},
        icon: '',
        is_active: true,
      });
    }
  };

  const closeCategoryEdit = () => {
    setEditCategory(null);
    setNewCategory(false);
  };

  const saveCategoryForm = async () => {
    if (!categoryForm.slug || !categoryForm.name.pl) return;

    if (editCategory) {
      await updateCategory(editCategory.id, categoryForm);
    } else {
      await createCategory(categoryForm);
    }
    closeCategoryEdit();
  };

  const handleDeleteCategory = async () => {
    if (deleteConfirmCategory) {
      await deleteCategory(deleteConfirmCategory.id);
      setDeleteConfirmCategory(null);
    }
  };

  // Tag handlers
  const openTagEdit = (tag?: CMSTag) => {
    if (tag) {
      setEditTag(tag);
      setTagForm({
        slug: tag.slug,
        name: tag.name,
        color: tag.color,
      });
    } else {
      setNewTag(true);
      setTagForm({
        slug: '',
        name: {},
        color: '#8B5CF6',
      });
    }
  };

  const closeTagEdit = () => {
    setEditTag(null);
    setNewTag(false);
  };

  const saveTagForm = async () => {
    if (!tagForm.slug || !tagForm.name.pl) return;

    if (editTag) {
      await updateTag(editTag.id, tagForm);
    } else {
      await createTag(tagForm);
    }
    closeTagEdit();
  };

  const handleDeleteTag = async () => {
    if (deleteConfirmTag) {
      await deleteTag(deleteConfirmTag.id);
      setDeleteConfirmTag(null);
    }
  };

  return (
    <div className="min-h-screen pb-24">
      <PageHeader title={t('admin.categories.title')} onBack={onBack} />

      <div className="px-4">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="w-full mb-4">
            <TabsTrigger value="categories" className="flex-1 gap-2">
              <FolderOpen className="w-4 h-4" />
              {t('admin.categories.categoriesTab')}
            </TabsTrigger>
            <TabsTrigger value="tags" className="flex-1 gap-2">
              <Tag className="w-4 h-4" />
              {t('admin.categories.tagsTab')}
            </TabsTrigger>
          </TabsList>

          {/* Categories Tab */}
          <TabsContent value="categories" className="space-y-4">
            <div className="flex justify-end">
              <Button onClick={() => openCategoryEdit()} size="sm" className="gap-2">
                <Plus className="w-4 h-4" />
                {t('admin.categories.newCategory')}
              </Button>
            </div>

            <ScrollArea className="h-[calc(100vh-300px)]">
              {isLoadingCategories ? (
                <div className="space-y-3">
                  {[...Array(4)].map((_, i) => (
                    <Skeleton key={i} className="h-16 rounded-xl" />
                  ))}
                </div>
              ) : categories.length === 0 ? (
                <div className="text-center py-12">
                  <FolderOpen className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">{t('admin.categories.noCategories')}</p>
                </div>
              ) : (
                <div className="space-y-2">
                  {categories.map((category, index) => (
                    <motion.div
                      key={category.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className={cn(
                        'flex items-center gap-3 p-3 rounded-xl border transition-all',
                        'bg-card/50 border-gold/10 hover:border-gold/30',
                        !category.is_active && 'opacity-50'
                      )}
                    >
                      <GripVertical className="w-4 h-4 text-muted-foreground cursor-grab" />
                      
                      <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center">
                        {category.icon ? (
                          <span className="text-lg">{category.icon}</span>
                        ) : (
                          <FolderOpen className="w-5 h-5 text-gold" />
                        )}
                      </div>

                      <div className="flex-1 min-w-0">
                        <h4 className="font-display text-foreground">
                          {category.name[language] || category.name.pl}
                        </h4>
                        {category.description[language] && (
                          <p className="text-xs text-muted-foreground line-clamp-1">
                            {category.description[language]}
                          </p>
                        )}
                      </div>

                      <div className="flex items-center gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => openCategoryEdit(category)}
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setDeleteConfirmCategory(category)}
                        >
                          <Trash2 className="w-4 h-4 text-destructive" />
                        </Button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </ScrollArea>
          </TabsContent>

          {/* Tags Tab */}
          <TabsContent value="tags" className="space-y-4">
            <div className="flex justify-end">
              <Button onClick={() => openTagEdit()} size="sm" className="gap-2">
                <Plus className="w-4 h-4" />
                {t('admin.categories.newTag')}
              </Button>
            </div>

            <ScrollArea className="h-[calc(100vh-300px)]">
              {isLoadingTags ? (
                <div className="flex flex-wrap gap-2">
                  {[...Array(8)].map((_, i) => (
                    <Skeleton key={i} className="h-8 w-24 rounded-full" />
                  ))}
                </div>
              ) : tags.length === 0 ? (
                <div className="text-center py-12">
                  <Tag className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">{t('admin.categories.noTags')}</p>
                </div>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {tags.map((tag, index) => (
                    <motion.div
                      key={tag.id}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.03 }}
                    >
                      <Badge
                        className="px-3 py-1.5 text-sm cursor-pointer hover:opacity-80 transition-opacity group"
                        style={{ backgroundColor: tag.color, color: '#fff' }}
                        onClick={() => openTagEdit(tag)}
                      >
                        {tag.name[language] || tag.name.pl}
                        <button
                          className="ml-2 opacity-0 group-hover:opacity-100 transition-opacity"
                          onClick={(e) => {
                            e.stopPropagation();
                            setDeleteConfirmTag(tag);
                          }}
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </Badge>
                    </motion.div>
                  ))}
                </div>
              )}
            </ScrollArea>
          </TabsContent>
        </Tabs>
      </div>

      {/* Category Edit Dialog */}
      <Dialog open={!!editCategory || newCategory} onOpenChange={closeCategoryEdit}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {editCategory ? t('admin.categories.editCategory') : t('admin.categories.createCategory')}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>{t('admin.categories.slug')}</Label>
              <Input
                value={categoryForm.slug}
                onChange={(e) => setCategoryForm(prev => ({ ...prev, slug: e.target.value }))}
                placeholder={t('admin.categories.slugPlaceholder')}
              />
            </div>

            <div className="space-y-2">
              <Label>{t('admin.categories.icon')}</Label>
              <Input
                value={categoryForm.icon}
                onChange={(e) => setCategoryForm(prev => ({ ...prev, icon: e.target.value }))}
                placeholder={t('admin.categories.iconPlaceholder')}
              />
            </div>

            <div className="flex items-center justify-between">
              <Label>{t('admin.categories.active')}</Label>
              <Switch
                checked={categoryForm.is_active}
                onCheckedChange={(checked) => setCategoryForm(prev => ({ ...prev, is_active: checked }))}
              />
            </div>

            <div className="space-y-2">
              <Label>{t('admin.categories.multilingualName')}</Label>
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {LANGUAGES.map(lang => (
                  <div key={lang} className="flex items-center gap-2">
                    <span className="w-8 text-xs text-muted-foreground">{lang.toUpperCase()}</span>
                    <Input
                      value={categoryForm.name[lang] || ''}
                      onChange={(e) => setCategoryForm(prev => ({
                        ...prev,
                        name: { ...prev.name, [lang]: e.target.value }
                      }))}
                      placeholder={`${t('admin.categories.namePlaceholder')} (${lang})`}
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={closeCategoryEdit}>
                {t('admin.categories.cancel')}
              </Button>
              <Button onClick={saveCategoryForm}>
                <Save className="w-4 h-4 mr-2" />
                {t('admin.categories.save')}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Tag Edit Dialog */}
      <Dialog open={!!editTag || newTag} onOpenChange={closeTagEdit}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {editTag ? t('admin.categories.editTag') : t('admin.categories.createTag')}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>{t('admin.categories.slug')}</Label>
              <Input
                value={tagForm.slug}
                onChange={(e) => setTagForm(prev => ({ ...prev, slug: e.target.value }))}
                placeholder={t('admin.categories.tagSlugPlaceholder')}
              />
            </div>

            <div className="space-y-2">
              <Label>{t('admin.categories.color')}</Label>
              <div className="flex items-center gap-2">
                <Input
                  type="color"
                  value={tagForm.color}
                  onChange={(e) => setTagForm(prev => ({ ...prev, color: e.target.value }))}
                  className="w-12 h-10 p-1"
                />
                <Input
                  value={tagForm.color}
                  onChange={(e) => setTagForm(prev => ({ ...prev, color: e.target.value }))}
                  placeholder="#8B5CF6"
                />
                <Badge style={{ backgroundColor: tagForm.color, color: '#fff' }}>
                  {t('admin.categories.preview')}
                </Badge>
              </div>
            </div>

            <div className="space-y-2">
              <Label>{t('admin.categories.multilingualName')}</Label>
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {LANGUAGES.map(lang => (
                  <div key={lang} className="flex items-center gap-2">
                    <span className="w-8 text-xs text-muted-foreground">{lang.toUpperCase()}</span>
                    <Input
                      value={tagForm.name[lang] || ''}
                      onChange={(e) => setTagForm(prev => ({
                        ...prev,
                        name: { ...prev.name, [lang]: e.target.value }
                      }))}
                      placeholder={`${t('admin.categories.namePlaceholder')} (${lang})`}
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={closeTagEdit}>
                {t('admin.categories.cancel')}
              </Button>
              <Button onClick={saveTagForm}>
                <Save className="w-4 h-4 mr-2" />
                {t('admin.categories.save')}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Delete confirmations */}
      <AlertDialog open={!!deleteConfirmCategory} onOpenChange={() => setDeleteConfirmCategory(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{t('admin.categories.deleteCategoryTitle')}</AlertDialogTitle>
            <AlertDialogDescription>
              {t('admin.categories.deleteCategoryDesc').replace('{name}', deleteConfirmCategory?.name[language] || deleteConfirmCategory?.name.pl || '')}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{t('admin.categories.cancel')}</AlertDialogCancel>
            <AlertDialogAction onClick={handleDeleteCategory} className="bg-destructive">
              {t('admin.categories.delete')}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <AlertDialog open={!!deleteConfirmTag} onOpenChange={() => setDeleteConfirmTag(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{t('admin.categories.deleteTagTitle')}</AlertDialogTitle>
            <AlertDialogDescription>
              {t('admin.categories.deleteTagDesc').replace('{name}', deleteConfirmTag?.name[language] || deleteConfirmTag?.name.pl || '')}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{t('admin.categories.cancel')}</AlertDialogCancel>
            <AlertDialogAction onClick={handleDeleteTag} className="bg-destructive">
              {t('admin.categories.delete')}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}