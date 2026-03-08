import { Language } from '@/contexts/LanguageContext';
import { getGuideTranslation } from '@/data/guideTranslations';
import { JournalEntry } from '@/types/journal';

/**
 * Returns a dynamically translated spread name for a journal entry.
 * - card-of-day: uses cardOfDay.title translation
 * - conversation: uses journal.conversationWith + translated mentor name
 * - other: returns the original spreadName
 */
export function getTranslatedSpreadName(
  entry: JournalEntry,
  language: Language,
  t: (key: string) => string
): string {
  if (entry.type === 'card-of-day') {
    return t('cardOfDay.title');
  }

  if (entry.type === 'conversation' && entry.mentorId) {
    const mentorTranslation = getGuideTranslation(entry.mentorId, language);
    const mentorName = mentorTranslation?.name || entry.spreadName.replace(/^(Rozmowa z|Conversation with)\s*/i, '');
    return `${t('journal.conversationWith')} ${mentorName}`;
  }

  return entry.spreadName;
}
