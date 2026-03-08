import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { PageHeader } from '@/components/PageHeader';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  RefreshCw,
  Layers,
  Copy,
  Star,
  Clock,
  Users,
  Sparkles,
  Search,
  Filter,
  ChevronRight,
  FileText
} from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { cn } from '@/lib/utils';
import { useCustomSpreads, CustomSpread, TemplateMetadata } from '@/hooks/useCustomSpreads';
import { spreadCategories } from '@/data/spreads';
import { CreateFromTemplateModal } from './CreateFromTemplateModal';

interface SpreadTemplatesViewProps {
  onBack: () => void;
  onEditSpread?: (spread: CustomSpread) => void;
}

const difficultyLabels: Record<string, { label: string; color: string }> = {
  beginner: { label: 'Początkujący', color: 'bg-green-500/20 text-green-400' },
  intermediate: { label: 'Średniozaawansowany', color: 'bg-yellow-500/20 text-yellow-400' },
  advanced: { label: 'Zaawansowany', color: 'bg-red-500/20 text-red-400' }
};

export function SpreadTemplatesView({ onBack, onEditSpread }: SpreadTemplatesViewProps) {
  const { 
    spreads, 
    isLoading, 
    fetchSpreads,
    createFromTemplate 
  } = useCustomSpreads();
  
  const [templates, setTemplates] = useState<CustomSpread[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [selectedTemplate, setSelectedTemplate] = useState<CustomSpread | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);

  useEffect(() => {
    fetchSpreads();
  }, [fetchSpreads]);

  useEffect(() => {
    // Filter only templates from all spreads
    const templateList = spreads.filter(s => s.is_template === true);
    setTemplates(templateList);
  }, [spreads]);

  // Filter templates
  const filteredTemplates = templates.filter(template => {
    const matchesSearch = searchQuery === '' || 
      template.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      template.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (template.template_metadata?.tags || []).some(tag => 
        tag.toLowerCase().includes(searchQuery.toLowerCase())
      );
    
    const matchesCategory = categoryFilter === 'all' || template.category_id === categoryFilter;
    
    return matchesSearch && matchesCategory;
  });

  // Group by category
  const getTemplatesByCategory = (categoryId: string) => {
    return filteredTemplates.filter(t => t.category_id === categoryId);
  };

  const handleUseTemplate = (template: CustomSpread, e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedTemplate(template);
    setShowCreateModal(true);
  };

  const getCategoryName = (categoryId: string) => {
    return spreadCategories.find(c => c.id === categoryId)?.name || categoryId;
  };

  const getCategoryIcon = (categoryId: string) => {
    return spreadCategories.find(c => c.id === categoryId)?.icon || '📁';
  };

  return (
    <div className="min-h-screen pb-24">
      <PageHeader title="Szablony rozkładów" onBack={onBack} />
      
      <ScrollArea className="h-[calc(100vh-180px)]">
        <div className="px-4 space-y-6">
          {/* Search and filter */}
          <div className="space-y-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Szukaj szablonów..."
                className="pl-10 bg-card/50 border-gold/20 focus:border-gold/50"
              />
            </div>
            
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="bg-card/50 border-gold/20">
                <Filter className="w-4 h-4 mr-2 text-muted-foreground" />
                <SelectValue placeholder="Wszystkie kategorie" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Wszystkie kategorie</SelectItem>
                {spreadCategories.map((cat) => (
                  <SelectItem key={cat.id} value={cat.id}>
                    {cat.icon} {cat.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Templates count */}
          <div className="flex items-center justify-between">
            <p className="text-xs text-muted-foreground">
              {filteredTemplates.length} {filteredTemplates.length === 1 ? 'szablon' : 'szablonów'}
            </p>
            {isLoading && (
              <RefreshCw className="w-4 h-4 text-gold animate-spin" />
            )}
          </div>

          {/* No templates */}
          {!isLoading && filteredTemplates.length === 0 && (
            <div className="text-center py-12 space-y-4">
              <div className="w-16 h-16 mx-auto rounded-full bg-gold/10 flex items-center justify-center">
                <Layers className="w-8 h-8 text-gold/50" />
              </div>
              <div>
                <h3 className="text-lg font-display text-foreground">Brak szablonów</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  {searchQuery || categoryFilter !== 'all' 
                    ? 'Nie znaleziono szablonów spełniających kryteria'
                    : 'Oznacz rozkłady jako szablony w widoku zarządzania rozkładami'}
                </p>
              </div>
            </div>
          )}

          {/* Templates grid */}
          {categoryFilter === 'all' ? (
            // Group by categories
            spreadCategories.map((category) => {
              const categoryTemplates = getTemplatesByCategory(category.id);
              if (categoryTemplates.length === 0) return null;
              
              return (
                <div key={category.id} className="space-y-3">
                  <h3 className="text-xs font-display text-muted-foreground uppercase tracking-wider flex items-center gap-2">
                    <span>{category.icon}</span>
                    {category.name} ({categoryTemplates.length})
                  </h3>
                  
                  <div className="grid gap-3">
                    {categoryTemplates.map((template) => (
                      <TemplateCard
                        key={template.id}
                        template={template}
                        onUse={(e) => handleUseTemplate(template, e)}
                        onEdit={() => onEditSpread?.(template)}
                      />
                    ))}
                  </div>
                </div>
              );
            })
          ) : (
            // Single category view
            <div className="grid gap-3">
              {filteredTemplates.map((template) => (
                <TemplateCard
                  key={template.id}
                  template={template}
                  onUse={(e) => handleUseTemplate(template, e)}
                  onEdit={() => onEditSpread?.(template)}
                />
              ))}
            </div>
          )}
        </div>
      </ScrollArea>

      {/* Create from template modal */}
      <CreateFromTemplateModal
        template={selectedTemplate}
        open={showCreateModal}
        onOpenChange={setShowCreateModal}
        onCreateFromTemplate={createFromTemplate}
      />
    </div>
  );
}

// Template Card Component
interface TemplateCardProps {
  template: CustomSpread;
  onUse: (e: React.MouseEvent) => void;
  onEdit?: () => void;
}

function TemplateCard({ template, onUse, onEdit }: TemplateCardProps) {
  const metadata = template.template_metadata as TemplateMetadata | null;
  const difficulty = metadata?.difficulty || 'beginner';
  const difficultyInfo = difficultyLabels[difficulty] || difficultyLabels.beginner;
  const tags = metadata?.tags || [];
  const useCount = metadata?.useCount || 0;
  const estimatedTime = metadata?.estimatedTime;

  return (
    <motion.div
      whileHover={{ x: 2 }}
      className={cn(
        'p-4 rounded-xl',
        'bg-card/50 border border-gold/10 hover:border-gold/30',
        'transition-all cursor-pointer'
      )}
      onClick={onEdit}
    >
      <div className="flex items-start gap-3">
        {/* Card count indicator */}
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gold/20 to-gold/5 flex items-center justify-center shrink-0">
          <span className="text-lg font-display text-gold">{template.card_count}</span>
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h4 className="font-display text-foreground text-sm truncate">
              {template.name}
            </h4>
            <Badge variant="outline" className={cn('text-[0.625rem] px-1.5 py-0', difficultyInfo.color)}>
              {difficultyInfo.label}
            </Badge>
          </div>
          
          {template.description && (
            <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
              {template.description}
            </p>
          )}

          {/* Meta info */}
          <div className="flex items-center gap-3 mt-2 flex-wrap">
            {estimatedTime && (
               <span className="flex items-center gap-1 text-[0.625rem] text-muted-foreground">
                <Clock className="w-3 h-3" />
                {estimatedTime}
              </span>
            )}
            {useCount > 0 && (
               <span className="flex items-center gap-1 text-[0.625rem] text-muted-foreground">
                <Users className="w-3 h-3" />
                Użyto {useCount}x
              </span>
            )}
            {(template.custom_fields?.length || 0) > 0 && (
              <span className="flex items-center gap-1 text-[0.625rem] text-muted-foreground">
                <FileText className="w-3 h-3" />
                {template.custom_fields?.length} pól
              </span>
            )}
          </div>

          {/* Tags */}
          {tags.length > 0 && (
            <div className="flex items-center gap-1 mt-2 flex-wrap">
              {tags.slice(0, 4).map((tag, idx) => (
                <Badge 
                  key={idx} 
                  variant="outline" 
                  className="text-[9px] px-1.5 py-0 bg-cosmic/10 border-cosmic/30 text-cosmic"
                >
                  #{tag}
                </Badge>
              ))}
              {tags.length > 4 && (
                <span className="text-[9px] text-muted-foreground">+{tags.length - 4}</span>
              )}
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="flex flex-col gap-1 shrink-0">
          <Button
            onClick={onUse}
            variant="outline"
            size="sm"
            className="h-8 text-xs border-gold/30 text-gold hover:bg-gold/10"
          >
            <Copy className="w-3 h-3 mr-1" />
            Użyj
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
