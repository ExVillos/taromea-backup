import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Sparkles, Loader2, ChevronDown, CheckCircle2, AlertCircle, AlertTriangle, Wand2, Languages, ClipboardCheck } from 'lucide-react';
import { useAIFieldsGenerator, ValidateFieldsResult } from '@/hooks/useAIFieldsGenerator';
import { CustomField } from '@/hooks/useCustomSpreads';
import { useLanguage } from '@/contexts/LanguageContext';

interface AIFieldsGeneratorButtonProps {
  spreadName?: string;
  spreadDescription?: string;
  existingFields: CustomField[];
  onFieldsGenerated: (fields: CustomField[]) => void;
  onFieldsReplaced?: (fields: CustomField[]) => void;
}

const fieldTypes: Record<string, string> = {
  text: 'Tekst (krótki)',
  textarea: 'Tekst (długi)',
  select: 'Lista wyboru',
  checkbox: 'Checkbox',
  date: 'Data'
};

export function AIFieldsGeneratorButton({
  spreadName,
  spreadDescription,
  existingFields,
  onFieldsGenerated,
  onFieldsReplaced
}: AIFieldsGeneratorButtonProps) {
  const { t } = useLanguage();
  const { generateFields, validateFields, enhanceFields, isGenerating } = useAIFieldsGenerator();
  
  const [showGenerateDialog, setShowGenerateDialog] = useState(false);
  const [showValidateDialog, setShowValidateDialog] = useState(false);
  const [showPreviewDialog, setShowPreviewDialog] = useState(false);
  
  const [description, setDescription] = useState('');
  const [fieldCount, setFieldCount] = useState('2-3');
  const [generatedFields, setGeneratedFields] = useState<CustomField[]>([]);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [validationResult, setValidationResult] = useState<ValidateFieldsResult | null>(null);

  const handleGenerate = async () => {
    const result = await generateFields({
      spreadName: spreadName || '',
      spreadDescription: spreadDescription || '',
      mode: 'generate',
      fieldCount,
      description
    });

    if (result) {
      setGeneratedFields(result.fields);
      setSuggestions(result.suggestions || []);
      setShowGenerateDialog(false);
      setShowPreviewDialog(true);
    }
  };

  const handleValidate = async () => {
    const result = await validateFields(existingFields);
    if (result) {
      setValidationResult(result);
      setShowValidateDialog(true);
    }
  };

  const handleEnhance = async () => {
    const result = await enhanceFields(existingFields, spreadName, spreadDescription);
    if (result && result.fields.length > 0 && onFieldsReplaced) {
      onFieldsReplaced(result.fields);
    }
  };

  const handleApplyGenerated = () => {
    onFieldsGenerated(generatedFields);
    setShowPreviewDialog(false);
    setGeneratedFields([]);
    setSuggestions([]);
    setDescription('');
  };

  const handleApplyValidatedFixes = () => {
    if (validationResult && onFieldsReplaced) {
      onFieldsReplaced(validationResult.fields);
      setShowValidateDialog(false);
      setValidationResult(null);
    }
  };

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            size="sm"
            className="h-7 text-xs text-cosmic hover:bg-cosmic/10"
            disabled={isGenerating}
          >
            {isGenerating ? (
              <>
                <Loader2 className="w-3 h-3 mr-1 animate-spin" />
                AI...
              </>
            ) : (
              <>
                <Sparkles className="w-3 h-3 mr-1" />
                AI
                <ChevronDown className="w-3 h-3 ml-1" />
              </>
            )}
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-48">
          <DropdownMenuItem onClick={() => setShowGenerateDialog(true)}>
            <Wand2 className="w-4 h-4 mr-2" />
            {t('admin.generateFieldsAI') || 'Generuj pola AI'}
          </DropdownMenuItem>
          {existingFields.length > 0 && (
            <>
              <DropdownMenuItem onClick={handleValidate}>
                <ClipboardCheck className="w-4 h-4 mr-2" />
                {t('admin.validateSchema') || 'Waliduj schemat'}
              </DropdownMenuItem>
              <DropdownMenuItem onClick={handleEnhance}>
                <Languages className="w-4 h-4 mr-2" />
                {t('admin.enhanceFields') || 'Uzupełnij tłumaczenia'}
              </DropdownMenuItem>
            </>
          )}
        </DropdownMenuContent>
      </DropdownMenu>

      {/* Generate Dialog */}
      <Dialog open={showGenerateDialog} onOpenChange={setShowGenerateDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Wand2 className="w-5 h-5 text-cosmic" />
              {t('admin.generateFieldsAI') || 'Generuj pola AI'}
            </DialogTitle>
            <DialogDescription>
              Opisz jakie informacje chcesz zbierać od użytkownika przed rozkładem
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            {spreadName && (
              <div className="text-sm text-muted-foreground">
                <span className="font-medium">Rozkład:</span> {spreadName}
              </div>
            )}

            <div className="space-y-2">
              <Label>{t('admin.describeSpread') || 'Opis'}</Label>
              <Textarea
                placeholder="Opisz rozkład i jakie informacje chciałbyś zbierać od użytkownika...

Np. Ten rozkład służy do analizy relacji. Chcę zbierać: imię partnera, datę związku, główne wyzwanie w relacji..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="min-h-[120px] bg-card/50 border-gold/20"
              />
            </div>

            <div className="space-y-2">
              <Label>{t('admin.fieldCount') || 'Liczba pól'}</Label>
              <Select value={fieldCount} onValueChange={setFieldCount}>
                <SelectTrigger className="bg-card/50 border-gold/20">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1-2">1-2 pola</SelectItem>
                  <SelectItem value="2-3">2-3 pola</SelectItem>
                  <SelectItem value="3-4">3-4 pola</SelectItem>
                  <SelectItem value="5+">5+ pól</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <DialogFooter>
            <Button variant="ghost" onClick={() => setShowGenerateDialog(false)}>
              Anuluj
            </Button>
            <Button
              variant="mystical"
              onClick={handleGenerate}
              disabled={isGenerating || !description.trim()}
            >
              {isGenerating ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  {t('admin.generating') || 'Generowanie...'}
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 mr-2" />
                  Generuj
                </>
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Preview Dialog */}
      <Dialog open={showPreviewDialog} onOpenChange={setShowPreviewDialog}>
        <DialogContent className="sm:max-w-lg max-h-[80vh]">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-green-500" />
              {t('admin.previewFields') || 'Podgląd pól'}
            </DialogTitle>
            <DialogDescription>
              Wygenerowano {generatedFields.length} pól. Sprawdź i zatwierdź.
            </DialogDescription>
          </DialogHeader>

          <ScrollArea className="max-h-[50vh] pr-4">
            <div className="space-y-3">
              {generatedFields.map((field, index) => (
                <div 
                  key={field.id || index}
                  className="p-3 rounded-lg border border-gold/20 bg-card/30 space-y-2"
                >
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-medium text-sm">{field.label}</span>
                    <Badge variant="secondary" className="text-[0.625rem]">
                      {fieldTypes[field.type] || field.type}
                    </Badge>
                    {field.required && (
                      <Badge variant="destructive" className="text-[0.625rem]">
                        Wymagane
                      </Badge>
                    )}
                  </div>
                  
                  {field.placeholder && (
                    <p className="text-xs text-muted-foreground italic">
                      "{field.placeholder}"
                    </p>
                  )}
                  
                  {field.options && field.options.length > 0 && (
                    <div className="flex gap-1 flex-wrap">
                      {field.options.map((opt, i) => (
                        <Badge key={i} variant="outline" className="text-[0.625rem]">
                          {opt}
                        </Badge>
                      ))}
                    </div>
                  )}
                  
                  {field.purpose && (
                    <p className="text-xs text-cosmic">
                      AI: {field.purpose}
                    </p>
                  )}

                  {field.labels && Object.keys(field.labels).length > 1 && (
                    <div className="flex gap-1 flex-wrap mt-1">
                      {Object.entries(field.labels)
                        .filter(([_, v]) => v)
                        .map(([lang]) => (
                          <span key={lang} className="text-[0.625rem] px-1 py-0.5 bg-gold/10 rounded">
                            {lang.toUpperCase()}
                          </span>
                        ))}
                    </div>
                  )}
                </div>
              ))}

              {suggestions.length > 0 && (
                <div className="p-3 rounded-lg border border-cosmic/20 bg-cosmic/5">
                  <p className="text-xs font-medium text-cosmic mb-2">💡 Sugestie AI:</p>
                  <ul className="text-xs text-muted-foreground space-y-1">
                    {suggestions.map((s, i) => (
                      <li key={i}>• {s}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </ScrollArea>

          <DialogFooter>
            <Button variant="ghost" onClick={() => setShowPreviewDialog(false)}>
              Anuluj
            </Button>
            <Button variant="mystical" onClick={handleApplyGenerated}>
              <CheckCircle2 className="w-4 h-4 mr-2" />
              {t('admin.applyFields') || 'Zatwierdź pola'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Validation Dialog */}
      <Dialog open={showValidateDialog} onOpenChange={setShowValidateDialog}>
        <DialogContent className="sm:max-w-lg max-h-[80vh]">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              {validationResult?.valid ? (
                <CheckCircle2 className="w-5 h-5 text-green-500" />
              ) : (
                <AlertCircle className="w-5 h-5 text-destructive" />
              )}
              Wynik walidacji
            </DialogTitle>
            <DialogDescription>
              {validationResult?.valid 
                ? 'Schemat jest poprawny' 
                : 'Znaleziono problemy do naprawienia'}
            </DialogDescription>
          </DialogHeader>

          <ScrollArea className="max-h-[50vh] pr-4">
            <div className="space-y-4">
              {validationResult?.errors && validationResult.errors.length > 0 && (
                <div className="space-y-2">
                  <p className="text-sm font-medium flex items-center gap-2 text-destructive">
                    <AlertCircle className="w-4 h-4" />
                    Błędy ({validationResult.errors.length})
                  </p>
                  <ul className="text-xs space-y-1 pl-6">
                    {validationResult.errors.map((e, i) => (
                      <li key={i} className="text-destructive">• {e}</li>
                    ))}
                  </ul>
                </div>
              )}

              {validationResult?.warnings && validationResult.warnings.length > 0 && (
                <div className="space-y-2">
                  <p className="text-sm font-medium flex items-center gap-2 text-yellow-500">
                    <AlertTriangle className="w-4 h-4" />
                    Ostrzeżenia ({validationResult.warnings.length})
                  </p>
                  <ul className="text-xs space-y-1 pl-6">
                    {validationResult.warnings.map((w, i) => (
                      <li key={i} className="text-yellow-500">• {w}</li>
                    ))}
                  </ul>
                </div>
              )}

              {validationResult?.suggestions && validationResult.suggestions.length > 0 && (
                <div className="space-y-2">
                  <p className="text-sm font-medium flex items-center gap-2 text-cosmic">
                    <Sparkles className="w-4 h-4" />
                    Sugestie ({validationResult.suggestions.length})
                  </p>
                  <ul className="text-xs space-y-1 pl-6">
                    {validationResult.suggestions.map((s, i) => (
                      <li key={i} className="text-muted-foreground">• {s}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </ScrollArea>

          <DialogFooter>
            <Button variant="ghost" onClick={() => setShowValidateDialog(false)}>
              Zamknij
            </Button>
            {!validationResult?.valid && onFieldsReplaced && (
              <Button variant="mystical" onClick={handleApplyValidatedFixes}>
                <CheckCircle2 className="w-4 h-4 mr-2" />
                Zastosuj poprawki
              </Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
