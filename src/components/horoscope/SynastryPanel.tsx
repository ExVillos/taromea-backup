import { useCallback } from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles, Loader2, AlertCircle, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage, type Language } from '@/contexts/LanguageContext';
import { useSynastry } from '@/hooks/useSynastry';
import { zodiacSigns } from '@/utils/zodiacUtils';

function SignSelector({ 
  selectedSign, 
  onSelect, 
  label,
  language,
}: { 
  selectedSign: string; 
  onSelect: (sign: string) => void; 
  label: string;
  language: Language;
}) {
  return (
    <div className="space-y-2">
      <p className="text-sm font-medium text-foreground/80">{label}</p>
      <div className="grid grid-cols-4 gap-1.5">
        {zodiacSigns.map(sign => (
          <button
            key={sign.id}
            onClick={() => onSelect(sign.id)}
            className={`flex flex-col items-center gap-0.5 p-2 rounded-xl border transition-all text-center ${
              selectedSign === sign.id
                ? 'border-primary bg-primary/10 shadow-sm'
                : 'border-border/30 hover:border-primary/40 bg-card/40'
            }`}
          >
            <span className="text-lg">{sign.symbol}</span>
            <span className="text-[0.625rem] text-muted-foreground leading-none truncate w-full">
              {sign.name[language] || sign.name.en}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

export function SynastryPanel() {
  const { t, language } = useLanguage();
  const {
    sign1, sign2, result, isGenerating, error,
    setSign1, setSign2, generateSynastry, reset,
  } = useSynastry();

  const handleGenerate = useCallback(() => {
    if (sign1 && sign2) {
      generateSynastry(language);
    }
  }, [sign1, sign2, generateSynastry, language]);

  return (
    <div className="space-y-4">
      {/* Result */}
      {result && !isGenerating ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          <div className="bg-card/60 backdrop-blur-xl rounded-2xl p-5 border border-primary/20">
            <h3 className="font-display text-lg text-foreground mb-3 flex items-center gap-2">
              <Heart className="w-5 h-5 text-primary" />
              {t('synastry.result')}
            </h3>
            <div className="prose prose-sm dark:prose-invert max-w-none text-foreground/90 whitespace-pre-wrap leading-relaxed">
              {result}
            </div>
          </div>
          <Button variant="outline" className="w-full" onClick={reset}>
            <RefreshCw className="w-4 h-4 mr-2" />
            {t('synastry.newAnalysis')}
          </Button>
        </motion.div>
      ) : (
        <>
          {/* Sign Selectors */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-card/60 backdrop-blur-xl rounded-2xl p-5 border border-gold/15 space-y-4"
          >
            <SignSelector
              selectedSign={sign1}
              onSelect={setSign1}
              label={t('synastry.person1Sign')}
              language={language}
            />

            <div className="flex justify-center">
              <motion.div animate={{ scale: [1, 1.15, 1] }} transition={{ duration: 2, repeat: Infinity }}>
                <Heart className="w-6 h-6 text-primary fill-primary/30" />
              </motion.div>
            </div>

            <SignSelector
              selectedSign={sign2}
              onSelect={setSign2}
              label={t('synastry.person2Sign')}
              language={language}
            />
          </motion.div>

          {/* Error */}
          {error && (
            <div className="flex items-center gap-2 text-destructive text-sm bg-destructive/10 rounded-lg p-3">
              <AlertCircle className="w-4 h-4 shrink-0" />
              {error}
            </div>
          )}

          {/* Generate button */}
          <Button
            variant="mystical"
            size="lg"
            className="w-full"
            onClick={handleGenerate}
            disabled={!sign1 || !sign2 || isGenerating}
          >
            {isGenerating ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                {t('synastry.generating')}
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                {t('synastry.analyze')}
              </>
            )}
          </Button>

          {/* Streaming preview */}
          {isGenerating && result && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-card/60 backdrop-blur-xl rounded-2xl p-5 border border-primary/20"
            >
              <div className="flex items-center gap-2 mb-3">
                <Loader2 className="w-4 h-4 animate-spin text-primary" />
                <h3 className="font-display text-foreground">{t('synastry.generating')}</h3>
              </div>
              <div className="prose prose-sm dark:prose-invert max-w-none text-foreground/90 whitespace-pre-wrap leading-relaxed">
                {result}
              </div>
            </motion.div>
          )}
        </>
      )}
    </div>
  );
}
