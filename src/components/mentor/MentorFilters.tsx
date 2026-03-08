import { Search, X, ChevronDown } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useLanguage } from '@/contexts/LanguageContext';
import { GUIDE_SPECIALIZATIONS, GUIDE_LANGUAGES, Language } from '@/data/guideSpecializations';
import { MentorFilters as MentorFiltersType } from '@/hooks/useMentorHub';

interface MentorFiltersProps {
  filters: MentorFiltersType;
  onFiltersChange: (filters: MentorFiltersType) => void;
}

export function MentorFilters({ filters, onFiltersChange }: MentorFiltersProps) {
  const { t, language } = useLanguage();

  const handleSpecToggle = (specId: string, checked: boolean | 'indeterminate') => {
    const current = filters.specializations || [];
    let updated: string[];
    
    if (checked === true) {
      updated = [...current, specId];
    } else {
      updated = current.filter(s => s !== specId);
    }
    
    onFiltersChange({ 
      ...filters, 
      specializations: updated.length > 0 ? updated : undefined 
    });
  };

  const handleLanguageChange = (value: string) => {
    onFiltersChange({ 
      ...filters, 
      language: value === 'all' ? undefined : value 
    });
  };

  const selectedSpecCount = filters.specializations?.length || 0;
  const hasActiveFilters = selectedSpecCount > 0 || filters.language || filters.searchQuery;

  const clearAllFilters = () => {
    onFiltersChange({});
  };

  return (
    <div className="space-y-4">
      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder={t('mentor.searchPlaceholder')}
          value={filters.searchQuery || ''}
          onChange={(e) => onFiltersChange({ ...filters, searchQuery: e.target.value || undefined })}
          className="pl-10 pr-10"
        />
        {filters.searchQuery && (
          <button
            onClick={() => onFiltersChange({ ...filters, searchQuery: undefined })}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Specializations - Multi-select dropdown */}
      <div className="space-y-2">
        <h4 className="text-sm font-medium text-muted-foreground">{t('mentor.specializations')}</h4>
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline" className="w-full justify-between">
              <span className="truncate">
                {selectedSpecCount > 0 
                  ? `${t('mentor.selectedCount')}: ${selectedSpecCount}` 
                  : t('mentor.selectSpecializations')}
              </span>
              <ChevronDown className="h-4 w-4 shrink-0 opacity-50" />
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-[--radix-popover-trigger-width] p-2 bg-popover z-50" align="start">
            <div className="space-y-2 max-h-60 overflow-auto">
              {GUIDE_SPECIALIZATIONS.map(spec => (
                <div key={spec.id} className="flex items-center space-x-2 py-1 px-1 rounded hover:bg-accent/50">
                  <Checkbox
                    id={`spec-${spec.id}`}
                    checked={filters.specializations?.includes(spec.id) || false}
                    onCheckedChange={(checked) => handleSpecToggle(spec.id, checked)}
                  />
                  <label 
                    htmlFor={`spec-${spec.id}`} 
                    className="flex items-center gap-2 cursor-pointer text-sm flex-1"
                  >
                    <span>{spec.icon}</span>
                    <span>{spec.labels[language as Language] || spec.labels.en}</span>
                  </label>
                </div>
              ))}
            </div>
          </PopoverContent>
        </Popover>
      </div>

      {/* Languages - Single-select dropdown */}
      <div className="space-y-2">
        <h4 className="text-sm font-medium text-muted-foreground">{t('mentor.languages')}</h4>
        <Select
          value={filters.language || 'all'}
          onValueChange={handleLanguageChange}
        >
          <SelectTrigger className="w-full">
            <SelectValue placeholder={t('mentor.selectLanguage')} />
          </SelectTrigger>
          <SelectContent className="bg-popover z-50">
            <SelectItem value="all">
              <span className="flex items-center gap-2">
                <span>🌍</span>
                <span>{t('mentor.allLanguages')}</span>
              </span>
            </SelectItem>
            {GUIDE_LANGUAGES.map(lang => (
              <SelectItem key={lang.id} value={lang.id}>
                <span className="flex items-center gap-2">
                  <span>{lang.flag}</span>
                  <span>{lang.labels[language as Language] || lang.labels.en}</span>
                </span>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Clear filters */}
      {hasActiveFilters && (
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={clearAllFilters}
          className="text-muted-foreground hover:text-foreground"
        >
          <X className="h-4 w-4 mr-1" />
          {t('mentor.clearFilters')}
        </Button>
      )}
    </div>
  );
}
