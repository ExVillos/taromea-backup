import { useState } from 'react';
import { motion } from 'framer-motion';
import { Copy, Check, Sparkles, AlertTriangle, Target, Palette, Hash, Heart, Loader2 } from 'lucide-react';
import { useLanguage, Language } from '@/contexts/LanguageContext';
import { ZodiacInfo } from '@/utils/zodiacUtils';
import { toast } from '@/hooks/use-toast';

interface HoroscopeMainPanelProps {
  zodiacSign: ZodiacInfo | null;
  horoscope: string | null;
  theme: string | null;
  mood: string | null;
  watch: string | null;
  action: string | null;
  luckyNumber: number | null;
  luckyColor: string | null;
  compatibility: string | null;
  isLoading: boolean;
  error: string | null;
}

const localeMap: Record<Language, string> = {
  pl: 'pl-PL', en: 'en-US', de: 'de-DE', nl: 'nl-NL', ru: 'ru-RU',
  uk: 'uk-UA', pt: 'pt-BR', it: 'it-IT', es: 'es-ES', fr: 'fr-FR',
  sv: 'sv-SE', no: 'nb-NO',
};

export function HoroscopeMainPanel({
  zodiacSign,
  horoscope,
  theme,
  mood,
  watch,
  action,
  luckyNumber,
  luckyColor,
  compatibility,
  isLoading,
  error,
}: HoroscopeMainPanelProps) {
  const { language, t } = useLanguage();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!horoscope || !zodiacSign) return;
    const signName = zodiacSign.name[language] || zodiacSign.name.en;
    const text = [
      `${zodiacSign.symbol} ${signName}`,
      '',
      horoscope,
      '',
      theme ? `${t('horoscope.themeLabel')}: ${theme}` : '',
      action ? `${t('horoscope.actionLabel')}: ${action}` : '',
      watch ? `${t('horoscope.watchLabel')}: ${watch}` : '',
    ].filter(Boolean).join('\n');

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      toast({ title: t('horoscope.copied') });
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast({ title: t('horoscope.copyError'), variant: 'destructive' });
    }
  };

  if (isLoading) {
    return (
      <div className="bg-card/60 backdrop-blur-xl rounded-2xl p-6 border border-gold/10">
        <div className="flex flex-col items-center gap-3 py-8">
          <Loader2 className="w-8 h-8 animate-spin text-gold" />
          <span className="text-sm text-muted-foreground">{t('horoscope.loading')}</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-card/60 backdrop-blur-xl rounded-2xl p-6 border border-destructive/20">
        <p className="text-sm text-destructive text-center">{error}</p>
      </div>
    );
  }

  if (!zodiacSign || !horoscope) return null;

  const signName = zodiacSign.name[language] || zodiacSign.name.en;
  const today = new Date().toLocaleDateString(
    localeMap[language] || 'en-US',
    { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }
  );

  return (
    <motion.div
      key={zodiacSign.id}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-4"
    >
      {/* Header */}
      <div className="bg-gradient-to-br from-card/80 to-card/40 backdrop-blur-xl rounded-2xl p-5 border border-gold/15 relative overflow-hidden">
        {/* Subtle star accents */}
        <div className="absolute top-2 right-8 w-1 h-1 bg-gold/30 rounded-full" />
        <div className="absolute top-6 right-4 w-0.5 h-0.5 bg-gold/20 rounded-full" />
        <div className="absolute bottom-4 left-6 w-0.5 h-0.5 bg-primary/20 rounded-full" />

        <div className="flex items-center justify-between mb-3 relative">
          <div className="flex items-center gap-3">
            <span className="text-4xl" role="img" aria-label={signName}>{zodiacSign.symbol}</span>
            <div>
              <h2 className="font-display text-xl text-foreground">{signName}</h2>
              <p className="text-xs text-muted-foreground capitalize">{today}</p>
            </div>
          </div>
          <button
            onClick={handleCopy}
            className="p-2 rounded-lg hover:bg-muted/50 transition-colors"
            aria-label={t('horoscope.copy')}
          >
            {copied ? (
              <Check className="w-4 h-4 text-emerald-400" />
            ) : (
              <Copy className="w-4 h-4 text-muted-foreground" />
            )}
          </button>
        </div>

        {/* Theme & Mood badges */}
        <div className="flex flex-wrap gap-2 mb-4">
          {theme && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold/10 border border-gold/20 text-xs font-medium text-gold">
              <Sparkles className="w-3 h-3" />
              {theme}
            </span>
          )}
          {mood && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-xs font-medium text-primary">
              {mood}
            </span>
          )}
        </div>

        {/* Forecast */}
        <p className="text-sm text-foreground/90 leading-relaxed">
          {horoscope}
        </p>
      </div>

      {/* Action / Watch cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {action && (
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-emerald-500/5 border border-emerald-500/15 rounded-xl p-4"
          >
            <div className="flex items-center gap-2 mb-2">
              <Target className="w-4 h-4 text-emerald-400" />
              <span className="text-xs font-semibold text-emerald-400 uppercase tracking-wider">
                {t('horoscope.actionLabel')}
              </span>
            </div>
            <p className="text-sm text-foreground/80">{action}</p>
          </motion.div>
        )}

        {watch && (
          <motion.div
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.15 }}
            className="bg-amber-500/5 border border-amber-500/15 rounded-xl p-4"
          >
            <div className="flex items-center gap-2 mb-2">
              <AlertTriangle className="w-4 h-4 text-amber-400" />
              <span className="text-xs font-semibold text-amber-400 uppercase tracking-wider">
                {t('horoscope.watchLabel')}
              </span>
            </div>
            <p className="text-sm text-foreground/80">{watch}</p>
          </motion.div>
        )}
      </div>

      {/* Lucky details */}
      <div className="bg-card/40 backdrop-blur-sm rounded-xl p-4 border border-border/30">
        <div className="grid grid-cols-3 gap-3">
          <div className="flex flex-col items-center gap-1.5">
            <Hash className="w-4 h-4 text-gold/60" />
            <span className="text-xs text-muted-foreground">{t('horoscope.luckyNumber')}</span>
            <span className="text-lg font-display text-gold">{luckyNumber}</span>
          </div>
          <div className="flex flex-col items-center gap-1.5">
            <Palette className="w-4 h-4 text-gold/60" />
            <span className="text-xs text-muted-foreground">{t('horoscope.luckyColor')}</span>
            <span className="text-sm font-medium text-gold capitalize">{luckyColor}</span>
          </div>
          <div className="flex flex-col items-center gap-1.5">
            <Heart className="w-4 h-4 text-gold/60" />
            <span className="text-xs text-muted-foreground">{t('horoscope.compatibility')}</span>
            <span className="text-sm font-medium text-gold">{compatibility}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
