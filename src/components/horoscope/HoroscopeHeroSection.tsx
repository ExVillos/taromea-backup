import { motion } from 'framer-motion';
import { Zap } from 'lucide-react';
import { useLanguage, Language } from '@/contexts/LanguageContext';
import { ZodiacInfo } from '@/utils/zodiacUtils';

interface HoroscopeHeroSectionProps {
  zodiacSign: ZodiacInfo;
  energyPoints: string[] | null;
}

const localeMap: Record<Language, string> = {
  pl: 'pl-PL', en: 'en-US', de: 'de-DE', nl: 'nl-NL', ru: 'ru-RU',
  uk: 'uk-UA', pt: 'pt-BR', it: 'it-IT', es: 'es-ES', fr: 'fr-FR',
  sv: 'sv-SE', no: 'nb-NO',
};

const elementGradient: Record<string, string> = {
  fire: 'from-red-500/8 via-orange-500/5 to-transparent',
  earth: 'from-emerald-500/8 via-amber-500/5 to-transparent',
  air: 'from-sky-500/8 via-violet-500/5 to-transparent',
  water: 'from-blue-500/8 via-cyan-500/5 to-transparent',
};

export function HoroscopeHeroSection({ zodiacSign, energyPoints }: HoroscopeHeroSectionProps) {
  const { language, t } = useLanguage();
  const signName = zodiacSign.name[language] || zodiacSign.name.en;
  const today = new Date().toLocaleDateString(
    localeMap[language] || 'en-US',
    { weekday: 'long', day: 'numeric', month: 'long' }
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gradient-to-br from-card/80 to-card/40 backdrop-blur-xl rounded-2xl p-5 border border-gold/25 relative overflow-hidden shadow-lg shadow-gold/5"
    >
      {/* Element-based radial glow */}
      <div className={`absolute inset-0 bg-radial-gradient ${elementGradient[zodiacSign.element]} pointer-events-none`} 
        style={{ background: `radial-gradient(circle at 30% 30%, hsl(43 74% 49% / 0.06), transparent 70%)` }} 
      />
      
      {/* Decorative dots */}
      <div className="absolute top-3 right-10 w-1 h-1 bg-gold/30 rounded-full" />
      <div className="absolute top-6 right-6 w-0.5 h-0.5 bg-gold/20 rounded-full" />
      <div className="absolute bottom-4 left-6 w-0.5 h-0.5 bg-primary/20 rounded-full" />

      <div className="flex items-center gap-4 mb-3 relative">
        <span className="text-6xl drop-shadow-[0_0_12px_hsl(43_74%_49%/0.35)]">{zodiacSign.symbol}</span>
        <div>
          <h2 className="font-display text-xl text-foreground">{signName}</h2>
          <p className="text-xs text-muted-foreground capitalize">{today}</p>
        </div>
      </div>

      {energyPoints && energyPoints.length > 0 && (
        <div className="space-y-2 relative">
          <h3 className="text-xs font-semibold text-gold uppercase tracking-wider flex items-center gap-1.5">
            <Zap className="w-3.5 h-3.5" />
            {t('horoscope.energyOfDay')}
          </h3>
          <ul className="space-y-1.5">
            {energyPoints.map((point, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-foreground/80">
                <span className="text-gold/60 mt-0.5 text-xs">•</span>
                {point}
              </li>
            ))}
          </ul>
        </div>
      )}
    </motion.div>
  );
}
