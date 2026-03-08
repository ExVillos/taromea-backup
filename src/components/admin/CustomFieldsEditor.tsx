import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Plus, Trash2, GripVertical, ChevronDown, ChevronUp, Globe, Sparkles, Loader2 } from 'lucide-react';
import { CustomField, CustomFieldLabels } from '@/hooks/useCustomSpreads';
import { cn } from '@/lib/utils';
import { useAITranslation } from '@/hooks/useAITranslation';
import { AIFieldsGeneratorButton } from './AIFieldsGeneratorButton';

interface CustomFieldsEditorProps {
  fields: CustomField[];
  onChange: (fields: CustomField[]) => void;
  spreadName?: string;
  spreadDescription?: string;
}

const fieldTypes = [
  { value: 'text', label: 'Tekst (krótki)' },
  { value: 'textarea', label: 'Tekst (długi)' },
  { value: 'select', label: 'Lista wyboru' },
  { value: 'checkbox', label: 'Checkbox' },
  { value: 'date', label: 'Data' },
] as const;

const languageConfig: Array<{ code: keyof CustomFieldLabels; flag: string; name: string }> = [
  { code: 'pl', flag: '🇵🇱', name: 'Polski' },
  { code: 'en', flag: '🇬🇧', name: 'English' },
  { code: 'de', flag: '🇩🇪', name: 'Deutsch' },
  { code: 'nl', flag: '🇳🇱', name: 'Nederlands' },
  { code: 'ru', flag: '🇷🇺', name: 'Русский' },
  { code: 'uk', flag: '🇺🇦', name: 'Українська' },
  { code: 'pt', flag: '🇵🇹', name: 'Português' },
  { code: 'it', flag: '🇮🇹', name: 'Italiano' },
  { code: 'es', flag: '🇪🇸', name: 'Español' },
  { code: 'fr', flag: '🇫🇷', name: 'Français' },
  { code: 'sv', flag: '🇸🇪', name: 'Svenska' },
  { code: 'no', flag: '🇳🇴', name: 'Norsk' },
];

const emptyLabels: CustomFieldLabels = {
  pl: '', en: '', de: '', nl: '', ru: '', uk: '', pt: '', it: '', es: '', fr: '', sv: '', no: ''
};

export function CustomFieldsEditor({ fields, onChange, spreadName, spreadDescription }: CustomFieldsEditorProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [activeLanguageTab, setActiveLanguageTab] = useState<keyof CustomFieldLabels>('pl');
  const { translateField, isTranslating } = useAITranslation();
  const [translatingFieldId, setTranslatingFieldId] = useState<string | null>(null);

  const handleFieldsGenerated = (newFields: CustomField[]) => {
    onChange([...fields, ...newFields]);
  };

  const handleFieldsReplaced = (newFields: CustomField[]) => {
    onChange(newFields);
  };

  const handleTranslateLabels = async (fieldId: string) => {
    const field = fields.find(f => f.id === fieldId);
    if (!field) return;

    const sourceLabel = field.labels?.pl || field.label || '';
    const sourcePlaceholder = field.placeholders?.pl || field.placeholder || '';

    if (!sourceLabel.trim()) return;

    setTranslatingFieldId(fieldId);
    try {
      const result = await translateField({
        label: sourceLabel,
        placeholder: sourcePlaceholder || undefined,
        sourceLanguage: 'pl'
      });

      if (result) {
        const newLabels: CustomFieldLabels = { ...emptyLabels, ...field.labels };
        const newPlaceholders: CustomFieldLabels = { ...emptyLabels, ...field.placeholders };

        for (const [lang, label] of Object.entries(result)) {
          if (lang !== 'pl') {
            newLabels[lang as keyof CustomFieldLabels] = label;
          }
        }

        // Handle placeholders if they were translated (they come back as 'description')
        handleUpdateField(fieldId, {
          labels: newLabels,
          label_en: newLabels.en || field.label_en
        });
      }
    } finally {
      setTranslatingFieldId(null);
    }
  };
  const handleAddField = () => {
    const newField: CustomField = {
      id: `field_${Date.now()}`,
      type: 'text',
      label: 'Nowe pole',
      label_en: 'New field',
      labels: { pl: 'Nowe pole', en: 'New field' },
      placeholder: '',
      placeholders: { pl: '', en: '' },
      required: false,
      options: [],
      purpose: 'Dodatkowy kontekst dla interpretacji',
    };
    onChange([...fields, newField]);
    setExpandedId(newField.id);
  };

  const handleRemoveField = (id: string) => {
    onChange(fields.filter(f => f.id !== id));
    if (expandedId === id) setExpandedId(null);
  };

  const handleUpdateField = (id: string, updates: Partial<CustomField>) => {
    onChange(fields.map(f => f.id === id ? { ...f, ...updates } : f));
  };

  const handleMoveField = (id: string, direction: 'up' | 'down') => {
    const index = fields.findIndex(f => f.id === id);
    if (index === -1) return;
    
    const newIndex = direction === 'up' ? index - 1 : index + 1;
    if (newIndex < 0 || newIndex >= fields.length) return;
    
    const newFields = [...fields];
    [newFields[index], newFields[newIndex]] = [newFields[newIndex], newFields[index]];
    onChange(newFields);
  };

  const handleOptionsChange = (id: string, optionsText: string) => {
    const options = optionsText.split('\n').filter(o => o.trim());
    handleUpdateField(id, { options });
  };

  const handleLabelChange = (id: string, lang: keyof CustomFieldLabels, value: string) => {
    const field = fields.find(f => f.id === id);
    if (!field) return;

    const currentLabels = field.labels || { ...emptyLabels };
    const newLabels = { ...currentLabels, [lang]: value };

    // Also update legacy fields for backward compatibility
    const updates: Partial<CustomField> = { labels: newLabels };
    if (lang === 'pl') {
      updates.label = value;
    } else if (lang === 'en') {
      updates.label_en = value;
    }

    handleUpdateField(id, updates);
  };

  const handlePlaceholderChange = (id: string, lang: keyof CustomFieldLabels, value: string) => {
    const field = fields.find(f => f.id === id);
    if (!field) return;

    const currentPlaceholders = field.placeholders || { ...emptyLabels };
    const newPlaceholders = { ...currentPlaceholders, [lang]: value };

    // Also update legacy placeholder for backward compatibility
    const updates: Partial<CustomField> = { placeholders: newPlaceholders };
    if (lang === 'pl') {
      updates.placeholder = value;
    }

    handleUpdateField(id, updates);
  };

  const getFilledLanguagesCount = (field: CustomField) => {
    if (!field.labels) return field.label_en ? 2 : 1;
    return Object.values(field.labels).filter(v => v && v.trim()).length;
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <label className="text-xs font-display text-muted-foreground uppercase tracking-wider">
          Dodatkowe pola ({fields.length})
        </label>
        <div className="flex gap-1">
          <Button
            onClick={handleAddField}
            variant="ghost"
            size="sm"
            className="h-7 text-xs text-gold hover:bg-gold/10"
          >
            <Plus className="w-3 h-3 mr-1" />
            Dodaj pole
          </Button>
          <AIFieldsGeneratorButton
            spreadName={spreadName}
            spreadDescription={spreadDescription}
            existingFields={fields}
            onFieldsGenerated={handleFieldsGenerated}
            onFieldsReplaced={handleFieldsReplaced}
          />
        </div>
      </div>

      <AnimatePresence mode="popLayout">
        {fields.map((field, index) => (
          <motion.div
            key={field.id}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="rounded-xl bg-card/50 border border-gold/10 overflow-hidden"
          >
            {/* Header */}
            <div
              className="flex items-center gap-2 p-3 cursor-pointer hover:bg-gold/5"
              onClick={() => setExpandedId(expandedId === field.id ? null : field.id)}
            >
              <GripVertical className="w-4 h-4 text-muted-foreground" />
              
              <div className="flex flex-col gap-0.5">
                <Button
                  onClick={(e) => { e.stopPropagation(); handleMoveField(field.id, 'up'); }}
                  variant="ghost"
                  size="sm"
                  className="h-4 w-4 p-0"
                  disabled={index === 0}
                >
                  <ChevronUp className="w-3 h-3 text-muted-foreground" />
                </Button>
                <Button
                  onClick={(e) => { e.stopPropagation(); handleMoveField(field.id, 'down'); }}
                  variant="ghost"
                  size="sm"
                  className="h-4 w-4 p-0"
                  disabled={index === fields.length - 1}
                >
                  <ChevronDown className="w-3 h-3 text-muted-foreground" />
                </Button>
              </div>

              <div className="flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-sm font-medium">{field.label}</span>
                  <span className="text-[0.625rem] px-1.5 py-0.5 bg-cosmic/20 text-cosmic rounded">
                    {fieldTypes.find(t => t.value === field.type)?.label || field.type}
                  </span>
                  {field.required && (
                    <span className="text-[0.625rem] px-1.5 py-0.5 bg-red-500/20 text-red-400 rounded">
                      Wymagane
                    </span>
                  )}
                  <span className="text-[0.625rem] px-1.5 py-0.5 bg-gold/20 text-gold rounded flex items-center gap-0.5">
                    <Globe className="w-2.5 h-2.5" />
                    {getFilledLanguagesCount(field)}/12
                  </span>
                </div>
              </div>

              <Button
                onClick={(e) => { e.stopPropagation(); handleRemoveField(field.id); }}
                variant="ghost"
                size="sm"
                className="h-7 w-7 p-0 text-red-400 hover:bg-red-500/10"
              >
                <Trash2 className="w-3 h-3" />
              </Button>
              
              <ChevronDown className={cn(
                "w-4 h-4 text-muted-foreground transition-transform",
                expandedId === field.id && "rotate-180"
              )} />
            </div>

            {/* Expanded content */}
            <AnimatePresence>
              {expandedId === field.id && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="border-t border-gold/10"
                >
                  <div className="p-4 space-y-4">
                    {/* Type */}
                    <div className="space-y-1">
                      <Label className="text-xs">Typ pola</Label>
                      <Select
                        value={field.type}
                        onValueChange={(value) => handleUpdateField(field.id, { type: value as CustomField['type'] })}
                      >
                        <SelectTrigger className="bg-card/50 border-gold/20">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {fieldTypes.map(type => (
                            <SelectItem key={type.value} value={type.value}>
                              {type.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Multi-language Labels */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <Label className="text-xs flex items-center gap-1">
                          <Globe className="w-3 h-3" />
                          Etykiety wielojęzyczne
                        </Label>
                        <Button
                          onClick={(e) => { e.stopPropagation(); handleTranslateLabels(field.id); }}
                          variant="ghost"
                          size="sm"
                          disabled={isTranslating && translatingFieldId === field.id}
                          className="h-6 text-[0.625rem] text-gold hover:bg-gold/10"
                        >
                          {isTranslating && translatingFieldId === field.id ? (
                            <>
                              <Loader2 className="w-3 h-3 mr-1 animate-spin" />
                              AI...
                            </>
                          ) : (
                            <>
                              <Sparkles className="w-3 h-3 mr-1" />
                              AI
                            </>
                          )}
                        </Button>
                      </div>
                      <Tabs 
                        value={activeLanguageTab} 
                        onValueChange={(v) => setActiveLanguageTab(v as keyof CustomFieldLabels)}
                        className="w-full"
                      >
                        <TabsList className="flex flex-wrap h-auto gap-1 bg-card/30 p-1">
                          {languageConfig.map((lang) => {
                            const hasValue = field.labels?.[lang.code] || 
                              (lang.code === 'pl' && field.label) || 
                              (lang.code === 'en' && field.label_en);
                            return (
                              <TabsTrigger
                                key={lang.code}
                                value={lang.code}
                                className={cn(
                                  "text-xs px-2 py-1 data-[state=active]:bg-gold/20 data-[state=active]:text-gold",
                                  hasValue && "ring-1 ring-green-500/30"
                                )}
                              >
                                {lang.flag}
                              </TabsTrigger>
                            );
                          })}
                        </TabsList>
                        
                        {languageConfig.map((lang) => (
                          <TabsContent key={lang.code} value={lang.code} className="mt-2 space-y-3">
                            <div className="space-y-1">
                               <span className="text-[0.625rem] text-muted-foreground">
                                {lang.flag} {lang.name} - Etykieta
                              </span>
                              <Input
                                value={
                                  field.labels?.[lang.code] || 
                                  (lang.code === 'pl' ? field.label : '') ||
                                  (lang.code === 'en' ? field.label_en || '' : '')
                                }
                                onChange={(e) => handleLabelChange(field.id, lang.code, e.target.value)}
                                className="bg-card/50 border-gold/20 text-sm"
                                placeholder={`Etykieta w języku ${lang.name}`}
                              />
                            </div>
                            <div className="space-y-1">
                              <span className="text-[0.625rem] text-muted-foreground">
                                {lang.flag} {lang.name} - Placeholder
                              </span>
                              <Input
                                value={
                                  field.placeholders?.[lang.code] || 
                                  (lang.code === 'pl' ? field.placeholder || '' : '')
                                }
                                onChange={(e) => handlePlaceholderChange(field.id, lang.code, e.target.value)}
                                className="bg-card/50 border-gold/20 text-sm"
                                placeholder={`Placeholder w języku ${lang.name}`}
                              />
                            </div>
                          </TabsContent>
                        ))}
                      </Tabs>
                    </div>

                    {/* Options (for select type) */}
                    {field.type === 'select' && (
                      <div className="space-y-1">
                        <Label className="text-xs">Opcje (każda w nowej linii)</Label>
                        <Textarea
                          value={field.options?.join('\n') || ''}
                          onChange={(e) => handleOptionsChange(field.id, e.target.value)}
                          className="bg-card/50 border-gold/20 min-h-[80px]"
                          placeholder="Opcja 1&#10;Opcja 2&#10;Opcja 3"
                        />
                      </div>
                    )}

                    {/* Required */}
                    <div className="flex items-center gap-2">
                      <Switch
                        id={`required-${field.id}`}
                        checked={field.required}
                        onCheckedChange={(checked) => handleUpdateField(field.id, { required: checked })}
                      />
                      <Label htmlFor={`required-${field.id}`} className="text-xs">
                        Pole wymagane
                      </Label>
                    </div>

                    {/* Purpose for AI */}
                    <div className="space-y-1">
                      <Label className="text-xs">Przeznaczenie (dla AI)</Label>
                      <Textarea
                        value={field.purpose}
                        onChange={(e) => handleUpdateField(field.id, { purpose: e.target.value })}
                        className="bg-card/50 border-gold/20 min-h-[60px]"
                        placeholder="Opis dla Mentora AI - jak ma wykorzystać to pole w interpretacji"
                      />
                      <p className="text-[0.625rem] text-muted-foreground">
                        Opisz, jak Mentor AI powinien wykorzystać wartość tego pola w interpretacji
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </AnimatePresence>

      {fields.length === 0 && (
        <div className="text-center py-6 text-muted-foreground text-sm">
          <p>Brak dodatkowych pól.</p>
          <p className="text-xs mt-1">
            Dodaj pola, aby użytkownicy mogli wprowadzić dodatkowy kontekst dla interpretacji.
          </p>
        </div>
      )}
    </div>
  );
}
