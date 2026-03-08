import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Crown, Users } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { cn } from '@/lib/utils';
import { useGuidePremiumSettings, GuideWithPremium } from '@/hooks/useGuidePremiumSettings';

export function GuidePremiumSelector() {
  const { guides, isLoading, isSaving, toggleGuidePremium, premiumCount, totalCount } = useGuidePremiumSettings();
  const [isOpen, setIsOpen] = useState(false);

  const handleToggle = async (guide: GuideWithPremium) => {
    await toggleGuidePremium(guide.id, !guide.is_premium);
  };

  if (isLoading) {
    return (
      <div className="p-4 rounded-xl bg-card/50 border border-border animate-pulse">
        <div className="h-12 bg-muted rounded" />
      </div>
    );
  }

  return (
    <Collapsible open={isOpen} onOpenChange={setIsOpen}>
      <CollapsibleTrigger className="w-full">
        <div className={cn(
          "p-4 rounded-xl border transition-all cursor-pointer",
          isOpen ? "bg-gold/10 border-gold/30" : "bg-card/50 border-border hover:border-gold/20"
        )}>
          <div className="flex items-center gap-4">
            {/* Icon */}
            <div className={cn(
              "w-10 h-10 rounded-full flex items-center justify-center shrink-0",
              "bg-gold/20 text-gold"
            )}>
              <Users className="w-5 h-5" />
            </div>

            {/* Content */}
            <div className="flex-1 text-left">
              <h4 className="font-display text-sm text-foreground flex items-center gap-2">
                Przewodnicy Premium
                <Crown className="w-3 h-3 text-gold" />
              </h4>
              <p className="text-xs text-muted-foreground mt-0.5">
                Wybierz którzy przewodnicy są dostępni tylko dla Premium
              </p>
            </div>

            {/* Badge and chevron */}
            <Badge variant="outline" className="border-gold/30 text-gold">
              {premiumCount}/{totalCount}
            </Badge>
            <ChevronDown className={cn(
              "w-4 h-4 text-muted-foreground transition-transform",
              isOpen && "rotate-180"
            )} />
          </div>
        </div>
      </CollapsibleTrigger>

      <CollapsibleContent>
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden"
            >
              <div className="mt-2 p-4 rounded-xl bg-card/30 border border-border/50 space-y-2">
                <p className="text-xs text-muted-foreground mb-3">
                  Zaznaczeni przewodnicy będą dostępni tylko dla użytkowników Premium. Odznaczeni będą dostępni dla wszystkich.
                </p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {guides.map((guide, index) => (
                    <motion.div
                      key={guide.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.03 }}
                      onClick={() => !isSaving && handleToggle(guide)}
                      className={cn(
                        "flex items-center gap-3 p-3 rounded-lg border transition-all cursor-pointer",
                        guide.is_premium 
                          ? "bg-gold/5 border-gold/20 hover:bg-gold/10" 
                          : "bg-background/50 border-border/50 hover:border-border",
                        isSaving && "opacity-50 pointer-events-none"
                      )}
                    >
                      <Checkbox 
                        checked={guide.is_premium}
                        onCheckedChange={() => handleToggle(guide)}
                        disabled={isSaving}
                        className="data-[state=checked]:bg-gold data-[state=checked]:border-gold"
                      />
                      
                      <Avatar className="w-8 h-8 border border-border/50">
                        {guide.avatar_image_url ? (
                          <AvatarImage src={guide.avatar_image_url} alt={guide.name} />
                        ) : null}
                        <AvatarFallback className="text-xs bg-muted">
                          {guide.avatar_emoji || guide.name.charAt(0)}
                        </AvatarFallback>
                      </Avatar>

                      <div className="flex-1 min-w-0">
                        <span className="text-sm font-medium text-foreground truncate block">
                          {guide.full_name || guide.name}
                        </span>
                      </div>

                      {guide.is_premium && (
                        <Crown className="w-4 h-4 text-gold shrink-0" />
                      )}
                    </motion.div>
                  ))}
                </div>

                <div className="pt-2 border-t border-border/50 mt-3">
                  <p className="text-xs text-muted-foreground">
                    <strong>Free:</strong> {guides.filter(g => !g.is_premium).map(g => g.name).join(', ') || 'Brak'}
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </CollapsibleContent>
    </Collapsible>
  );
}
