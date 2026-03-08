import { useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';
import { useMoonPhase } from '@/hooks/useMoonPhase';
import { MoodType, moodEmojis, MoonCycleLog } from '@/hooks/useMoonCycleLogs';
import { CheckCircle } from 'lucide-react';

interface MoonDailyLoggerProps {
  todayLog: MoonCycleLog | null;
  onLog: (mood?: MoodType, energyLevel?: number, notes?: string) => Promise<void>;
}

const moods: MoodType[] = ['great', 'good', 'neutral', 'low', 'difficult'];

export function MoonDailyLogger({ todayLog, onLog }: MoonDailyLoggerProps) {
  const { t } = useLanguage();
  const { phase } = useMoonPhase();
  const [selectedMood, setSelectedMood] = useState<MoodType | undefined>(todayLog?.mood || undefined);
  const [energy, setEnergy] = useState(todayLog?.energy_level || 3);
  const [notes, setNotes] = useState(todayLog?.notes || '');
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(!!todayLog);

  const handleSave = async () => {
    setSaving(true);
    await onLog(selectedMood, energy, notes || undefined);
    setSaving(false);
    setSaved(true);
  };

  return (
    <div className="px-4 space-y-5 pb-8">
      {/* Current phase */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center py-4"
      >
        <span className="text-5xl block mb-2">{phase.emoji}</span>
        <p className="text-sm text-muted-foreground">{t('moonPhase.archive.currentPhase')}</p>
      </motion.div>

      {/* Mood selector */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-card/60 backdrop-blur-sm rounded-2xl p-4 border border-border/40"
      >
        <p className="text-sm font-medium text-foreground mb-3">{t('moonPhase.archive.howDoYouFeel')}</p>
        <div className="flex justify-between gap-2">
          {moods.map(mood => (
            <button
              key={mood}
              onClick={() => setSelectedMood(mood)}
              className={`flex-1 flex flex-col items-center gap-1 py-2.5 rounded-xl transition-all ${
                selectedMood === mood
                  ? 'bg-primary/15 border border-primary/30 scale-105'
                  : 'bg-muted/20 border border-transparent hover:bg-muted/40'
              }`}
            >
              <span className="text-xl">{moodEmojis[mood]}</span>
              <span className="text-[0.625rem] text-muted-foreground">{t(`moonPhase.archive.mood.${mood}`)}</span>
            </button>
          ))}
        </div>
      </motion.div>

      {/* Energy level */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="bg-card/60 backdrop-blur-sm rounded-2xl p-4 border border-border/40"
      >
        <p className="text-sm font-medium text-foreground mb-3">{t('moonPhase.archive.energyLevel')}</p>
        <div className="flex justify-between gap-2">
          {[1, 2, 3, 4, 5].map(level => (
            <button
              key={level}
              onClick={() => setEnergy(level)}
              className={`flex-1 py-2.5 rounded-xl text-sm font-medium transition-all ${
                energy === level
                  ? 'bg-primary/15 border border-primary/30 text-primary'
                  : 'bg-muted/20 border border-transparent text-muted-foreground hover:bg-muted/40'
              }`}
            >
              {level}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Notes */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-card/60 backdrop-blur-sm rounded-2xl p-4 border border-border/40"
      >
        <p className="text-sm font-medium text-foreground mb-2">{t('moonPhase.archive.notes')}</p>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder={t('moonPhase.archive.notesPlaceholder')}
          className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground/50 resize-none h-20 focus:outline-none"
        />
      </motion.div>

      {/* Save button */}
      <motion.button
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25 }}
        onClick={handleSave}
        disabled={saving}
        className={`w-full py-3.5 rounded-xl text-sm font-medium transition-all active:scale-[0.98] flex items-center justify-center gap-2 ${
          saved
            ? 'bg-primary/10 border border-primary/20 text-primary'
            : 'bg-primary text-primary-foreground'
        }`}
      >
        {saved ? (
          <>
            <CheckCircle className="w-4 h-4" />
            {t('moonPhase.archive.saved')}
          </>
        ) : saving ? (
          t('moonPhase.archive.saving')
        ) : (
          t('moonPhase.archive.save')
        )}
      </motion.button>
    </div>
  );
}
