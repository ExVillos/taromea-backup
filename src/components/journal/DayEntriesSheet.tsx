import { memo } from 'react';
import { Locale, format } from 'date-fns';
import { pl, enUS, de, ru, uk, es, fr, it, pt, nl, sv, nb } from 'date-fns/locale';
import { motion } from 'framer-motion';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Sun, Layers, MessageCircle, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { JournalEntry } from '@/types/journal';
import { useLanguage, Language } from '@/contexts/LanguageContext';
import { getTranslatedSpreadName } from '@/utils/journalTranslation';

interface DayEntriesSheetProps {
  date: Date | null;
  entries: JournalEntry[];
  onClose: () => void;
  onSelectEntry: (entry: JournalEntry) => void;
}

const localeMap: Record<Language, Locale> = {
  pl, en: enUS, de, ru, uk, es, fr, it, pt, nl, sv, no: nb
};

// Locale string map for toLocaleTimeString
const localeStringMap: Record<Language, string> = {
  pl: 'pl-PL', en: 'en-US', de: 'de-DE', ru: 'ru-RU', uk: 'uk-UA',
  es: 'es-ES', fr: 'fr-FR', it: 'it-IT', pt: 'pt-PT', nl: 'nl-NL',
  sv: 'sv-SE', no: 'nb-NO'
};

function DayEntriesSheetComponent({ date, entries, onClose, onSelectEntry }: DayEntriesSheetProps) {
  const { t, language } = useLanguage();

  const formatTime = (d: Date) => {
    return d.toLocaleTimeString(localeStringMap[language] || 'en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getEntryIcon = (entry: JournalEntry) => {
    if (entry.type === 'card-of-day') {
      return <Sun className="w-4 h-4 text-gold" />;
    }
    if (entry.type === 'conversation') {
      return <MessageCircle className="w-4 h-4 text-cosmic-light" />;
    }
    return <Layers className="w-4 h-4 text-mystic-light" />;
  };

  const getEntryLabel = (entry: JournalEntry) => {
    if (entry.type === 'card-of-day') return t('journal.cardOfDay');
    if (entry.type === 'conversation') return t('journal.conversations');
    return t('journal.spreads');
  };

  if (!date) return null;

  return (
    <Sheet open={!!date} onOpenChange={onClose}>
      <SheetContent 
        side="bottom" 
        className="h-[60vh] bg-card border-gold/20 rounded-t-2xl flex flex-col p-0"
      >
        <SheetHeader className="px-6 pt-6 pb-4 border-b border-gold/10">
          <SheetTitle className="font-display text-gold flex items-center gap-2">
            <span className="text-2xl">📅</span>
            {format(date, 'd MMMM yyyy', { locale: localeMap[language] })}
          </SheetTitle>
          <p className="text-sm text-muted-foreground">
            {entries.length} {entries.length === 1 
              ? t('journal.entry')
              : t('journal.entriesCount')
            }
          </p>
        </SheetHeader>

        <ScrollArea className="flex-1 px-6 py-4">
          <div className="space-y-3">
            {entries.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-muted-foreground">{t('journal.noEntriesOnDay')}</p>
              </div>
            ) : (
              entries
                .sort((a, b) => b.date.getTime() - a.date.getTime())
                .map((entry, index) => (
                  <motion.div
                    key={entry.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    onClick={() => onSelectEntry(entry)}
                    className={cn(
                      'relative rounded-xl cursor-pointer',
                      'bg-card/50 backdrop-blur-sm',
                      'border border-gold/10 hover:border-gold/30',
                      'p-4',
                      'transition-all duration-300',
                      'hover:bg-card/80',
                      'group'
                    )}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          {getEntryIcon(entry)}
                          <p className="text-xs text-muted-foreground">
                            {formatTime(entry.date)}
                          </p>
                          <span className={cn(
                            'text-[0.625rem] px-2 py-0.5 rounded-full',
                            entry.type === 'card-of-day' && 'bg-gold/20 text-gold',
                            entry.type === 'conversation' && 'bg-cosmic/20 text-cosmic-light',
                            (!entry.type || entry.type === 'spread') && 'bg-mystic/20 text-mystic-light'
                          )}>
                            {getEntryLabel(entry)}
                          </span>
                        </div>
                        <h4 className="font-display text-foreground group-hover:text-gold transition-colors">
                          {getTranslatedSpreadName(entry, language, t)}
                        </h4>
                        {entry.question && (
                          <p className="text-sm text-muted-foreground mt-1 line-clamp-1">
                            {entry.question}
                          </p>
                        )}
                      </div>
                      <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-gold transition-colors" />
                    </div>
                  </motion.div>
                ))
            )}
          </div>
        </ScrollArea>
      </SheetContent>
    </Sheet>
  );
}

export const DayEntriesSheet = memo(DayEntriesSheetComponent);
