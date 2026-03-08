import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, AlertTriangle, Sparkles, Globe } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useLanguage, getLanguageDisplayCode } from '@/contexts/LanguageContext';
import { useCommunitySpreads, CommunitySpreadPosition } from '@/hooks/useCommunitySpreads';
import { validateSpreadContent } from '@/lib/contentModeration';
import { containsProfanity, getDetectedProfanity } from '@/lib/profanityFilter';

const CATEGORY_OPTIONS = ['love', 'family', 'karmic', 'money', 'problems', 'personality', 'travel', 'education', 'zodiac', 'other'] as const;

interface CreateCommunitySpreadDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess?: () => void;
}

export function CreateCommunitySpreadDialog({
  open,
  onOpenChange,
  onSuccess
}: CreateCommunitySpreadDialogProps) {
  const { t, language } = useLanguage();
  const { createSpread } = useCommunitySpreads();
  
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<string>('other');
  const [cardCount, setCardCount] = useState(3);
  const [positions, setPositions] = useState<CommunitySpreadPosition[]>([
    { index: 1, title: '', description: '' },
    { index: 2, title: '', description: '' },
    { index: 3, title: '', description: '' }
  ]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);

  // Reset form when dialog opens
  useEffect(() => {
    if (open) {
      setName('');
      setDescription('');
      setCategory('other');
      setCardCount(3);
      setPositions([
        { index: 1, title: '', description: '' },
        { index: 2, title: '', description: '' },
        { index: 3, title: '', description: '' }
      ]);
      setValidationError(null);
    }
  }, [open]);

  // Update positions when card count changes
  useEffect(() => {
    setPositions(prev => {
      if (prev.length === cardCount) return prev;
      
      if (prev.length < cardCount) {
        return [
          ...prev,
          ...Array.from({ length: cardCount - prev.length }, (_, i) => ({
            index: prev.length + i + 1,
            title: '',
            description: ''
          }))
        ];
      }
      
      return prev.slice(0, cardCount);
    });
  }, [cardCount]);

  const updatePosition = (index: number, field: 'title' | 'description', value: string) => {
    setPositions(prev => prev.map((p, i) => 
      i === index ? { ...p, [field]: value } : p
    ));
  };

  const handleSubmit = async () => {
    // Validate content
    const validation = validateSpreadContent(
      name,
      description,
      positions,
      containsProfanity,
      getDetectedProfanity
    );

    if (!validation.isValid) {
      if (validation.hasProfanity) {
        setValidationError(t('communitySpreads.profanityDetected'));
      } else if (validation.hasForbiddenTopics) {
        setValidationError(t('communitySpreads.forbiddenContent'));
      }
      return;
    }

    // Validate that name and all position titles are filled
    if (!name.trim()) {
      setValidationError(t('communitySpreads.nameRequired'));
      return;
    }

    const emptyPositions = positions.filter(p => !p.title.trim());
    if (emptyPositions.length > 0) {
      setValidationError(t('communitySpreads.positionsRequired'));
      return;
    }

    setIsSubmitting(true);
    try {
      await createSpread({
        name: name.trim(),
        description: description.trim() || undefined,
        card_count: cardCount,
        positions,
        category,
        language
      });
      
      onOpenChange(false);
      onSuccess?.();
    } catch {
      // Error handled in hook
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-gold" />
            {t('communitySpreads.createTitle')}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {/* Name */}
          <div className="space-y-2">
            <Label htmlFor="name">{t('communitySpreads.name')} *</Label>
            <Input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={t('communitySpreads.namePlaceholder')}
              maxLength={100}
            />
          </div>

          {/* Category */}
          <div className="space-y-2">
            <Label>{t('communitySpreads.category')} *</Label>
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {CATEGORY_OPTIONS.map((key) => (
                  <SelectItem key={key} value={key}>
                    {t(`communitySpreads.category.${key}`)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="description">{t('communitySpreads.description')}</Label>
            <Textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder={t('communitySpreads.descriptionPlaceholder')}
              rows={3}
              maxLength={500}
            />
          </div>

          {/* Card count */}
          <div className="space-y-2">
            <Label>{t('communitySpreads.cardCount')}</Label>
          <div className="flex items-center gap-4">
              <Button
                type="button"
                variant="outline"
                size="icon"
                onClick={() => setCardCount(Math.max(1, cardCount - 1))}
                disabled={cardCount <= 1}
              >
                <Minus className="w-4 h-4" />
              </Button>
              <span className="text-xl font-display w-8 text-center">{cardCount}</span>
              <Button
                type="button"
                variant="outline"
                size="icon"
                onClick={() => setCardCount(Math.min(25, cardCount + 1))}
                disabled={cardCount >= 25}
              >
                <Plus className="w-4 h-4" />
              </Button>
              <span className="ml-2 text-xs text-muted-foreground flex items-center gap-1">
                <Globe className="w-3.5 h-3.5" />
                {getLanguageDisplayCode(language)}
              </span>
            </div>
          </div>

          {/* Positions */}
          <div className="space-y-3">
            <Label>{t('communitySpreads.positions')}</Label>
            <AnimatePresence mode="popLayout">
              {positions.map((position, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="space-y-2 p-3 bg-muted/30 rounded-lg border border-gold/10"
                >
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span className="w-6 h-6 rounded-full bg-gold/20 flex items-center justify-center text-gold text-xs">
                      {index + 1}
                    </span>
                    <span>{t('communitySpreads.positionTitle')} {index + 1}</span>
                  </div>
                  <Input
                    value={position.title}
                    onChange={(e) => updatePosition(index, 'title', e.target.value)}
                    placeholder={t('communitySpreads.positionTitlePlaceholder')}
                    maxLength={50}
                  />
                  <Input
                    value={position.description}
                    onChange={(e) => updatePosition(index, 'description', e.target.value)}
                    placeholder={t('communitySpreads.positionDescriptionPlaceholder')}
                    maxLength={200}
                    className="text-sm"
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Validation error */}
          {validationError && (
            <Alert variant="destructive">
              <AlertTriangle className="h-4 w-4" />
              <AlertDescription>{validationError}</AlertDescription>
            </Alert>
          )}

          {/* Moderation notice */}
          <Alert className="bg-muted/30 border-gold/20">
            <AlertTriangle className="h-4 w-4 text-gold" />
            <AlertDescription className="text-muted-foreground">
              {t('communitySpreads.moderationNotice')}
            </AlertDescription>
          </Alert>
        </div>

        {/* Actions */}
        <div className="flex gap-2 justify-end">
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
            disabled={isSubmitting}
          >
            {t('common.cancel')}
          </Button>
          <Button
            variant="mystical"
            onClick={handleSubmit}
            disabled={isSubmitting || !name.trim()}
          >
            {isSubmitting ? t('common.loading') : t('communitySpreads.submitForReview')}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
