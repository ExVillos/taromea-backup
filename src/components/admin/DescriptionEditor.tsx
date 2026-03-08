import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';
import { AITranslateButton } from './AITranslateButton';

export interface DescriptionTranslations {
  pl: string;
  en: string;
  de: string;
  nl: string;
  ru: string;
  uk: string;
  pt: string;
  it: string;
  es: string;
  fr: string;
  sv: string;
  no: string;
}

interface DescriptionEditorProps {
  descriptions: DescriptionTranslations;
  onChange: (descriptions: DescriptionTranslations) => void;
  spreadName?: string;
  onNameTranslated?: (translatedName: string) => void;
}

const languageLabels: Record<keyof DescriptionTranslations, { flag: string; name: string }> = {
  pl: { flag: '🇵🇱', name: 'Polski' },
  en: { flag: '🇬🇧', name: 'English' },
  de: { flag: '🇩🇪', name: 'Deutsch' },
  nl: { flag: '🇳🇱', name: 'Nederlands' },
  ru: { flag: '🇷🇺', name: 'Русский' },
  uk: { flag: '🇺🇦', name: 'Українська' },
  pt: { flag: '🇵🇹', name: 'Português' },
  it: { flag: '🇮🇹', name: 'Italiano' },
  es: { flag: '🇪🇸', name: 'Español' },
  fr: { flag: '🇫🇷', name: 'Français' },
  sv: { flag: '🇸🇪', name: 'Svenska' },
  no: { flag: '🇳🇴', name: 'Norsk' },
};

export function DescriptionEditor({ 
  descriptions, 
  onChange, 
  spreadName,
  onNameTranslated 
}: DescriptionEditorProps) {
  const handleChange = (lang: keyof DescriptionTranslations, value: string) => {
    onChange({
      ...descriptions,
      [lang]: value
    });
  };

  const handleTranslated = (newDescriptions: DescriptionTranslations, translatedName?: string) => {
    onChange(newDescriptions);
    if (translatedName && onNameTranslated) {
      onNameTranslated(translatedName);
    }
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="text-xs font-display text-muted-foreground uppercase tracking-wider">
          Opisy wielojęzyczne
        </label>
        <AITranslateButton
          spreadName={spreadName}
          descriptions={descriptions}
          onTranslated={handleTranslated}
          sourceLanguage="pl"
        />
      </div>
      <Tabs defaultValue="pl" className="w-full">
        <TabsList className="flex flex-wrap h-auto gap-1 bg-card/50 p-1">
          {(Object.keys(languageLabels) as Array<keyof DescriptionTranslations>).map((lang) => (
            <TabsTrigger
              key={lang}
              value={lang}
              className="text-xs px-2 py-1 data-[state=active]:bg-gold/20 data-[state=active]:text-gold"
            >
              {languageLabels[lang].flag}
            </TabsTrigger>
          ))}
        </TabsList>
        {(Object.keys(languageLabels) as Array<keyof DescriptionTranslations>).map((lang) => (
          <TabsContent key={lang} value={lang} className="mt-3">
            <div className="space-y-1">
              <span className="text-xs text-muted-foreground">
                {languageLabels[lang].flag} {languageLabels[lang].name}
              </span>
              <Textarea
                value={descriptions[lang]}
                onChange={(e) => handleChange(lang, e.target.value)}
                placeholder={`Opis rozkładu w języku ${languageLabels[lang].name}`}
                className="bg-card/50 border-gold/20 focus:border-gold/50 min-h-[100px] text-sm"
              />
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
