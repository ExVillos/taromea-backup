import { useState } from 'react';
import { motion } from 'framer-motion';
import { Loader2, FileText, Copy, Check, Layers } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { CustomSpread, CustomField } from '@/hooks/useCustomSpreads';
import { spreadCategories } from '@/data/spreads';
import { cn } from '@/lib/utils';

interface CreateFromTemplateModalProps {
  template: CustomSpread | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCreateFromTemplate: (templateId: string, customizations: {
    name: string;
    name_en?: string;
    categoryId?: string;
    customFields?: CustomField[];
  }) => Promise<CustomSpread | null>;
}

export function CreateFromTemplateModal({
  template,
  open,
  onOpenChange,
  onCreateFromTemplate
}: CreateFromTemplateModalProps) {
  const [name, setName] = useState('');
  const [nameEn, setNameEn] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [copyPositions, setCopyPositions] = useState(true);
  const [copyCustomFields, setCopyCustomFields] = useState(true);
  const [copyDescriptions, setCopyDescriptions] = useState(true);
  const [isCreating, setIsCreating] = useState(false);

  // Reset form when template changes
  const handleOpenChange = (isOpen: boolean) => {
    if (isOpen && template) {
      setName(`${template.name} - Kopia`);
      setNameEn(template.name_en ? `${template.name_en} - Copy` : '');
      setCategoryId(template.category_id);
      setCopyPositions(true);
      setCopyCustomFields(true);
      setCopyDescriptions(true);
    }
    onOpenChange(isOpen);
  };

  const handleCreate = async () => {
    if (!template || !name) return;
    
    setIsCreating(true);
    try {
      await onCreateFromTemplate(template.id, {
        name,
        name_en: nameEn || undefined,
        categoryId: categoryId !== template.category_id ? categoryId : undefined,
        customFields: copyCustomFields ? template.custom_fields : []
      });
      onOpenChange(false);
    } finally {
      setIsCreating(false);
    }
  };

  if (!template) return null;

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="bg-card border-gold/20 max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-foreground">
            <Copy className="w-5 h-5 text-gold" />
            Utwórz z szablonu
          </DialogTitle>
          <DialogDescription>
            Tworzysz nowy rozkład na bazie: <span className="text-gold font-medium">{template.name}</span>
          </DialogDescription>
        </DialogHeader>

        <ScrollArea className="max-h-[60vh]">
          <div className="space-y-4 p-1">
            {/* New name */}
            <div className="space-y-2">
              <label className="text-xs font-display text-muted-foreground uppercase tracking-wider">
                Nazwa nowego rozkładu
              </label>
              <Input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Nazwa rozkładu"
                className="bg-card/50 border-gold/20 focus:border-gold/50"
              />
            </div>

            {/* English name */}
            <div className="space-y-2">
              <label className="text-xs font-display text-muted-foreground uppercase tracking-wider">
                Nazwa (angielska)
              </label>
              <Input
                value={nameEn}
                onChange={(e) => setNameEn(e.target.value)}
                placeholder="Spread name (English)"
                className="bg-card/50 border-gold/20 focus:border-gold/50"
              />
            </div>

            {/* Category */}
            <div className="space-y-2">
              <label className="text-xs font-display text-muted-foreground uppercase tracking-wider">
                Kategoria
              </label>
              <Select value={categoryId} onValueChange={setCategoryId}>
                <SelectTrigger className="bg-card/50 border-gold/20">
                  <SelectValue placeholder="Wybierz kategorię" />
                </SelectTrigger>
                <SelectContent>
                  {spreadCategories.map((cat) => (
                    <SelectItem key={cat.id} value={cat.id}>
                      {cat.icon} {cat.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Copy options */}
            <div className="space-y-3 pt-2">
              <label className="text-xs font-display text-muted-foreground uppercase tracking-wider">
                Co skopiować z szablonu
              </label>
              
              <motion.div 
                className={cn(
                  'flex items-center gap-3 p-3 rounded-xl border',
                  copyPositions ? 'border-gold/30 bg-gold/5' : 'border-gold/10 bg-card/30'
                )}
                whileTap={{ scale: 0.98 }}
              >
                <Checkbox
                  id="copyPositions"
                  checked={copyPositions}
                  onCheckedChange={(checked) => setCopyPositions(!!checked)}
                  className="border-gold/30 data-[state=checked]:bg-gold data-[state=checked]:border-gold"
                />
                <label htmlFor="copyPositions" className="flex-1 cursor-pointer">
                  <div className="flex items-center gap-2">
                    <Layers className="w-4 h-4 text-gold" />
                    <span className="text-sm">Pozycje kart</span>
                    <span className="text-xs text-muted-foreground">({template.card_count} pozycji)</span>
                  </div>
                </label>
                {copyPositions && <Check className="w-4 h-4 text-gold" />}
              </motion.div>

              <motion.div 
                className={cn(
                  'flex items-center gap-3 p-3 rounded-xl border',
                  copyCustomFields ? 'border-gold/30 bg-gold/5' : 'border-gold/10 bg-card/30'
                )}
                whileTap={{ scale: 0.98 }}
              >
                <Checkbox
                  id="copyCustomFields"
                  checked={copyCustomFields}
                  onCheckedChange={(checked) => setCopyCustomFields(!!checked)}
                  className="border-gold/30 data-[state=checked]:bg-gold data-[state=checked]:border-gold"
                />
                <label htmlFor="copyCustomFields" className="flex-1 cursor-pointer">
                  <div className="flex items-center gap-2">
                    <FileText className="w-4 h-4 text-gold" />
                    <span className="text-sm">Pola niestandardowe</span>
                    <span className="text-xs text-muted-foreground">
                      ({template.custom_fields?.length || 0} pól)
                    </span>
                  </div>
                </label>
                {copyCustomFields && <Check className="w-4 h-4 text-gold" />}
              </motion.div>

              <motion.div 
                className={cn(
                  'flex items-center gap-3 p-3 rounded-xl border',
                  copyDescriptions ? 'border-gold/30 bg-gold/5' : 'border-gold/10 bg-card/30'
                )}
                whileTap={{ scale: 0.98 }}
              >
                <Checkbox
                  id="copyDescriptions"
                  checked={copyDescriptions}
                  onCheckedChange={(checked) => setCopyDescriptions(!!checked)}
                  className="border-gold/30 data-[state=checked]:bg-gold data-[state=checked]:border-gold"
                />
                <label htmlFor="copyDescriptions" className="flex-1 cursor-pointer">
                  <div className="flex items-center gap-2">
                    <FileText className="w-4 h-4 text-gold" />
                    <span className="text-sm">Opisy wielojęzyczne</span>
                    <span className="text-xs text-muted-foreground">(12 języków)</span>
                  </div>
                </label>
                {copyDescriptions && <Check className="w-4 h-4 text-gold" />}
              </motion.div>
            </div>

            {/* Template preview */}
            <div className="space-y-2 pt-2">
              <label className="text-xs font-display text-muted-foreground uppercase tracking-wider">
                Podgląd pozycji szablonu
              </label>
              <div className="rounded-xl border border-gold/10 bg-card/30 p-3 space-y-1">
                {template.positions.map((pos, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-sm">
                    <span className="w-5 h-5 rounded-full bg-gold/20 text-gold text-[0.625rem] flex items-center justify-center shrink-0">
                      {pos.index}
                    </span>
                    <span className="text-muted-foreground">{pos.title}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </ScrollArea>

        <DialogFooter className="gap-2">
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
            className="border-gold/20"
          >
            Anuluj
          </Button>
          <Button
            variant="mystical"
            onClick={handleCreate}
            disabled={!name || isCreating}
          >
            {isCreating ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Tworzenie...
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 mr-2" />
                Utwórz rozkład
              </>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
