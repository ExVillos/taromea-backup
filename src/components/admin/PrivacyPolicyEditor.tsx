import { useState, useEffect } from 'react';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Save, Loader2 } from 'lucide-react';
import { useAppSettings } from '@/hooks/useAppSettings';
import { useLanguage, languageFlags } from '@/contexts/LanguageContext';

const LANGUAGES = ['pl', 'en', 'de', 'fr', 'es', 'it', 'pt', 'nl', 'ru', 'uk', 'sv', 'no'] as const;

const LANGUAGE_LABELS: Record<string, string> = {
  pl: 'Polski', en: 'English', de: 'Deutsch', fr: 'Français',
  es: 'Español', it: 'Italiano', pt: 'Português', nl: 'Nederlands',
  ru: 'Русский', uk: 'Українська', sv: 'Svenska', no: 'Norsk',
};

export function PrivacyPolicyEditor() {
  const { t } = useLanguage();
  const { settings, updateSetting, isLoading } = useAppSettings();
  const [activeLang, setActiveLang] = useState<string>('pl');
  const [texts, setTexts] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const loaded: Record<string, string> = {};
    LANGUAGES.forEach(lang => {
      loaded[lang] = settings[`privacy_policy_${lang}`] || '';
    });
    setTexts(loaded);
  }, [settings]);

  const handleSave = async () => {
    setSaving(true);
    await updateSetting(`privacy_policy_${activeLang}`, texts[activeLang] || '');
    setSaving(false);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-8">
        <Loader2 className="w-6 h-6 animate-spin text-gold" />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <Tabs value={activeLang} onValueChange={setActiveLang}>
        <TabsList className="flex flex-wrap h-auto gap-1 bg-transparent p-0">
          {LANGUAGES.map(lang => (
            <TabsTrigger
              key={lang}
              value={lang}
              className="text-xs px-2 py-1.5 data-[state=active]:bg-gold/20 data-[state=active]:text-gold border border-gold/10 rounded-lg"
            >
              {languageFlags[lang]} {LANGUAGE_LABELS[lang]}
            </TabsTrigger>
          ))}
        </TabsList>

        {LANGUAGES.map(lang => (
          <TabsContent key={lang} value={lang} className="mt-4">
            <Textarea
              value={texts[lang] || ''}
              onChange={(e) => setTexts(prev => ({ ...prev, [lang]: e.target.value }))}
              placeholder={t('admin.systemSettings.privacyPolicyPlaceholder')}
              className="min-h-[300px] bg-transparent border-gold/20 focus:border-gold/50 text-sm"
            />
          </TabsContent>
        ))}
      </Tabs>

      <Button
        onClick={handleSave}
        disabled={saving}
        variant="outline"
        className="border-gold/30"
      >
        {saving ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <Save className="w-4 h-4 mr-2" />}
        {t('admin.systemSettings.privacyPolicySave')}
      </Button>
    </div>
  );
}
