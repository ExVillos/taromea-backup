import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp, User, Loader2 } from 'lucide-react';
import { useProfile } from '@/hooks/useProfile';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { getZodiacSign } from '@/utils/zodiacUtils';
import { loadFromLocalCache } from '@/hooks/useHoroscopeCache';

interface HoroscopeCardProps {
  delay?: number;
  onOpenProfile?: () => void;
  onOpenHoroscope?: () => void;
}

function getHomeCacheKey(date: string, sign: string, lang: string) {
  return `horoscope_home_${date}_${sign}_${lang}`;
}

function getTodayDate() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

interface HomeCacheData {
  horoscope: string;
  signName: string;
  signSymbol: string;
  luckyNumber: number | null;
  luckyColor: string | null;
  compatibility: string | null;
}

export function HoroscopeCard({ delay = 0, onOpenProfile, onOpenHoroscope }: HoroscopeCardProps) {
  const { profile, loading: profileLoading } = useProfile();
  const { language, t } = useLanguage();
  const [isExpanded, setIsExpanded] = useState(false);
  const [cachedData, setCachedData] = useState<HomeCacheData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const hasBirthDate = !!profile?.birth_date;

  useEffect(() => {
    if (profileLoading || !profile?.birth_date) {
      setIsLoading(false);
      return;
    }

    const zodiacSign = getZodiacSign(profile.birth_date);
    if (!zodiacSign) {
      setIsLoading(false);
      return;
    }

    const today = getTodayDate();
    const homeKey = getHomeCacheKey(today, zodiacSign.id, language);

    // Try home cache first
    try {
      const raw = localStorage.getItem(homeKey);
      if (raw) {
        setCachedData(JSON.parse(raw));
        setIsLoading(false);
        return;
      }
    } catch {}

    // Try the main horoscope cache (daily/general)
    const mainCache = loadFromLocalCache(zodiacSign.id, language, 'daily', 'general');
    if (mainCache?.horoscope) {
      const signName = zodiacSign.name[language] || zodiacSign.name.en;
      const homeData: HomeCacheData = {
        horoscope: mainCache.horoscope,
        signName,
        signSymbol: zodiacSign.symbol,
        luckyNumber: mainCache.luckyNumber,
        luckyColor: mainCache.luckyColor,
        compatibility: mainCache.compatibility,
      };
      setCachedData(homeData);
      // Save to home cache for faster access
      try {
        localStorage.setItem(homeKey, JSON.stringify(homeData));
      } catch {}
      setIsLoading(false);
      return;
    }

    // No cache available — show loading briefly then allow click-through
    setIsLoading(false);
  }, [profile?.birth_date, profileLoading, language]);

  // If user hasn't provided birth date
  if (!hasBirthDate && !profileLoading) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay }}
        className="bg-card/60 backdrop-blur-xl rounded-2xl p-4 border border-gold/10"
      >
        <div className="flex items-center gap-3 mb-3">
          <span className="text-2xl">✨</span>
          <h3 className="font-display text-foreground text-sm">
            {t('horoscope.title')}
          </h3>
        </div>
        
        <p className="text-sm text-muted-foreground mb-3">
          {t('horoscope.noBirthDate')}
        </p>
        
        <Button 
          variant="outline" 
          size="sm" 
          onClick={onOpenProfile}
          className="w-full"
        >
          <User className="w-4 h-4 mr-2" />
          {t('horoscope.completeProfile')}
        </Button>
      </motion.div>
    );
  }

  if (profileLoading || isLoading) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay }}
        className="bg-card/60 backdrop-blur-xl rounded-2xl p-4 border border-gold/10"
      >
        <div className="flex items-center gap-3">
          <Loader2 className="w-5 h-5 animate-spin text-gold" />
          <span className="text-sm text-muted-foreground">{t('horoscope.loading')}</span>
        </div>
      </motion.div>
    );
  }

  // No cached data but has birth date — show clickable card to open horoscope
  if (!cachedData) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay }}
        className="bg-card/60 backdrop-blur-xl rounded-2xl p-4 border border-gold/10 cursor-pointer"
        onClick={onOpenHoroscope}
      >
        <div className="flex items-center gap-3">
          <span className="text-2xl">✨</span>
          <div>
            <h3 className="font-display text-foreground text-sm">
              {t('horoscope.title')}
            </h3>
            <p className="text-xs text-muted-foreground">
              {t('horoscope.loading')}
            </p>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className="bg-card/60 backdrop-blur-xl rounded-2xl p-4 border border-gold/10 cursor-pointer"
      onClick={onOpenHoroscope}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="text-2xl">{cachedData.signSymbol}</span>
          <div>
            <h3 className="font-display text-foreground text-sm">
              {t('horoscope.title')}
            </h3>
            <p className="text-xs text-muted-foreground">
              {t('horoscope.yourSign')}: <span className="text-gold">{cachedData.signName}</span>
            </p>
          </div>
        </div>
        
        <button
          onClick={(e) => { e.stopPropagation(); setIsExpanded(!isExpanded); }}
          className="p-1.5 rounded-lg hover:bg-muted/50 transition-colors"
        >
          {isExpanded ? (
            <ChevronUp className="w-4 h-4 text-muted-foreground" />
          ) : (
            <ChevronDown className="w-4 h-4 text-muted-foreground" />
          )}
        </button>
      </div>

      {/* Horoscope text */}
      <p className="text-sm text-foreground/90 leading-relaxed mb-3">
        "{cachedData.horoscope}"
      </p>

      {/* Expanded details */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="space-y-2 pt-3 border-t border-gold/10"
          >
            {cachedData.luckyNumber != null && (
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">{t('horoscope.luckyNumber')}</span>
                <span className="text-gold font-medium">{cachedData.luckyNumber}</span>
              </div>
            )}
            
            {cachedData.luckyColor && (
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">{t('horoscope.luckyColor')}</span>
                <span className="text-gold font-medium capitalize">{cachedData.luckyColor}</span>
              </div>
            )}
            
            {cachedData.compatibility && (
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">{t('horoscope.compatibility')}</span>
                <span className="text-gold font-medium">{cachedData.compatibility}</span>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
