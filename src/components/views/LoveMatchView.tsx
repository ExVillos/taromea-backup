import { useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Heart, ArrowLeft, Sparkles, BookOpen, RefreshCw, Loader2, AlertCircle, Stars } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { BirthDateDropdowns } from '@/components/ui/BirthDateDropdowns';
import { Label } from '@/components/ui/label';
import { PageHeader } from '@/components/PageHeader';
import { useLanguage } from '@/contexts/LanguageContext';
import { useLoveMatch } from '@/hooks/useLoveMatch';
import { useJournal } from '@/hooks/useJournal';
import { toast } from 'sonner';

function calculateAge(birthDate: string): number | null {
  if (!birthDate) return null;
  const d = new Date(birthDate);
  if (isNaN(d.getTime())) return null;
  const today = new Date();
  let age = today.getFullYear() - d.getFullYear();
  const m = today.getMonth() - d.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < d.getDate())) age--;
  return age >= 0 ? age : null;
}

interface LoveMatchViewProps {
  onBack: () => void;
  onOpenHoroscope?: () => void;
}

export function LoveMatchView({ onBack, onOpenHoroscope }: LoveMatchViewProps) {
  const { t, language } = useLanguage();
  const { addEntry } = useJournal();
  const {
    person1, person2, result, isGenerating, error, savedToJournal,
    syncProfile, updatePerson1, updatePerson2, generateMatch, saveToJournal, reset,
  } = useLoveMatch();

  useEffect(() => { syncProfile(); }, [syncProfile]);

  const validate = useCallback((): boolean => {
    if (!person1.name.trim()) {
      toast.error(t('loveMatch.nameRequired'));
      return false;
    }
    if (!person1.birthDate) {
      toast.error(t('loveMatch.birthDateRequired'));
      return false;
    }
    if (!person2.name.trim()) {
      toast.error(t('loveMatch.nameRequired'));
      return false;
    }
    if (!person2.birthDate) {
      toast.error(t('loveMatch.birthDateRequired'));
      return false;
    }
    // Validate dates
    const d1 = new Date(person1.birthDate);
    const d2 = new Date(person2.birthDate);
    if (isNaN(d1.getTime()) || isNaN(d2.getTime())) {
      toast.error(t('loveMatch.invalidDate'));
      return false;
    }
    if (d1 > new Date() || d2 > new Date()) {
      toast.error(t('loveMatch.invalidDate'));
      return false;
    }
    return true;
  }, [person1, person2, t]);

  const handleSubmit = useCallback(() => {
    if (validate()) {
      generateMatch(language);
    }
  }, [validate, generateMatch, language]);

  const handleSave = useCallback(() => {
    saveToJournal(addEntry);
    toast.success(t('loveMatch.savedToJournal'));
  }, [saveToJournal, addEntry, t]);

  const handleReset = useCallback(() => {
    reset();
  }, [reset]);

  return (
    <div className="flex-1">
      <PageHeader
        title={t('loveMatch.title')}
        subtitle={t('loveMatch.subtitle')}
        onBack={onBack}
      />

      <div className="px-4 pb-8 space-y-6">
        {/* Show result if available */}
        {result ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            <div className="bg-card/80 backdrop-blur-xl rounded-2xl p-5 border border-primary/20">
              <h3 className="font-display text-lg text-foreground mb-3 flex items-center gap-2">
                <Heart className="w-5 h-5 text-primary" />
                {t('loveMatch.result')}
              </h3>
              <div className="prose prose-sm dark:prose-invert max-w-none text-foreground/90 whitespace-pre-wrap leading-relaxed">
                {result}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <Button
                variant="mystical"
                className="flex-1"
                onClick={handleSave}
                disabled={savedToJournal}
              >
                <BookOpen className="w-4 h-4" />
                {savedToJournal ? t('loveMatch.savedToJournal') : t('loveMatch.saveToJournal')}
              </Button>
              <Button
                variant="outline"
                className="flex-1"
                onClick={handleReset}
              >
                <RefreshCw className="w-4 h-4" />
                {t('loveMatch.newMatch')}
              </Button>
            </div>

            {/* Synastry CTA */}
            {onOpenHoroscope && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                <Button
                  variant="outline"
                  className="w-full border-primary/20 hover:border-primary/40"
                  onClick={onOpenHoroscope}
                >
                  <Stars className="w-4 h-4 mr-2" />
                  {t('synastry.deeperAnalysis')}
                </Button>
                <p className="text-xs text-muted-foreground text-center mt-1">
                  {t('synastry.deeperAnalysisDesc')}
                </p>
              </motion.div>
            )}
          </motion.div>
        ) : (
          <>
            {/* Person 1 Form */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-card/80 backdrop-blur-xl rounded-2xl p-5 border border-primary/20"
            >
              <h3 className="font-display text-foreground mb-4 flex items-center gap-2">
                <span className="text-xl">💜</span>
                {t('loveMatch.person1')}
              </h3>
              <div className="space-y-3">
                <div>
                  <Label htmlFor="p1-name">{t('loveMatch.name')} *</Label>
                  <Input
                    id="p1-name"
                    value={person1.name}
                    onChange={(e) => updatePerson1({ name: e.target.value.slice(0, 50) })}
                    placeholder={t('loveMatch.name')}
                    maxLength={50}
                  />
                </div>
                <div>
                  <Label htmlFor="p1-birth">{t('loveMatch.birthDate')} *</Label>
                  <BirthDateDropdowns
                    id="p1-birth"
                    value={person1.birthDate}
                    onChange={(val) => updatePerson1({ birthDate: val })}
                  />
                  {calculateAge(person1.birthDate) !== null && (
                    <p className="text-xs text-muted-foreground mt-1">
                      {t('loveMatch.age') !== 'loveMatch.age' ? t('loveMatch.age') : 'Wiek'}: {calculateAge(person1.birthDate)}
                    </p>
                  )}
                </div>
                <div>
                  <Label htmlFor="p1-desc">{t('loveMatch.description')}</Label>
                  <Textarea
                    id="p1-desc"
                    value={person1.description}
                    onChange={(e) => updatePerson1({ description: e.target.value.slice(0, 200) })}
                    placeholder={t('loveMatch.descPlaceholder')}
                    maxLength={200}
                    className="min-h-[60px]"
                  />
                </div>
              </div>
            </motion.div>

            {/* Heart divider */}
            <div className="flex justify-center">
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Heart className="w-8 h-8 text-primary fill-primary/30" />
              </motion.div>
            </div>

            {/* Person 2 Form */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-card/80 backdrop-blur-xl rounded-2xl p-5 border border-primary/20"
            >
              <h3 className="font-display text-foreground mb-4 flex items-center gap-2">
                <span className="text-xl">❤️</span>
                {t('loveMatch.person2')}
              </h3>
              <div className="space-y-3">
                <div>
                  <Label htmlFor="p2-name">{t('loveMatch.name')} *</Label>
                  <Input
                    id="p2-name"
                    value={person2.name}
                    onChange={(e) => updatePerson2({ name: e.target.value.slice(0, 50) })}
                    placeholder={t('loveMatch.name')}
                    maxLength={50}
                  />
                </div>
                <div>
                  <Label htmlFor="p2-birth">{t('loveMatch.birthDate')} *</Label>
                  <BirthDateDropdowns
                    id="p2-birth"
                    value={person2.birthDate}
                    onChange={(val) => updatePerson2({ birthDate: val })}
                  />
                  {calculateAge(person2.birthDate) !== null && (
                    <p className="text-xs text-muted-foreground mt-1">
                      {t('loveMatch.age') !== 'loveMatch.age' ? t('loveMatch.age') : 'Wiek'}: {calculateAge(person2.birthDate)}
                    </p>
                  )}
                </div>
                <div>
                  <Label htmlFor="p2-desc">{t('loveMatch.description')}</Label>
                  <Textarea
                    id="p2-desc"
                    value={person2.description}
                    onChange={(e) => updatePerson2({ description: e.target.value.slice(0, 200) })}
                    placeholder={t('loveMatch.descPlaceholder')}
                    maxLength={200}
                    className="min-h-[60px]"
                  />
                </div>
              </div>
            </motion.div>

            {/* Error */}
            {error && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex items-center gap-2 text-destructive text-sm bg-destructive/10 rounded-lg p-3"
              >
                <AlertCircle className="w-4 h-4 shrink-0" />
                {error}
              </motion.div>
            )}

            {/* Submit */}
            <Button
              variant="mystical"
              size="lg"
              className="w-full text-sm sm:text-base"
              onClick={handleSubmit}
              disabled={isGenerating}
            >
              {isGenerating ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin shrink-0" />
                  <span className="truncate">{t('loveMatch.generating')}</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 shrink-0" />
                  <span className="truncate">{t('loveMatch.checkMatch')}</span>
                </>
              )}
            </Button>
          </>
        )}

        {/* Generating indicator with streaming result */}
        {isGenerating && result && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-card/80 backdrop-blur-xl rounded-2xl p-5 border border-primary/20"
          >
            <div className="flex items-center gap-2 mb-3">
              <Loader2 className="w-4 h-4 animate-spin text-primary" />
              <h3 className="font-display text-foreground">{t('loveMatch.generating')}</h3>
            </div>
            <div className="prose prose-sm dark:prose-invert max-w-none text-foreground/90 whitespace-pre-wrap leading-relaxed">
              {result}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
