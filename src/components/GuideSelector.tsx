import { forwardRef, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Guide } from '@/data/guides';
import { cn } from '@/lib/utils';
import { Check, Sparkles, Crown, Lock } from 'lucide-react';
import { getDeckStyleForMentor } from '@/data/deckStyles';
import { sortGuidesForDisplay } from '@/utils/guideUtils';
import { useLanguage } from '@/contexts/LanguageContext';
import { getGuideTranslation } from '@/data/guideTranslations';
import { getTranslatedDeckStyle } from '@/data/deckStyleTranslations';

interface GuideSelectorProps {
  guides?: Guide[];
  mentors?: Guide[]; // backward compatibility
  selectedId: string;
  suggestedId?: string;
  onSelect: (id: string) => void;
  canUseGuide?: (guideId: string) => boolean;
  onPremiumAttempt?: () => void;
}

export const GuideSelector = forwardRef<HTMLDivElement, GuideSelectorProps>(
  function GuideSelector({ guides, mentors, selectedId, suggestedId, onSelect, canUseGuide, onPremiumAttempt }, ref) {
    const { t, language } = useLanguage();
    
    // Support both guides and mentors prop for backward compatibility
    const guideList = guides || mentors || [];
    
    // Sort guides: free first with preferred order, then premium
    const sortedGuides = useMemo(() => {
      if (!canUseGuide) return guideList;
      return sortGuidesForDisplay(guideList, canUseGuide);
    }, [guideList, canUseGuide]);
    
    return (
      <div ref={ref} className="grid grid-cols-1 gap-3">
        {sortedGuides.map((guide, index) => {
          const deckStyle = getDeckStyleForMentor(guide.id);
          const guideTranslation = getGuideTranslation(guide.id, language);
          const translatedDeck = getTranslatedDeckStyle(deckStyle.id, language);
          const isSuggested = guide.id === suggestedId;
          const isLocked = canUseGuide ? !canUseGuide(guide.id) : false;
          
          return (
            <motion.div
              key={guide.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              onClick={() => {
                if (isLocked) {
                  onPremiumAttempt?.();
                } else {
                  onSelect(guide.id);
                }
              }}
              className={cn(
                'relative rounded-xl cursor-pointer p-4',
                'border transition-all duration-300',
                isLocked
                  ? 'bg-card/30 border-gold/10 opacity-75'
                  : selectedId === guide.id
                    ? 'bg-gold/10 border-gold/50 shadow-[0_0_20px_hsl(var(--gold)/0.2)]'
                    : isSuggested
                      ? 'bg-primary/5 border-primary/30 hover:border-primary/50'
                      : 'bg-card/50 border-gold/10 hover:border-gold/30 hover:bg-card/80'
              )}
            >
              {/* Premium locked badge */}
              {isLocked && (
                <div className="absolute top-2 right-2 px-2 py-0.5 bg-gradient-to-r from-gold/80 to-amber-500/80 text-night text-[0.625rem] font-medium rounded-full flex items-center gap-1">
                  <Crown className="w-3 h-3" />
                  {t('guideSelector.premiumBadge')}
                </div>
              )}

              {/* Suggested badge */}
              {isSuggested && selectedId !== guide.id && !isLocked && (
                <div className="absolute -top-2 -right-2 px-2 py-0.5 bg-gradient-to-r from-gold to-primary text-night text-[0.625rem] font-medium rounded-full flex items-center gap-1">
                  <Sparkles className="w-3 h-3" />
                  {t('guideSelector.recommended')}
                </div>
              )}

              <div className="flex items-start gap-4">
                {/* Avatar */}
                <div className="relative shrink-0">
                  <div className={cn(
                    'w-14 h-14 rounded-full overflow-hidden border-2',
                    isLocked 
                      ? 'border-gold/20 grayscale-[30%]'
                      : selectedId === guide.id 
                        ? 'border-gold' 
                        : isSuggested 
                          ? 'border-primary/50' 
                          : 'border-gold/30'
                  )}>
                    <img 
                      src={guide.avatarImage} 
                      alt={guide.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  {selectedId === guide.id && !isLocked && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-gold flex items-center justify-center"
                    >
                      <Check className="w-3 h-3 text-night" />
                    </motion.div>
                  )}
                  {isLocked && (
                    <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-gold/80 flex items-center justify-center">
                      <Lock className="w-3 h-3 text-night" />
                    </div>
                  )}
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <h4 className={cn(
                    'font-display text-base mb-0.5 transition-colors',
                    isLocked 
                      ? 'text-foreground/60'
                      : selectedId === guide.id 
                        ? 'text-gold' 
                        : 'text-foreground'
                  )}>
                    {guide.fullName || guide.name}
                  </h4>
                  <p className={cn(
                    'text-xs line-clamp-2',
                    isLocked ? 'text-muted-foreground/60' : 'text-muted-foreground'
                  )}>
                    {guideTranslation?.description || guide.description}
                  </p>
                  
                  {/* Tarot Deck Badge */}
                  <div className="flex items-center gap-2 mt-2">
                    <div 
                      className={cn(
                        'inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[0.625rem] font-medium',
                        isLocked && 'opacity-60'
                      )}
                      style={{
                        background: `linear-gradient(135deg, hsl(${deckStyle.backPrimaryColor} / 0.3), hsl(${deckStyle.backSecondaryColor} / 0.2))`,
                        border: `1px solid hsl(${deckStyle.backSecondaryColor} / 0.4)`,
                        color: `hsl(${deckStyle.textColor})`
                      }}
                    >
                      <Sparkles className="w-3 h-3" />
                      {translatedDeck?.name || deckStyle.name}
                    </div>
                  </div>
                  
                  <span className={cn(
                    'text-[0.625rem] italic block mt-1',
                    isLocked ? 'text-gold/40' : 'text-gold/60'
                  )}>
                    {guideTranslation?.style || guide.style}
                  </span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    );
  }
);

// Backward compatibility alias
export const MentorSelector = GuideSelector;
