import { motion } from 'framer-motion';
import { User, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';
import { censorProfanity } from '@/lib/profanityFilter';
import { TarotCard } from '@/components/TarotCard';
import { ConversationData, ConversationCard } from '@/types/journal';
import { getCardById } from '@/data/tarotCards';
import { guides } from '@/data/guides';
import { getGuideTranslation } from '@/data/guideTranslations';
import { getFullCardTranslation } from '@/data/cardTranslations';
import { useLanguage } from '@/contexts/LanguageContext';

interface ConversationRendererProps {
  conversationData: ConversationData;
  deckStyleId: string;
  mentorId?: string;
  onCardClick: (cardId: string, isReversed: boolean, positionName?: string) => void;
}

export function ConversationRenderer({ 
  conversationData, 
  deckStyleId, 
  mentorId, 
  onCardClick 
}: ConversationRendererProps) {
  const { t, language } = useLanguage();
  
  const mentor = mentorId ? guides.find(m => m.id === mentorId) : null;
  const mentorTranslation = mentorId ? getGuideTranslation(mentorId, language) : null;
  const mentorName = mentorTranslation?.name || mentor?.name || 'Przewodnik';
  const mentorAvatar = mentor?.avatarImage;

  const renderCards = (cards: ConversationCard[]) => {
    if (!cards || cards.length === 0) return null;

    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full my-3"
      >
        <p className="text-xs text-muted-foreground mb-2 flex items-center gap-1 justify-center">
          <Sparkles className="w-3 h-3" />
          {cards.length === 5 
            ? t('journal.drawnCards')
            : cards.length === 1
            ? t('journal.cardOfDay')
            : t('journal.additionalCards')}
        </p>
        <div className="flex gap-3 flex-wrap justify-center">
          {cards.map((cardData, i) => {
            const card = getCardById(cardData.cardId);
            if (!card) return null;
            
            return (
              <motion.div 
                key={i} 
                className="relative cursor-pointer group flex flex-col items-center"
                whileHover={{ scale: 1.05 }}
                onClick={() => onCardClick(cardData.cardId, cardData.isReversed, cardData.positionName)}
              >
                <TarotCard
                  card={card}
                  isReversed={cardData.isReversed}
                  isRevealed={true}
                  size="sm"
                  deckStyleId={deckStyleId}
                  showGeneratedImage
                />
                <p className="text-[0.625rem] text-muted-foreground mt-1 max-w-[60px] text-center line-clamp-2">
                  {cardData.positionName || getFullCardTranslation(card, language).name}
                </p>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    );
  };

  return (
    <div className="space-y-4">
      {conversationData.messages.map((message, index) => {
        // System message with cards - render independently
        if (message.role === 'system' && message.cards && message.cards.length > 0) {
          return renderCards(message.cards);
        }

        // Skip other system messages
        if (message.role === 'system') return null;

        return (
          <motion.div
            key={message.id || index}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className={cn(
              'flex flex-col gap-2',
              message.role === 'user' && 'items-end'
            )}
          >
            <div className={cn(
              'flex gap-3',
              message.role === 'user' && 'flex-row-reverse'
            )}>
              {/* Avatar */}
              <div className={cn(
                'w-8 h-8 rounded-full flex items-center justify-center shrink-0 overflow-hidden',
                message.role === 'user' 
                  ? 'bg-cosmic/30 text-cosmic-light' 
                  : 'border border-gold/30'
              )}>
                {message.role === 'user' ? (
                  <User className="w-4 h-4" />
                ) : mentorAvatar ? (
                  <img 
                    src={mentorAvatar} 
                    alt={mentorName}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                ) : (
                  <span className="text-sm">✨</span>
                )}
              </div>

              {/* Message bubble */}
              <div className={cn(
                'max-w-[85%] rounded-2xl px-4 py-3',
                message.role === 'user'
                  ? 'bg-cosmic/30 border border-cosmic/30'
                  : 'bg-card/50 border border-gold/20'
              )}>
                <p className="text-sm text-foreground whitespace-pre-wrap">
                  {censorProfanity(message.content)}
                </p>
                {message.timestamp && (
                  <span className="text-[0.625rem] text-muted-foreground mt-1 block">
                    {new Date(message.timestamp).toLocaleTimeString(
                      language === 'pl' ? 'pl-PL' : 'en-US', 
                      { hour: '2-digit', minute: '2-digit' }
                    )}
                  </span>
                )}
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
