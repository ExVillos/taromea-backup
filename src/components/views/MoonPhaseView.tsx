import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PageHeader } from '@/components/PageHeader';
import { useMoonPhase } from '@/hooks/useMoonPhase';
import { useLanguage } from '@/contexts/LanguageContext';
import { useProfile } from '@/hooks/useProfile';
import { useCardOfTheDay } from '@/hooks/useCardOfTheDay';
import { useGuide } from '@/contexts/GuideContext';
import { useCardImage } from '@/hooks/useCardImage';
import { moonPhaseDetails, moonPhaseInterpretationRules } from '@/data/moonPhaseContent';
import { getFullCardTranslation } from '@/data/cardTranslations';
import { MoonCycleWheel } from '@/components/moonphase/MoonCycleWheel';
import { MoonCalendarSection } from '@/components/moonphase/MoonCalendarSection';
import { MoonKnowledgeSection } from '@/components/moonphase/MoonKnowledgeSection';
import { MoonArchiveView } from '@/components/moonphase/MoonArchiveView';
import { PremiumGate } from '@/components/premium/PremiumGate';
import { Collapsible, CollapsibleTrigger, CollapsibleContent } from '@/components/ui/collapsible';
import { MoonPhase } from '@/utils/moonPhaseUtils';
import {
  CheckCircle, AlertTriangle, Eye, ChevronDown,
  Brain, HelpCircle, Ban, Sparkles,
  BookOpen, Plus, Equal,
  Moon, Archive, Calendar, BookOpenText,
} from 'lucide-react';
import type { Language } from '@/contexts/LanguageContext';

type Tab = 'phase' | 'archive' | 'calendar' | 'knowledge';

export function MoonPhaseView({ onBack }: { onBack: () => void }) {
  const { phase } = useMoonPhase();
  const { language, t } = useLanguage();
  const { profile } = useProfile();
  const [activeTab, setActiveTabRaw] = useState<Tab>(() => {
    try {
      const saved = sessionStorage.getItem('taromea_moon_state');
      if (saved) return JSON.parse(saved).activeTab || 'phase';
    } catch {}
    return 'phase';
  });

  // Persist activeTab
  const setActiveTab = (tab: Tab) => {
    setActiveTabRaw(tab);
    try { sessionStorage.setItem('taromea_moon_state', JSON.stringify({ activeTab: tab })); } catch {}
  };
  const [selectedPhaseId, setSelectedPhaseId] = useState<MoonPhase>(phase.id);

  const tabs: { id: Tab; icon: React.ReactNode; label: string }[] = [
    { id: 'phase', icon: <Moon className="w-3.5 h-3.5" />, label: t('moonPhase.category') },
    { id: 'archive', icon: <Archive className="w-3.5 h-3.5" />, label: t('moonPhase.archive.title') },
    { id: 'calendar', icon: <Calendar className="w-3.5 h-3.5" />, label: t('moonPhase.calendar') },
    { id: 'knowledge', icon: <BookOpenText className="w-3.5 h-3.5" />, label: t('moonPhase.knowledge') },
  ];

  return (
    <div className="flex-1">
      <PageHeader title={t('moonPhase.category')} onBack={onBack} />

      {/* Tab bar */}
      <div className="flex gap-1 mx-4 mb-4 bg-card/50 rounded-xl p-1 border border-border/30">
        {tabs.map(item => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-lg text-xs font-medium transition-all ${
              activeTab === item.id
                ? 'bg-primary/15 text-primary border border-primary/20'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            {item.icon}
            <span className="hidden min-[420px]:inline">{item.label}</span>
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {activeTab === 'phase' && (
          <motion.div key="phase" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 10 }}>
            <PhaseTab
              phaseId={selectedPhaseId}
              onSelectPhase={setSelectedPhaseId}
              currentPhaseId={phase.id}
              language={language}
              t={t}
            />
          </motion.div>
        )}
        {activeTab === 'archive' && (
          <motion.div key="archive" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 10 }}>
            <MoonArchiveView inline />
          </motion.div>
        )}
        {activeTab === 'calendar' && (
          <motion.div key="calendar" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 10 }}>
            <MoonCalendarSection />
          </motion.div>
        )}
        {activeTab === 'knowledge' && (
          <motion.div key="knowledge" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 10 }}>
            <MoonKnowledgeSection />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ===================== Phase Tab ===================== */

function PhaseTab({
  phaseId,
  onSelectPhase,
  currentPhaseId,
  language,
  t,
}: {
  phaseId: MoonPhase;
  onSelectPhase: (id: MoonPhase) => void;
  currentPhaseId: MoonPhase;
  language: string;
  t: (key: string) => string;
}) {
  const { phase } = useMoonPhase();
  const { todayCard } = useCardOfTheDay();
  const { currentDeckStyleId } = useGuide();
  const { imageUrl: cardImageUrl } = useCardImage(todayCard?.card?.id || '', currentDeckStyleId);

  const detail = moonPhaseDetails[phaseId];
  if (!detail) return null;

  const phaseName = phase.name[language] || phase.name.en;
  const essence = detail.essence[language] || detail.essence.en;
  const psychology = detail.psychology[language] || detail.psychology.en;
  const bestQuestions = detail.bestQuestions[language] || detail.bestQuestions.en;
  const dontAsk = detail.dontAsk[language] || detail.dontAsk.en;
  const cardMeaning = detail.cardMeaning[language] || detail.cardMeaning.en;
  const favors = detail.favors[language] || detail.favors.en;
  const avoid = detail.avoid[language] || detail.avoid.en;
  const watchFor = detail.watchFor[language] || detail.watchFor.en;
  const reflectionQ = detail.reflectionQuestion[language] || detail.reflectionQuestion.en;

  const rules = moonPhaseInterpretationRules[phaseId];
  const rulesList = rules?.[language] || rules?.en || [];

  const cardTranslation = todayCard?.card
    ? getFullCardTranslation(todayCard.card, language as Language)
    : null;
  const cardName = cardTranslation?.name || todayCard?.card?.namePl || '';

  return (
    <div className="space-y-4 pb-8">
      {/* 1. Moon Cycle Wheel */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="px-4"
      >
        <MoonCycleWheel
          currentPhaseId={currentPhaseId}
          onSelectPhase={onSelectPhase}
        />
      </motion.div>

      {/* Collapsible: Phase Details */}
      <CollapsibleSection
        icon={<Sparkles className="w-4 h-4 text-primary" />}
        title={t('moonPhase.spreadsForPhase')}
        defaultOpen={false}
      >
        <PremiumGate feature="full_horoscope" showLockOverlay>
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground italic leading-relaxed">{essence}</p>

            <DetailBlock
              icon={<Brain className="w-4 h-4 text-primary" />}
              title={t('moonPhase.psychology')}
            >
              <p className="text-sm text-muted-foreground leading-relaxed">{psychology}</p>
            </DetailBlock>

            <DetailBlock
              icon={<HelpCircle className="w-4 h-4 text-primary" />}
              title={t('moonPhase.bestQuestions')}
            >
              <ul className="space-y-2">
                {bestQuestions.map((q, i) => (
                  <li key={i} className="text-sm text-muted-foreground flex items-start gap-2.5">
                    <span className="text-primary mt-0.5 shrink-0">•</span>
                    <span>{q}</span>
                  </li>
                ))}
              </ul>
            </DetailBlock>

            <DetailBlock
              icon={<Ban className="w-4 h-4 text-destructive/70" />}
              title={t('moonPhase.dontAsk')}
            >
              <ul className="space-y-2">
                {dontAsk.map((q, i) => (
                  <li key={i} className="text-sm text-muted-foreground flex items-start gap-2.5">
                    <span className="text-destructive/60 mt-0.5 shrink-0">✕</span>
                    <span>{q}</span>
                  </li>
                ))}
              </ul>
            </DetailBlock>

            <DetailBlock
              icon={<Sparkles className="w-4 h-4 text-primary" />}
              title={t('moonPhase.cardMeaning')}
            >
              <p className="text-sm text-muted-foreground leading-relaxed italic">{cardMeaning}</p>
            </DetailBlock>
          </div>
        </PremiumGate>
      </CollapsibleSection>

      {/* 2. Collapsible: How this phase works */}
      <CollapsibleSection
        icon={<Eye className="w-4 h-4 text-primary" />}
        title={t('moonPhase.howItWorks')}
        defaultOpen={false}
      >
        <div className="space-y-3">
          <BulletPoint icon={<CheckCircle className="w-4 h-4 text-primary" />} label={t('moonPhase.favors')} text={favors} />
          <BulletPoint icon={<AlertTriangle className="w-4 h-4 text-muted-foreground" />} label={t('moonPhase.avoid')} text={avoid} />
          <BulletPoint icon={<Eye className="w-4 h-4 text-primary" />} label={t('moonPhase.watchFor')} text={watchFor} />
        </div>
      </CollapsibleSection>

      {/* 3. Today for you (not collapsible) */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15, duration: 0.4 }}
        className="mx-4 bg-gradient-to-br from-primary/10 to-primary/5 rounded-2xl p-5 border border-primary/15 shadow-sm"
      >
        <h3 className="font-display text-sm text-foreground mb-2">{t('moonPhase.todayForYou')}</h3>
        <p className="text-sm text-muted-foreground italic leading-relaxed">
          „{reflectionQ}"
        </p>
      </motion.div>

      {/* 4. Collapsible: How to read cards in this phase */}
      <CollapsibleSection
        icon={<BookOpen className="w-4 h-4 text-primary" />}
        title={t('moonPhase.howToReadCards')}
        defaultOpen={false}
      >
        <PremiumGate feature="full_horoscope" showLockOverlay>
          <ul className="space-y-2.5">
            {rulesList.map((rule, i) => (
              <li
                key={i}
                className="flex items-start gap-2.5 text-sm text-muted-foreground leading-snug"
              >
                <span className="text-primary mt-0.5 shrink-0 font-medium">{i + 1}.</span>
                <span>{rule}</span>
              </li>
            ))}
          </ul>
        </PremiumGate>
      </CollapsibleSection>

      {/* 5. Collapsible: Card of the Day + Phase */}
      <CollapsibleSection
        icon={<Sparkles className="w-4 h-4 text-primary" />}
        title={t('moonPhase.cardOfDayAndPhase')}
        defaultOpen={false}
        gradient
      >
        <PremiumGate feature="full_horoscope" showLockOverlay>
          {todayCard ? (
            <div className="space-y-3">
              <div className="flex items-center justify-center gap-3 text-sm">
                <span className="bg-card/80 backdrop-blur-sm rounded-lg px-3 py-2 border border-border/40 text-foreground font-medium shadow-sm flex items-center gap-2">
                  {cardImageUrl ? (
                    <img
                      src={cardImageUrl}
                      alt={cardName}
                      className={`w-8 h-12 rounded object-cover ${todayCard.isReversed ? 'rotate-180' : ''}`}
                    />
                  ) : (
                    <span>🃏</span>
                  )}
                  {cardName}
                </span>
                <Plus className="w-3.5 h-3.5 text-muted-foreground/60" />
                <span className="bg-card/80 backdrop-blur-sm rounded-lg px-3 py-2 border border-border/40 text-foreground font-medium shadow-sm">
                  {phase.emoji} {phaseName}
                </span>
              </div>
              <div className="flex items-center justify-center">
                <Equal className="w-3.5 h-3.5 text-muted-foreground/40" />
              </div>
              <p className="text-sm text-muted-foreground italic text-center leading-relaxed">
                {t('moonPhase.contextualReading')}
              </p>
            </div>
          ) : (
            <div className="text-center py-3">
              <p className="text-sm text-muted-foreground">
                {t('moonPhase.noCardDrawn')}
              </p>
            </div>
          )}
        </PremiumGate>
      </CollapsibleSection>
    </div>
  );
}

/* ===================== Reusable components ===================== */

function CollapsibleSection({
  icon,
  title,
  children,
  defaultOpen = false,
  gradient = false,
}: {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
  gradient?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <Collapsible open={open} onOpenChange={setOpen} className="mx-4">
      <CollapsibleTrigger asChild>
        <button
          className={`w-full flex items-center gap-2 rounded-2xl p-4 border shadow-sm transition-all ${
            gradient
              ? 'bg-gradient-to-br from-primary/10 to-primary/5 border-primary/15'
              : 'bg-card/60 backdrop-blur-sm border-border/40'
          }`}
        >
          {icon}
          <h3 className="font-display text-sm text-foreground flex-1 text-left">{title}</h3>
          <ChevronDown
            className={`w-4 h-4 text-muted-foreground transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
          />
        </button>
      </CollapsibleTrigger>
      <CollapsibleContent className="overflow-hidden data-[state=open]:animate-collapsible-down data-[state=closed]:animate-collapsible-up">
        <div className={`rounded-b-2xl p-4 border border-t-0 shadow-sm -mt-2 pt-6 ${
          gradient
            ? 'bg-gradient-to-br from-primary/5 to-transparent border-primary/10'
            : 'bg-card/40 border-border/30'
        }`}>
          {children}
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
}

function DetailBlock({ icon, title, children }: { icon: React.ReactNode; title: string; children: React.ReactNode }) {
  return (
    <div className="bg-card/60 backdrop-blur-sm rounded-xl p-4 border border-border/40 shadow-sm">
      <div className="flex items-center gap-2 mb-3">
        {icon}
        <h3 className="font-display text-sm text-foreground">{title}</h3>
      </div>
      {children}
    </div>
  );
}

function BulletPoint({ icon, label, text }: { icon: React.ReactNode; label: string; text: string }) {
  return (
    <div className="flex items-start gap-3">
      <div className="mt-0.5 shrink-0">{icon}</div>
      <div>
        <span className="text-[0.625rem] text-muted-foreground/70 uppercase tracking-wider font-medium">{label}</span>
        <p className="text-sm text-foreground leading-snug mt-0.5">{text}</p>
      </div>
    </div>
  );
}
