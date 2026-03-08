import { motion } from 'framer-motion';
import { Target, AlertTriangle, Eye, Sparkles, Palette, Hash, Heart, Copy, Check } from 'lucide-react';
import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { ZodiacInfo } from '@/utils/zodiacUtils';
import { toast } from '@/hooks/use-toast';

interface HoroscopeDailyPanelProps {
  zodiacSign: ZodiacInfo | null;
  theme: string | null;
  mood: string | null;
  watch: string | null;
  action: string | null;
  focusArea: string | null;
  tarotSuggestion: string | null;
  luckyNumber: number | null;
  luckyColor: string | null;
  compatibility: string | null;
  horoscope: string | null;
}

export function HoroscopeDailyPanel({
  zodiacSign, theme, mood, watch, action, focusArea, tarotSuggestion,
  luckyNumber, luckyColor, compatibility, horoscope
}: HoroscopeDailyPanelProps) {
  const { language, t } = useLanguage();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!horoscope || !zodiacSign) return;
    const signName = zodiacSign.name[language] || zodiacSign.name.en;
    const text = [
      `${zodiacSign.symbol} ${signName}`,
      '', horoscope, '',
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

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-4"
    >
      {/* Horoscope description */}
      {horoscope && (
        <div className="bg-card/60 backdrop-blur-xl rounded-2xl p-4 border border-gold/15 shadow-sm shadow-gold/5">
          <p className="text-sm text-foreground/90 leading-relaxed italic">
            „{horoscope}"
          </p>
        </div>
      )}

      {/* Theme & Mood + Focus + Copy */}
      <div className="bg-card/60 backdrop-blur-xl rounded-2xl p-4 border border-gold/15 shadow-sm shadow-gold/5">
        <div className="flex items-center justify-between mb-3">
          <div className="flex flex-wrap gap-2">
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
          <button onClick={handleCopy} className="p-2 rounded-lg hover:bg-muted/50 transition-colors">
            {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-muted-foreground" />}
          </button>
        </div>

        {focusArea && (
          <div className="flex items-center gap-2 mb-3">
            <Eye className="w-4 h-4 text-gold/60" />
            <span className="text-xs text-muted-foreground">{t('horoscope.focusArea')}:</span>
            <span className="text-sm font-medium text-foreground">{focusArea}</span>
          </div>
        )}

        {tarotSuggestion && (
          <div className="bg-primary/5 border border-primary/10 rounded-xl p-3 mt-2">
            <div className="flex items-center gap-2 mb-1">
              <Sparkles className="w-3.5 h-3.5 text-primary" />
              <span className="text-xs font-semibold text-primary uppercase tracking-wider">
                {t('horoscope.tarotSuggestion')}
              </span>
            </div>
            <p className="text-sm text-foreground/80">{tarotSuggestion}</p>
          </div>
        )}
      </div>

      {/* Action / Watch cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {action && (
          <div className="bg-emerald-500/5 border border-emerald-500/15 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <Target className="w-4 h-4 text-emerald-400" />
              <span className="text-xs font-semibold text-emerald-400 uppercase tracking-wider">
                {t('horoscope.actionLabel')}
              </span>
            </div>
            <p className="text-sm text-foreground/80">{action}</p>
          </div>
        )}
        {watch && (
          <div className="bg-amber-500/5 border border-amber-500/15 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <AlertTriangle className="w-4 h-4 text-amber-400" />
              <span className="text-xs font-semibold text-amber-400 uppercase tracking-wider">
                {t('horoscope.watchLabel')}
              </span>
            </div>
            <p className="text-sm text-foreground/80">{watch}</p>
          </div>
        )}
      </div>

      {/* Lucky details */}
      <div className="bg-card/40 backdrop-blur-sm rounded-2xl p-4 border border-gold/15 shadow-sm shadow-gold/5">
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
