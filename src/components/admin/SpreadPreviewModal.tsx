import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { 
  CustomSpread, 
  CustomField,
  getSpreadDescriptionForLanguage, 
  getFieldLabelForLanguage,
  getFieldPlaceholderForLanguage 
} from '@/hooks/useCustomSpreads';
import { useState } from 'react';
import { cn } from '@/lib/utils';

interface SpreadPreviewModalProps {
  spread: CustomSpread | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const languages = [
  { code: 'pl', name: 'Polski' },
  { code: 'en', name: 'English' },
  { code: 'de', name: 'Deutsch' },
  { code: 'nl', name: 'Nederlands' },
  { code: 'ru', name: 'Русский' },
  { code: 'uk', name: 'Українська' },
  { code: 'pt', name: 'Português' },
  { code: 'it', name: 'Italiano' },
  { code: 'es', name: 'Español' },
  { code: 'fr', name: 'Français' },
  { code: 'sv', name: 'Svenska' },
  { code: 'no', name: 'Norsk' },
];

export function SpreadPreviewModal({ spread, open, onOpenChange }: SpreadPreviewModalProps) {
  const [previewLanguage, setPreviewLanguage] = useState('pl');

  if (!spread) return null;

  const description = getSpreadDescriptionForLanguage(spread, previewLanguage);
  const displayName = previewLanguage === 'en' && spread.name_en ? spread.name_en : spread.name;

  const getFieldLabel = (field: CustomField) => {
    return getFieldLabelForLanguage(field, previewLanguage);
  };

  const getFieldPlaceholder = (field: CustomField) => {
    return getFieldPlaceholderForLanguage(field, previewLanguage);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-card border-gold/20 max-w-lg max-h-[85vh]">
        <DialogHeader>
          <DialogTitle className="text-gold flex items-center justify-between">
            <span>Podgląd rozkładu</span>
            <Select value={previewLanguage} onValueChange={setPreviewLanguage}>
              <SelectTrigger className="w-32 h-8 text-xs bg-card/50 border-gold/20">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {languages.map((lang) => (
                  <SelectItem key={lang.code} value={lang.code}>
                    {lang.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </DialogTitle>
        </DialogHeader>

        <ScrollArea className="h-[calc(85vh-120px)] pr-4">
          <div className="space-y-6">
            {/* Header */}
            <div className="text-center space-y-2">
              <h2 className="text-xl font-display text-foreground">{displayName}</h2>
              <p className="text-sm text-muted-foreground">
                {spread.card_count} kart
              </p>
            </div>

            {/* Description */}
            {description ? (
              <div className="p-4 rounded-xl bg-cosmic/5 border border-cosmic/20">
                <p className="text-sm text-foreground/90 leading-relaxed whitespace-pre-wrap">
                  {description}
                </p>
              </div>
            ) : (
              <div className="p-4 rounded-xl bg-muted/20 border border-muted/30 text-center">
                <p className="text-xs text-muted-foreground italic">
                  Brak opisu w języku: {languages.find(l => l.code === previewLanguage)?.name}
                </p>
              </div>
            )}

            {/* Custom Fields Preview */}
            {spread.custom_fields && spread.custom_fields.length > 0 && (
              <div className="space-y-4">
                <h3 className="text-xs font-display text-muted-foreground uppercase tracking-wider">
                  Dodatkowe pola ({spread.custom_fields.length})
                </h3>
                
                <div className="space-y-3">
                  {spread.custom_fields.map((field) => (
                    <div key={field.id} className="space-y-1.5">
                      <Label className="text-sm flex items-center gap-1">
                        {getFieldLabel(field)}
                        {field.required && (
                          <span className="text-red-400 text-xs">*</span>
                        )}
                      </Label>
                      
                      {field.type === 'text' && (
                        <Input
                          disabled
                          placeholder={getFieldPlaceholder(field) || '...'}
                          className="bg-card/50 border-gold/20 opacity-70"
                        />
                      )}
                      
                      {field.type === 'textarea' && (
                        <Textarea
                          disabled
                          placeholder={getFieldPlaceholder(field) || '...'}
                          className="bg-card/50 border-gold/20 opacity-70 min-h-[80px]"
                        />
                      )}
                      
                      {field.type === 'select' && (
                        <Select disabled>
                          <SelectTrigger className="bg-card/50 border-gold/20 opacity-70">
                            <SelectValue placeholder={getFieldPlaceholder(field) || 'Wybierz...'} />
                          </SelectTrigger>
                          <SelectContent>
                            {field.options?.map((option, idx) => (
                              <SelectItem key={idx} value={option}>
                                {option}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      )}
                      
                      {field.type === 'checkbox' && (
                        <div className="flex items-center gap-2">
                          <Checkbox disabled />
                          <span className="text-sm text-muted-foreground">
                            {getFieldPlaceholder(field) || getFieldLabel(field)}
                          </span>
                        </div>
                      )}
                      
                      {field.type === 'date' && (
                        <Input
                          type="date"
                          disabled
                          className="bg-card/50 border-gold/20 opacity-70"
                        />
                      )}
                      
                      <p className="text-[0.625rem] text-muted-foreground/70 italic">
                        AI: {field.purpose}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Positions Preview */}
            <div className="space-y-4">
              <h3 className="text-xs font-display text-muted-foreground uppercase tracking-wider">
                Pozycje kart ({spread.positions.length})
              </h3>
              
              <div className="grid grid-cols-3 gap-3">
                {spread.positions.map((pos) => (
                  <div
                    key={pos.index}
                    className={cn(
                      "relative aspect-[2/3] rounded-lg border-2 border-dashed border-gold/30",
                      "flex flex-col items-center justify-center p-2 text-center",
                      "bg-gradient-to-b from-gold/5 to-transparent"
                    )}
                  >
                    <span className="absolute -top-2 -left-2 w-5 h-5 rounded-full bg-gold text-card text-xs flex items-center justify-center font-bold">
                      {pos.index}
                    </span>
                    <span className="text-xs font-medium text-foreground line-clamp-2">
                      {pos.title}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Metadata */}
            <div className="p-3 rounded-lg bg-muted/10 border border-muted/20 space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-muted-foreground">ID:</span>
                <span className="font-mono text-foreground/70">{spread.spread_id}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-muted-foreground">Kategoria:</span>
                <span className="text-foreground/70">{spread.category_id}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-muted-foreground">Status:</span>
                <span className={spread.is_active ? 'text-green-400' : 'text-muted-foreground'}>
                  {spread.is_active ? 'Aktywny' : 'Nieaktywny'}
                </span>
              </div>
              {spread.is_system && (
                <div className="flex justify-between text-xs">
                  <span className="text-muted-foreground">Typ:</span>
                  <span className="text-cosmic">Systemowy</span>
                </div>
              )}
            </div>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
