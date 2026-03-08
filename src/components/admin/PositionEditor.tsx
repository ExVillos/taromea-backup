import { useState, useCallback, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Languages, Globe, Plus, Minus, Sparkles, Loader2 } from 'lucide-react';
import { SpreadPosition } from '@/hooks/useCustomSpreads';
import { Language, languageFlags, useLanguage, getLanguageDisplayCode } from '@/contexts/LanguageContext';

const LANGUAGES: Language[] = ['pl', 'en', 'de', 'nl', 'ru', 'uk', 'pt', 'it', 'es', 'fr', 'sv', 'no'];
const DEBOUNCE_MS = 300;

interface PositionEditorProps {
  positions: SpreadPosition[];
  onPositionsChange: (positions: SpreadPosition[]) => void;
  onTranslateAI: () => Promise<void>;
  isTranslating: boolean;
}

// Debounced input component for individual fields
interface DebouncedInputProps {
  value: string;
  onChange: (value: string) => void;
  className?: string;
  placeholder?: string;
}

function DebouncedInput({ value, onChange, className, placeholder }: DebouncedInputProps) {
  const [localValue, setLocalValue] = useState(value);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isFirstMount = useRef(true);

  // Sync local value when prop changes (e.g., after AI translation)
  useEffect(() => {
    if (isFirstMount.current) {
      isFirstMount.current = false;
      return;
    }
    setLocalValue(value);
  }, [value]);

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setLocalValue(newValue);

    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    timeoutRef.current = setTimeout(() => {
      onChange(newValue);
    }, DEBOUNCE_MS);
  }, [onChange]);

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  return (
    <Input
      value={localValue}
      onChange={handleChange}
      className={className}
      placeholder={placeholder}
    />
  );
}

export function PositionEditor({
  positions,
  onPositionsChange,
  onTranslateAI,
  isTranslating
}: PositionEditorProps) {
  const { t } = useLanguage();
  const [expandedPositions, setExpandedPositions] = useState<Set<number>>(new Set());

  const handleAddPosition = () => {
    onPositionsChange([
      ...positions,
      {
        index: positions.length + 1,
        title: `Pozycja ${positions.length + 1}`,
        description: 'Opis pozycji'
      }
    ]);
  };

  const handleRemovePosition = (index: number) => {
    if (positions.length <= 1) return;
    const newPositions = positions
      .filter((_, i) => i !== index)
      .map((pos, i) => ({ ...pos, index: i + 1 }));
    onPositionsChange(newPositions);
  };

  const handleUpdatePosition = useCallback((index: number, field: 'title' | 'description', value: string) => {
    onPositionsChange(
      positions.map((pos, i) =>
        i === index ? { ...pos, [field]: value } : pos
      )
    );
  }, [positions, onPositionsChange]);

  const handleUpdateTranslation = useCallback((
    posIndex: number,
    field: 'titles' | 'descriptions',
    lang: Language,
    value: string
  ) => {
    onPositionsChange(
      positions.map((pos, i) => {
        if (i !== posIndex) return pos;
        const currentTranslations = pos[field] || {};
        return {
          ...pos,
          [field]: {
            ...currentTranslations,
            [lang]: value
          }
        };
      })
    );
  }, [positions, onPositionsChange]);

  const toggleExpanded = (index: number) => {
    setExpandedPositions(prev => {
      const newSet = new Set(prev);
      if (newSet.has(index)) {
        newSet.delete(index);
      } else {
        newSet.add(index);
      }
      return newSet;
    });
  };

  return (
    <div className="space-y-3">
      {/* Header with buttons */}
      <div className="flex items-center justify-between flex-wrap gap-2">
        <label className="text-xs font-display text-muted-foreground uppercase tracking-wider">
          Pozycje kart ({positions.length})
        </label>
        <div className="flex items-center gap-2">
          <Button
            onClick={onTranslateAI}
            variant="outline"
            size="sm"
            disabled={isTranslating || positions.length === 0}
            className="h-7 text-xs border-gold/30 text-gold hover:bg-gold/10"
          >
            {isTranslating ? (
              <>
                <Loader2 className="w-3 h-3 mr-1 animate-spin" />
                {t('admin.translating')}
              </>
            ) : (
              <>
                <Sparkles className="w-3 h-3 mr-1" />
                {t('admin.translatePositions')}
              </>
            )}
          </Button>
          <Button
            onClick={handleAddPosition}
            variant="ghost"
            size="sm"
            className="h-7 text-xs text-gold hover:bg-gold/10"
          >
            <Plus className="w-3 h-3 mr-1" />
            Dodaj
          </Button>
        </div>
      </div>

      {/* Position list */}
      {positions.map((pos, index) => (
        <motion.div
          key={`position-${pos.index}-${index}`}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-xl bg-card/50 border border-gold/10 overflow-hidden"
        >
          {/* Main position row */}
          <div className="p-4 space-y-2">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-gold/20 text-gold text-xs flex items-center justify-center shrink-0">
                {pos.index}
              </span>
              <DebouncedInput
                value={pos.title}
                onChange={(value) => handleUpdatePosition(index, 'title', value)}
                className="bg-transparent border-gold/20 focus:border-gold/50 flex-1 text-sm"
                placeholder="Tytuł pozycji (PL)"
              />
              <Button
                onClick={() => toggleExpanded(index)}
                variant="ghost"
                size="sm"
                className="h-7 w-7 p-0 text-muted-foreground hover:text-gold"
                title="Pokaż tłumaczenia"
              >
                <Globe className="w-3 h-3" />
              </Button>
              <Button
                onClick={() => handleRemovePosition(index)}
                variant="ghost"
                size="sm"
                className="h-7 w-7 p-0 text-red-400 hover:bg-red-500/10"
                disabled={positions.length <= 1}
              >
                <Minus className="w-3 h-3" />
              </Button>
            </div>
            <DebouncedInput
              value={pos.description}
              onChange={(value) => handleUpdatePosition(index, 'description', value)}
              className="bg-transparent border-gold/20 focus:border-gold/50 text-xs text-muted-foreground"
              placeholder="Opis pozycji (PL)"
            />
          </div>

          {/* Expanded translations section */}
          {expandedPositions.has(index) && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="border-t border-gold/10 bg-card/30 p-4 space-y-3"
            >
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Languages className="w-3 h-3" />
                <span>Tłumaczenia</span>
              </div>

              <div className="grid grid-cols-1 gap-3">
                {LANGUAGES.filter(lang => lang !== 'pl').map((lang) => (
                  <div key={lang} className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs w-8">{languageFlags[lang]}</span>
                      <DebouncedInput
                        value={pos.titles?.[lang] || ''}
                        onChange={(value) => handleUpdateTranslation(index, 'titles', lang, value)}
                        className="bg-transparent border-gold/20 focus:border-gold/50 flex-1 text-xs h-8"
                        placeholder={`Tytuł (${getLanguageDisplayCode(lang)})`}
                      />
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs w-8"></span>
                      <DebouncedInput
                        value={pos.descriptions?.[lang] || ''}
                        onChange={(value) => handleUpdateTranslation(index, 'descriptions', lang, value)}
                        className="bg-transparent border-gold/20 focus:border-gold/50 flex-1 text-xs h-8 text-muted-foreground"
                        placeholder={`Opis (${getLanguageDisplayCode(lang)})`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </motion.div>
      ))}
    </div>
  );
}
