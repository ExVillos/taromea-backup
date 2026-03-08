import { motion } from 'framer-motion';
import { zodiacSigns, ZodiacSign } from '@/utils/zodiacUtils';
import { useLanguage } from '@/contexts/LanguageContext';
import { cn } from '@/lib/utils';

interface HoroscopeSignGridProps {
  selectedSign: ZodiacSign | null;
  userSign: ZodiacSign | null;
  onSelectSign: (sign: ZodiacSign) => void;
}

const monthNames: Record<string, string[]> = {
  en: ['', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  pl: ['', 'Sty', 'Lut', 'Mar', 'Kwi', 'Maj', 'Cze', 'Lip', 'Sie', 'Wrz', 'Paź', 'Lis', 'Gru'],
  de: ['', 'Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez'],
  fr: ['', 'Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Jun', 'Jul', 'Aoû', 'Sep', 'Oct', 'Nov', 'Déc'],
  es: ['', 'Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'],
  it: ['', 'Gen', 'Feb', 'Mar', 'Apr', 'Mag', 'Giu', 'Lug', 'Ago', 'Set', 'Ott', 'Nov', 'Dic'],
  pt: ['', 'Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'],
  nl: ['', 'Jan', 'Feb', 'Mrt', 'Apr', 'Mei', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dec'],
  ru: ['', 'Янв', 'Фев', 'Мар', 'Апр', 'Май', 'Июн', 'Июл', 'Авг', 'Сен', 'Окт', 'Ноя', 'Дек'],
  uk: ['', 'Січ', 'Лют', 'Бер', 'Кві', 'Тра', 'Чер', 'Лип', 'Сер', 'Вер', 'Жов', 'Лис', 'Гру'],
  sv: ['', 'Jan', 'Feb', 'Mar', 'Apr', 'Maj', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dec'],
  no: ['', 'Jan', 'Feb', 'Mar', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Des'],
};

function formatDateRange(start: { month: number; day: number }, end: { month: number; day: number }, lang: string) {
  const months = monthNames[lang] || monthNames.en;
  return `${months[start.month]} ${start.day} – ${months[end.month]} ${end.day}`;
}

const elementGlow: Record<string, string> = {
  fire: 'shadow-red-500/15',
  earth: 'shadow-emerald-500/15',
  air: 'shadow-sky-500/15',
  water: 'shadow-blue-500/15',
};

export function HoroscopeSignGrid({ selectedSign, userSign, onSelectSign }: HoroscopeSignGridProps) {
  const { language, t } = useLanguage();

  return (
    <div className="space-y-3">
      <h3 className="text-xs font-semibold text-gold/70 uppercase tracking-widest px-1">
        {t('horoscope.selectSign')}
      </h3>
      <div
        className="grid grid-cols-3 gap-2.5 sm:grid-cols-4"
        role="radiogroup"
        aria-label="Zodiac signs"
      >
        {zodiacSigns.map((sign, index) => {
          const isSelected = selectedSign === sign.id;
          const isUserSign = userSign === sign.id;
          const signName = sign.name[language] || sign.name.en;
          const dateRange = formatDateRange(sign.dateRange.start, sign.dateRange.end, language);

          return (
            <motion.button
              key={sign.id}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.03 }}
              whileTap={{ scale: 0.93 }}
              onClick={() => onSelectSign(sign.id)}
              role="radio"
              aria-checked={isSelected}
              aria-label={signName}
              className={cn(
                'relative flex flex-col items-center gap-1 p-3 rounded-2xl border transition-all duration-300',
                isSelected
                  ? `bg-gold/10 border-gold/40 shadow-lg ${elementGlow[sign.element]} ring-1 ring-gold/20`
                  : 'bg-card/30 border-gold/10 hover:border-gold/25 hover:bg-card/50 hover:shadow-md hover:shadow-gold/5'
              )}
            >
              {isUserSign && (
                <span
                  className="absolute -top-1.5 -right-1.5 text-[0.5rem] bg-gold text-background rounded-full w-4 h-4 flex items-center justify-center font-bold shadow-sm shadow-gold/30"
                  aria-label="Your sign"
                >
                  ★
                </span>
              )}
              <span className={cn(
                'text-3xl leading-none transition-all duration-300',
                isSelected ? 'text-gold scale-110 drop-shadow-[0_0_8px_hsl(43_74%_49%/0.4)]' : 'text-gold/60'
              )}>
                {sign.symbol}
              </span>
              <span className={cn(
                'text-[0.6875rem] font-semibold truncate w-full text-center',
                isSelected ? 'text-gold' : 'text-foreground/70'
              )}>
                {signName}
              </span>
              <span className={cn(
                'text-[9px] truncate w-full text-center',
                isSelected ? 'text-gold/60' : 'text-muted-foreground/50'
              )}>
                {dateRange}
              </span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
