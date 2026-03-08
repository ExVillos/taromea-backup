import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { PageHeader } from '@/components/PageHeader';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Save, Wand2, Eye, History, Send, Clock, 
  Globe, Tag, FolderOpen, Image as ImageIcon,
  Sparkles, RefreshCw, ChevronDown, ChevronUp
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { RichTextEditor } from './RichTextEditor';
import { useContent, useCategories, useTags, CMSContent, CMSTag } from '@/hooks/useContent';
import { useContentVersions } from '@/hooks/useContentVersions';
import { useContentAI } from '@/hooks/useContentAI';
import { useLanguage, getLanguageDisplayCode } from '@/contexts/LanguageContext';
import { useToast } from '@/hooks/use-toast';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { format } from 'date-fns';
import { pl } from 'date-fns/locale';

interface ContentEditorViewProps {
  content?: CMSContent | null;
  onBack: () => void;
  onSave: () => void;
}

const LANGUAGES = [
  { code: 'pl', name: 'Polski', flag: '🇵🇱' },
  { code: 'en', name: 'English', flag: '🇬🇧' },
  { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
  { code: 'fr', name: 'Français', flag: '🇫🇷' },
  { code: 'es', name: 'Español', flag: '🇪🇸' },
  { code: 'it', name: 'Italiano', flag: '🇮🇹' },
  { code: 'pt', name: 'Português', flag: '🇵🇹' },
  { code: 'ru', name: 'Русский', flag: '🇷🇺' },
  { code: 'uk', name: 'Українська', flag: '🇺🇦' },
  { code: 'nl', name: 'Nederlands', flag: '🇳🇱' },
  { code: 'sv', name: 'Svenska', flag: '🇸🇪' },
  { code: 'no', name: 'Norsk', flag: '🇳🇴' },
];

const CONTENT_TYPES = [
  { value: 'article', label: 'Artykuł' },
  { value: 'guide', label: 'Poradnik' },
  { value: 'mentor_profile', label: 'Profil mentora' },
  { value: 'info_page', label: 'Strona informacyjna' },
];

export function ContentEditorView({ content, onBack, onSave }: ContentEditorViewProps) {
  const { toast } = useToast();
  const { language } = useLanguage();
  const { createContent, updateContent, publishContent, scheduleContent } = useContent();
  const { categories } = useCategories();
  const { tags: allTags } = useTags();
  const { isGenerating, generateExcerpt, generateDraft, suggestTags, translateContent, improveContent } = useContentAI();

  const isNew = !content;
  const [activeTab, setActiveTab] = useState('content');
  const [activeLang, setActiveLang] = useState('pl');
  const [showVersions, setShowVersions] = useState(false);
  const [showAIPanel, setShowAIPanel] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    slug: content?.slug || '',
    content_type: content?.content_type || 'article',
    title: content?.title || {},
    excerpt: content?.excerpt || {},
    content: content?.content || {},
    featured_image: content?.featured_image || '',
    seo_title: content?.seo_title || {},
    seo_description: content?.seo_description || {},
    category_id: content?.category_id || '',
    status: content?.status || 'draft',
    scheduled_for: content?.scheduled_for || '',
  });

  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  // Versions hook
  const { versions, fetchVersions, createVersion, restoreVersion } = useContentVersions(content?.id || null);

  useEffect(() => {
    if (content?.id) {
      fetchVersions();
    }
  }, [content?.id, fetchVersions]);

  // Generate slug from title
  useEffect(() => {
    if (isNew && formData.title.pl && !formData.slug) {
      const slug = formData.title.pl
        .toLowerCase()
        .replace(/[ąćęłńóśźż]/g, c => 
          ({ ą: 'a', ć: 'c', ę: 'e', ł: 'l', ń: 'n', ó: 'o', ś: 's', ź: 'z', ż: 'z' }[c] || c)
        )
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');
      setFormData(prev => ({ ...prev, slug }));
    }
  }, [formData.title.pl, isNew, formData.slug]);

  const updateField = (field: string, lang: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: { ...(prev[field as keyof typeof prev] as Record<string, string>), [lang]: value }
    }));
  };

  const handleSave = async (publish = false) => {
    if (!formData.slug || !formData.title.pl) {
      toast({
        title: 'Błąd',
        description: 'Slug i tytuł (PL) są wymagane',
        variant: 'destructive'
      });
      return;
    }

    setIsSaving(true);
    try {
      const dataToSave = {
        ...formData,
        status: publish ? 'published' : formData.status,
        published_at: publish ? new Date().toISOString() : undefined,
      };

      if (isNew) {
        await createContent(dataToSave);
      } else if (content) {
        await updateContent(content.id, dataToSave);
        // Create version snapshot
        await createVersion(formData.title, formData.excerpt, formData.content);
      }

      onSave();
    } finally {
      setIsSaving(false);
    }
  };

  const handleAIGenerateExcerpt = async () => {
    if (!formData.title[activeLang]) return;
    const excerpt = await generateExcerpt(formData.title[activeLang], formData.content_type, activeLang);
    if (excerpt) {
      updateField('excerpt', activeLang, excerpt);
    }
  };

  const handleAIGenerateDraft = async () => {
    const topic = window.prompt('Podaj temat artykułu:');
    if (!topic) return;
    
    const keywords = window.prompt('Podaj słowa kluczowe (oddzielone przecinkami):');
    const keywordsArray = keywords ? keywords.split(',').map(k => k.trim()) : [];
    
    const draft = await generateDraft(topic, formData.content_type, keywordsArray, activeLang);
    if (draft) {
      updateField('title', activeLang, draft.title);
      updateField('excerpt', activeLang, draft.excerpt);
      updateField('content', activeLang, draft.content);
    }
  };

  const handleAITranslate = async () => {
    const sourceContent = {
      title: formData.title[activeLang],
      excerpt: formData.excerpt[activeLang],
      content: formData.content[activeLang],
    };
    
    const targetLangs = LANGUAGES
      .filter(l => l.code !== activeLang)
      .map(l => l.code);

    const translations = await translateContent(sourceContent, activeLang, targetLangs);
    if (translations) {
      setFormData(prev => ({
        ...prev,
        title: { ...prev.title, ...translations.title },
        excerpt: { ...prev.excerpt, ...translations.excerpt },
        content: { ...prev.content, ...translations.content },
      }));
      toast({
        title: 'Sukces',
        description: 'Treść została przetłumaczona na wszystkie języki'
      });
    }
  };

  const handleAIImprove = async () => {
    const instruction = window.prompt('Jak poprawić treść? (np. "skróć", "dodaj więcej przykładów", "uprość język")');
    if (!instruction) return;
    
    const improved = await improveContent(formData.content[activeLang] || '', instruction, activeLang);
    if (improved) {
      updateField('content', activeLang, improved);
    }
  };

  const handleRestoreVersion = async (versionId: string) => {
    const success = await restoreVersion(versionId);
    if (success) {
      // Reload content
      onBack();
    }
  };

  return (
    <div className="min-h-screen pb-24">
      <PageHeader title={isNew ? 'Nowa treść' : 'Edytuj treść'} onBack={onBack} />
      
      <div className="px-4 mb-4 flex justify-end gap-2">
        <Button 
          variant="outline" 
          size="sm" 
          onClick={() => handleSave(false)}
          disabled={isSaving}
        >
          <Save className="w-4 h-4 mr-2" />
          Zapisz
        </Button>
        <Button 
          size="sm" 
          onClick={() => handleSave(true)}
          disabled={isSaving}
        >
          <Send className="w-4 h-4 mr-2" />
          Opublikuj
        </Button>
      </div>

      <div className="px-4">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="w-full mb-4">
            <TabsTrigger value="content" className="flex-1">Treść</TabsTrigger>
            <TabsTrigger value="seo" className="flex-1">SEO</TabsTrigger>
            <TabsTrigger value="settings" className="flex-1">Ustawienia</TabsTrigger>
          </TabsList>

          <TabsContent value="content" className="space-y-4">
            {/* Language selector */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2">
              {LANGUAGES.slice(0, 6).map(lang => (
                <Button
                  key={lang.code}
                  variant={activeLang === lang.code ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setActiveLang(lang.code)}
                  className="shrink-0"
                >
                  <span className="mr-1">{lang.flag}</span>
                  {getLanguageDisplayCode(lang.code)}
                </Button>
              ))}
              <Select value={activeLang} onValueChange={setActiveLang}>
                <SelectTrigger className="w-[120px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {LANGUAGES.map(lang => (
                    <SelectItem key={lang.code} value={lang.code}>
                      {lang.flag} {lang.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* AI Panel */}
            <Collapsible open={showAIPanel} onOpenChange={setShowAIPanel}>
              <CollapsibleTrigger asChild>
                <Button variant="outline" className="w-full justify-between">
                  <span className="flex items-center gap-2">
                    <Wand2 className="w-4 h-4 text-gold" />
                    Asystent AI
                  </span>
                  {showAIPanel ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </Button>
              </CollapsibleTrigger>
              <CollapsibleContent className="mt-3">
                <div className="grid grid-cols-2 gap-2 p-3 rounded-xl bg-card/50 border border-gold/20">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={handleAIGenerateDraft}
                    disabled={isGenerating}
                    className="gap-2"
                  >
                    <Sparkles className="w-4 h-4" />
                    Generuj szkic
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={handleAIGenerateExcerpt}
                    disabled={isGenerating || !formData.title[activeLang]}
                    className="gap-2"
                  >
                    <Wand2 className="w-4 h-4" />
                    Generuj opis
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={handleAITranslate}
                    disabled={isGenerating || !formData.content[activeLang]}
                    className="gap-2"
                  >
                    <Globe className="w-4 h-4" />
                    Przetłumacz
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={handleAIImprove}
                    disabled={isGenerating || !formData.content[activeLang]}
                    className="gap-2"
                  >
                    <RefreshCw className="w-4 h-4" />
                    Popraw
                  </Button>
                </div>
              </CollapsibleContent>
            </Collapsible>

            {/* Title */}
            <div className="space-y-2">
              <Label>Tytuł ({getLanguageDisplayCode(activeLang)})</Label>
              <Input
                value={formData.title[activeLang] || ''}
                onChange={(e) => updateField('title', activeLang, e.target.value)}
                placeholder="Wprowadź tytuł..."
              />
            </div>

            {/* Excerpt */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label>Opis ({getLanguageDisplayCode(activeLang)})</Label>
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={handleAIGenerateExcerpt}
                  disabled={isGenerating || !formData.title[activeLang]}
                >
                  <Wand2 className="w-3 h-3 mr-1" />
                  AI
                </Button>
              </div>
              <Textarea
                value={formData.excerpt[activeLang] || ''}
                onChange={(e) => updateField('excerpt', activeLang, e.target.value)}
                placeholder="Krótki opis treści..."
                rows={3}
              />
            </div>

            {/* Content */}
            <div className="space-y-2">
              <Label>Treść ({getLanguageDisplayCode(activeLang)})</Label>
              <RichTextEditor
                content={formData.content[activeLang] || ''}
                onChange={(html) => updateField('content', activeLang, html)}
                placeholder="Zacznij pisać..."
              />
            </div>

            {/* Version history */}
            {!isNew && versions.length > 0 && (
              <Collapsible open={showVersions} onOpenChange={setShowVersions}>
                <CollapsibleTrigger asChild>
                  <Button variant="outline" className="w-full justify-between">
                    <span className="flex items-center gap-2">
                      <History className="w-4 h-4" />
                      Historia wersji ({versions.length})
                    </span>
                    {showVersions ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </Button>
                </CollapsibleTrigger>
                <CollapsibleContent className="mt-3">
                  <ScrollArea className="h-[200px]">
                    <div className="space-y-2">
                      {versions.map((version) => (
                        <div
                          key={version.id}
                          className="flex items-center justify-between p-3 rounded-lg bg-card/50 border border-gold/10"
                        >
                          <div>
                            <p className="text-sm font-medium">Wersja {version.version_number}</p>
                            <p className="text-xs text-muted-foreground">
                              {format(new Date(version.created_at), 'dd MMM yyyy, HH:mm', { locale: pl })}
                            </p>
                            {version.change_summary && (
                              <p className="text-xs text-muted-foreground mt-1">{version.change_summary}</p>
                            )}
                          </div>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleRestoreVersion(version.id)}
                          >
                            Przywróć
                          </Button>
                        </div>
                      ))}
                    </div>
                  </ScrollArea>
                </CollapsibleContent>
              </Collapsible>
            )}
          </TabsContent>

          <TabsContent value="seo" className="space-y-4">
            <div className="space-y-2">
              <Label>Slug (URL)</Label>
              <Input
                value={formData.slug}
                onChange={(e) => setFormData(prev => ({ ...prev, slug: e.target.value }))}
                placeholder="url-artykulu"
              />
            </div>

            <div className="space-y-2">
              <Label>Tytuł SEO ({getLanguageDisplayCode(activeLang)})</Label>
              <Input
                value={formData.seo_title[activeLang] || ''}
                onChange={(e) => updateField('seo_title', activeLang, e.target.value)}
                placeholder="Tytuł dla wyszukiwarek..."
                maxLength={60}
              />
              <p className="text-xs text-muted-foreground">
                {(formData.seo_title[activeLang] || '').length}/60 znaków
              </p>
            </div>

            <div className="space-y-2">
              <Label>Opis SEO ({getLanguageDisplayCode(activeLang)})</Label>
              <Textarea
                value={formData.seo_description[activeLang] || ''}
                onChange={(e) => updateField('seo_description', activeLang, e.target.value)}
                placeholder="Meta opis dla wyszukiwarek..."
                maxLength={160}
                rows={3}
              />
              <p className="text-xs text-muted-foreground">
                {(formData.seo_description[activeLang] || '').length}/160 znaków
              </p>
            </div>

            <div className="space-y-2">
              <Label>Obraz wyróżniający</Label>
              <Input
                value={formData.featured_image}
                onChange={(e) => setFormData(prev => ({ ...prev, featured_image: e.target.value }))}
                placeholder="https://..."
              />
              {formData.featured_image && (
                <div className="aspect-video rounded-lg overflow-hidden bg-card/50">
                  <img 
                    src={formData.featured_image} 
                    alt="Preview" 
                    className="w-full h-full object-cover"
                    loading="lazy"
                    onError={(e) => (e.currentTarget.src = '/placeholder.svg')}
                  />
                </div>
              )}
            </div>
          </TabsContent>

          <TabsContent value="settings" className="space-y-4">
            <div className="space-y-2">
              <Label>Typ treści</Label>
              <Select 
                value={formData.content_type} 
                onValueChange={(value) => setFormData(prev => ({ ...prev, content_type: value }))}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {CONTENT_TYPES.map(type => (
                    <SelectItem key={type.value} value={type.value}>
                      {type.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Kategoria</Label>
              <Select 
                value={formData.category_id || 'none'} 
                onValueChange={(value) => setFormData(prev => ({ 
                  ...prev, 
                  category_id: value === 'none' ? '' : value 
                }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Wybierz kategorię" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">Brak kategorii</SelectItem>
                  {categories.map(cat => (
                    <SelectItem key={cat.id} value={cat.id}>
                      {cat.name[language] || cat.name.pl}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Status</Label>
              <Select 
                value={formData.status} 
                onValueChange={(value) => setFormData(prev => ({ ...prev, status: value }))}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="draft">Szkic</SelectItem>
                  <SelectItem value="scheduled">Zaplanowane</SelectItem>
                  <SelectItem value="published">Opublikowane</SelectItem>
                  <SelectItem value="archived">Archiwum</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {formData.status === 'scheduled' && (
              <div className="space-y-2">
                <Label>Data publikacji</Label>
                <Input
                  type="datetime-local"
                  value={formData.scheduled_for ? formData.scheduled_for.slice(0, 16) : ''}
                  onChange={(e) => setFormData(prev => ({ 
                    ...prev, 
                    scheduled_for: new Date(e.target.value).toISOString() 
                  }))}
                />
              </div>
            )}

            <div className="space-y-2">
              <Label>Tagi</Label>
              <div className="flex flex-wrap gap-2 p-3 rounded-lg bg-card/50 border border-gold/10 min-h-[60px]">
                {allTags.map(tag => (
                  <Badge
                    key={tag.id}
                    variant={selectedTags.includes(tag.id) ? 'default' : 'outline'}
                    className="cursor-pointer"
                    style={{ 
                      backgroundColor: selectedTags.includes(tag.id) ? tag.color : 'transparent',
                      borderColor: tag.color
                    }}
                    onClick={() => {
                      setSelectedTags(prev => 
                        prev.includes(tag.id) 
                          ? prev.filter(id => id !== tag.id)
                          : [...prev, tag.id]
                      );
                    }}
                  >
                    {tag.name[language] || tag.name.pl}
                  </Badge>
                ))}
                {allTags.length === 0 && (
                  <p className="text-sm text-muted-foreground">
                    Brak dostępnych tagów
                  </p>
                )}
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
