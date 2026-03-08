import { FileText } from 'lucide-react';
import type { Language } from '@/contexts/LanguageContext';

const languageLabels: Record<Language, string> = {
  pl: '🇵🇱 Polski',
  en: '🇬🇧 English',
  de: '🇩🇪 Deutsch',
  nl: '🇳🇱 Nederlands',
  ru: '🇷🇺 Русский',
  uk: '🇺🇦 Українська',
  pt: '🇵🇹 Português',
  it: '🇮🇹 Italiano',
  es: '🇪🇸 Español',
  fr: '🇫🇷 Français',
  sv: '🇸🇪 Svenska',
  no: '🇳🇴 Norsk',
};

interface LegalContentSectionProps {
  content: string | null;
  language: Language;
  emptyMessage: string;
}

export function LegalContentSection({ content, language, emptyMessage }: LegalContentSectionProps) {
  return (
    <div>
      <h3 className="text-sm font-semibold text-muted-foreground mb-2">
        {languageLabels[language] || language}
      </h3>
      {content ? (
        <div className="p-4 rounded-xl bg-card/50 border border-gold/10">
          <p className="text-sm text-foreground whitespace-pre-wrap leading-relaxed">
            {content}
          </p>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-8 text-center">
          <FileText className="w-8 h-8 text-muted-foreground/30 mb-2" />
          <p className="text-xs text-muted-foreground">{emptyMessage}</p>
        </div>
      )}
    </div>
  );
}
