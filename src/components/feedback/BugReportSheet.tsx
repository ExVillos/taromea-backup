import { useState } from 'react';
import { motion } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Bug, Zap, Gauge, Lightbulb, HelpCircle, Send, Loader2 } from 'lucide-react';
import { useBugReports, BugCategory } from '@/hooks/useBugReports';
import { useLanguage } from '@/contexts/LanguageContext';

interface BugReportSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const categoryIcons: Record<BugCategory, React.ReactNode> = {
  ui_bug: <Bug className="w-4 h-4" />,
  crash: <Zap className="w-4 h-4" />,
  performance: <Gauge className="w-4 h-4" />,
  feature: <Lightbulb className="w-4 h-4" />,
  other: <HelpCircle className="w-4 h-4" />
};

export function BugReportSheet({ open, onOpenChange }: BugReportSheetProps) {
  const location = useLocation();
  const { t } = useLanguage();
  const { createReport, isSubmitting } = useBugReports();

  const [category, setCategory] = useState<BugCategory>('ui_bug');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const categories: BugCategory[] = ['ui_bug', 'crash', 'performance', 'feature', 'other'];

  const handleSubmit = async () => {
    if (!title.trim() || !description.trim()) return;

    const success = await createReport({
      title: title.trim(),
      description: description.trim(),
      category,
      current_route: location.pathname
    });

    if (success) {
      setTitle('');
      setDescription('');
      setCategory('ui_bug');
      onOpenChange(false);
    }
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent 
        side="bottom" 
        className="h-[100dvh] bg-background border-gold/20 flex flex-col overflow-hidden"
      >
        <SheetHeader className="text-left pb-2 flex-shrink-0">
          <SheetTitle className="text-xl font-display text-gold flex items-center gap-2">
            <Bug className="w-5 h-5" />
            {t('bugReport.title')}
          </SheetTitle>
          <SheetDescription className="text-muted-foreground">
            {t('bugReport.description')}
          </SheetDescription>
        </SheetHeader>

        <ScrollArea className="flex-1">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4 py-2 px-4"
          >
            {/* Category Select */}
            <div className="space-y-2">
              <Label className="text-sm text-foreground">{t('bugReport.category')}</Label>
              <Select value={category} onValueChange={(v) => setCategory(v as BugCategory)}>
                <SelectTrigger className="bg-card/50 border-gold/20">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((cat) => (
                    <SelectItem key={cat} value={cat}>
                      <span className="flex items-center gap-2">
                        {categoryIcons[cat]}
                        {t(`bugReport.categories.${cat}`)}
                      </span>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Title Input */}
            <div className="space-y-2">
              <Label className="text-sm text-foreground">{t('bugReport.titleLabel')}</Label>
              <Input
                value={title}
                onChange={(e) => setTitle(e.target.value.slice(0, 100))}
                placeholder={t('bugReport.titlePlaceholder')}
                className="bg-card/50 border-gold/20"
                maxLength={100}
              />
              <p className="text-xs text-muted-foreground text-right">{title.length}/100</p>
            </div>

            {/* Description Textarea */}
            <div className="space-y-2">
              <Label className="text-sm text-foreground">{t('bugReport.descriptionLabel')}</Label>
              <Textarea
                value={description}
                onChange={(e) => setDescription(e.target.value.slice(0, 2000))}
                placeholder={t('bugReport.descriptionPlaceholder')}
                className="bg-card/50 border-gold/20 min-h-[100px] resize-none"
                maxLength={2000}
              />
              <p className="text-xs text-muted-foreground text-right">{description.length}/2000</p>
            </div>
          </motion.div>
        </ScrollArea>

        {/* Submit Button - sticky footer */}
        <div className="flex-shrink-0 pt-4 pb-[calc(env(safe-area-inset-bottom,0px)+0.5rem)]">
          <Button
            onClick={handleSubmit}
            disabled={isSubmitting || !title.trim() || !description.trim()}
            className="w-full bg-gold hover:bg-gold/90 text-background font-medium"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                {t('bugReport.sending')}
              </>
            ) : (
              <>
                <Send className="w-4 h-4 mr-2" />
                {t('bugReport.submit')}
              </>
            )}
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
