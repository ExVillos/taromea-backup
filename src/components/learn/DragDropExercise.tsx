import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, X, RotateCcw, GripVertical } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useLanguage } from '@/contexts/LanguageContext';

interface DragItem {
  id: string;
  label: string;
  category: string;
}

interface Category {
  id: string;
  label: string;
  color: string;
}

interface DragDropExerciseProps {
  title: string;
  description?: string;
  items: DragItem[];
  categories: Category[];
  onComplete?: (score: number) => void;
  exerciseId: string;
}

export function DragDropExercise({
  title,
  description,
  items,
  categories,
  onComplete,
  exerciseId,
}: DragDropExerciseProps) {
  const { t } = useLanguage();
  const [availableItems, setAvailableItems] = useState<DragItem[]>(() => 
    [...items].sort(() => Math.random() - 0.5)
  );
  const [categoryItems, setCategoryItems] = useState<Record<string, DragItem[]>>(() =>
    categories.reduce((acc, cat) => ({ ...acc, [cat.id]: [] }), {})
  );
  const [draggedItem, setDraggedItem] = useState<DragItem | null>(null);
  const [isCompleted, setIsCompleted] = useState(false);
  const [results, setResults] = useState<{ correct: number; total: number } | null>(null);

  const handleDragStart = useCallback((item: DragItem) => {
    setDraggedItem(item);
  }, []);

  const handleDragEnd = useCallback(() => {
    setDraggedItem(null);
  }, []);

  const handleDrop = useCallback((categoryId: string) => {
    if (!draggedItem) return;

    // Remove from available items
    setAvailableItems(prev => prev.filter(i => i.id !== draggedItem.id));
    
    // Remove from any other category
    setCategoryItems(prev => {
      const updated = { ...prev };
      for (const key of Object.keys(updated)) {
        updated[key] = updated[key].filter(i => i.id !== draggedItem.id);
      }
      // Add to new category
      updated[categoryId] = [...updated[categoryId], draggedItem];
      return updated;
    });

    setDraggedItem(null);
  }, [draggedItem]);

  const handleRemoveFromCategory = useCallback((item: DragItem, categoryId: string) => {
    if (isCompleted) return;
    
    setCategoryItems(prev => ({
      ...prev,
      [categoryId]: prev[categoryId].filter(i => i.id !== item.id),
    }));
    setAvailableItems(prev => [...prev, item]);
  }, [isCompleted]);

  const checkAnswers = useCallback(() => {
    let correct = 0;
    let total = 0;

    for (const category of categories) {
      const itemsInCategory = categoryItems[category.id] || [];
      for (const item of itemsInCategory) {
        total++;
        if (item.category === category.id) {
          correct++;
        }
      }
    }

    // Also count items not placed
    total += availableItems.length;

    setResults({ correct, total: items.length });
    setIsCompleted(true);

    const score = Math.round((correct / items.length) * 100);
    onComplete?.(score);
  }, [categories, categoryItems, availableItems, items, onComplete]);

  const reset = useCallback(() => {
    setAvailableItems([...items].sort(() => Math.random() - 0.5));
    setCategoryItems(categories.reduce((acc, cat) => ({ ...acc, [cat.id]: [] }), {}));
    setIsCompleted(false);
    setResults(null);
  }, [items, categories]);

  const allItemsPlaced = availableItems.length === 0;

  return (
    <Card className="p-6 bg-card/50 border-gold/20">
      <div className="space-y-4">
        <div>
          <h4 className="font-display text-lg text-foreground">{title}</h4>
          {description && (
            <p className="text-sm text-muted-foreground mt-1">{description}</p>
          )}
        </div>

        {/* Available items to drag */}
        {!isCompleted && availableItems.length > 0 && (
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">{t('dragDrop.dragHint')}</p>
            <div className="flex flex-wrap gap-2 p-3 bg-muted/30 rounded-lg min-h-[60px]">
              <AnimatePresence>
                {availableItems.map((item) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    draggable
                    onDragStart={() => handleDragStart(item)}
                    onDragEnd={handleDragEnd}
                    className="cursor-grab active:cursor-grabbing"
                  >
                    <Badge
                      variant="outline"
                      className="px-3 py-2 text-sm bg-card border-gold/30 hover:border-gold/50 transition-colors flex items-center gap-1"
                    >
                      <GripVertical className="w-3 h-3 text-muted-foreground" />
                      {item.label}
                    </Badge>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        )}

        {/* Categories */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {categories.map((category) => (
            <div
              key={category.id}
              onDragOver={(e) => e.preventDefault()}
              onDrop={() => handleDrop(category.id)}
              className={`p-4 rounded-lg border-2 border-dashed transition-all min-h-[100px] ${
                draggedItem
                  ? 'border-gold/50 bg-gold/5'
                  : 'border-muted-foreground/20 bg-muted/20'
              }`}
              style={{ borderColor: draggedItem ? category.color : undefined }}
            >
              <h5 
                className="font-medium text-sm mb-2"
                style={{ color: category.color }}
              >
                {category.label}
              </h5>
              <div className="flex flex-wrap gap-1.5">
                <AnimatePresence>
                  {categoryItems[category.id]?.map((item) => {
                    const isCorrect = item.category === category.id;
                    return (
                      <motion.div
                        key={item.id}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                      >
                        <Badge
                          variant="secondary"
                          className={`px-2 py-1 text-xs cursor-pointer transition-colors ${
                            isCompleted
                              ? isCorrect
                                ? 'bg-green-500/20 text-green-400 border-green-500/30'
                                : 'bg-red-500/20 text-red-400 border-red-500/30'
                              : 'hover:bg-muted'
                          }`}
                          onClick={() => handleRemoveFromCategory(item, category.id)}
                        >
                          {item.label}
                          {isCompleted && (
                            isCorrect ? (
                              <Check className="w-3 h-3 ml-1" />
                            ) : (
                              <X className="w-3 h-3 ml-1" />
                            )
                          )}
                        </Badge>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </div>
            </div>
          ))}
        </div>

        {/* Results */}
        {isCompleted && results && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-4 rounded-lg bg-muted/30 text-center"
          >
            <p className="text-lg font-display">
              {t('dragDrop.score')}: {results.correct}/{results.total} ({Math.round((results.correct / results.total) * 100)}%)
            </p>
            {results.correct === results.total && (
              <p className="text-green-400 text-sm mt-1">🎉 {t('dragDrop.completed')}</p>
            )}
          </motion.div>
        )}

        {/* Actions */}
        <div className="flex gap-2 justify-end">
          {isCompleted ? (
            <Button variant="outline" size="sm" onClick={reset}>
              <RotateCcw className="w-4 h-4 mr-1" />
              {t('dragDrop.reset')}
            </Button>
          ) : (
            <Button
              size="sm"
              onClick={checkAnswers}
              disabled={!allItemsPlaced}
              className="bg-gold/20 hover:bg-gold/30 text-gold border border-gold/30"
            >
              <Check className="w-4 h-4 mr-1" />
              {t('dragDrop.checkAnswers')}
            </Button>
          )}
        </div>
      </div>
    </Card>
  );
}
