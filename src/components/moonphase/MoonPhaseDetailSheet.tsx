import { motion } from 'framer-motion';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { ScrollArea } from '@/components/ui/scroll-area';
import { MoonPhase, getMoonPhaseById } from '@/utils/moonPhaseUtils';
import { moonPhaseDetails } from '@/data/moonPhaseContent';
import { useLanguage } from '@/contexts/LanguageContext';
import { PremiumGate } from '@/components/premium/PremiumGate';
import { Brain, HelpCircle, Ban, Sparkles } from 'lucide-react';

interface MoonPhaseDetailSheetProps {
  phaseId: MoonPhase | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function MoonPhaseDetailSheet({ phaseId, open, onOpenChange }: MoonPhaseDetailSheetProps) {
  const { language, t } = useLanguage();

  if (!phaseId) return null;

  const phase = getMoonPhaseById(phaseId);
  const detail = moonPhaseDetails[phaseId];
  if (!phase || !detail) return null;

  const name = phase.name[language] || phase.name.en;
  const essence = detail.essence[language] || detail.essence.en;
  const psychology = detail.psychology[language] || detail.psychology.en;
  const bestQuestions = detail.bestQuestions[language] || detail.bestQuestions.en;
  const dontAsk = detail.dontAsk[language] || detail.dontAsk.en;
  const cardMeaning = detail.cardMeaning[language] || detail.cardMeaning.en;

  const sections = [
    { icon: <Brain className="w-4 h-4 text-primary" />, title: t('moonPhase.psychology'), content: <p className="text-sm text-muted-foreground leading-relaxed">{psychology}</p> },
    { icon: <HelpCircle className="w-4 h-4 text-primary" />, title: t('moonPhase.bestQuestions'), content: (
      <ul className="space-y-2">
        {bestQuestions.map((q, i) => (
          <li key={i} className="text-sm text-muted-foreground flex items-start gap-2.5">
            <span className="text-primary mt-0.5 shrink-0">•</span>
            <span>{q}</span>
          </li>
        ))}
      </ul>
    )},
    { icon: <Ban className="w-4 h-4 text-destructive/70" />, title: t('moonPhase.dontAsk'), content: (
      <ul className="space-y-2">
        {dontAsk.map((q, i) => (
          <li key={i} className="text-sm text-muted-foreground flex items-start gap-2.5">
            <span className="text-destructive/60 mt-0.5 shrink-0">✕</span>
            <span>{q}</span>
          </li>
        ))}
      </ul>
    )},
    { icon: <Sparkles className="w-4 h-4 text-primary" />, title: t('moonPhase.cardMeaning'), content: <p className="text-sm text-muted-foreground leading-relaxed italic">{cardMeaning}</p> },
  ];

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="bottom" className="h-[85vh] rounded-t-3xl border-t border-primary/20 bg-background">
        <SheetHeader className="text-center pb-3">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 200, damping: 15 }}
            className="text-5xl mb-2"
          >
            {phase.emoji}
          </motion.div>
          <SheetTitle className="font-display text-xl text-foreground">{name}</SheetTitle>
          <p className="text-sm text-muted-foreground italic leading-relaxed">{essence}</p>
        </SheetHeader>

        <ScrollArea className="h-[calc(85vh-150px)] pr-2">
          <div className="space-y-4 pb-8">
            {sections.map((section, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.08 }}
              >
                <PremiumGate feature="full_horoscope" showLockOverlay>
                  <div className="bg-card/60 backdrop-blur-sm rounded-xl p-4 border border-border/40 shadow-sm">
                    <div className="flex items-center gap-2 mb-3">
                      {section.icon}
                      <h3 className="font-display text-sm text-foreground">{section.title}</h3>
                    </div>
                    {section.content}
                  </div>
                </PremiumGate>
              </motion.div>
            ))}
          </div>
        </ScrollArea>
      </SheetContent>
    </Sheet>
  );
}
