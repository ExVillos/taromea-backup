import { motion } from 'framer-motion';
import { MessageSquare, Layout } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';

interface HoroscopeTarotCTAProps {
  onNavigateToChat?: () => void;
  onSelectSpread?: (spreadId: string) => void;
  selectedSignId?: string;
}

export function HoroscopeTarotCTA({ onNavigateToChat, onSelectSpread, selectedSignId }: HoroscopeTarotCTAProps) {
  const { t } = useLanguage();

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="grid grid-cols-2 gap-3"
    >
      <Button
        variant="outline"
        className="h-auto py-3.5 px-4 flex flex-col items-center gap-2 border-gold/20 hover:border-gold/40 hover:bg-gold/5 hover:shadow-md hover:shadow-gold/5 rounded-2xl transition-all duration-300"
        onClick={onNavigateToChat}
      >
        <MessageSquare className="w-5 h-5 text-gold/70" />
        <span className="text-xs font-medium text-center leading-tight">
          {t('horoscope.askTarot')}
        </span>
      </Button>
      <Button
        variant="outline"
        className="h-auto py-3.5 px-4 flex flex-col items-center gap-2 border-gold/20 hover:border-gold/40 hover:bg-gold/5 hover:shadow-md hover:shadow-gold/5 rounded-2xl transition-all duration-300"
        onClick={() => selectedSignId && onSelectSpread?.(selectedSignId)}
      >
        <Layout className="w-5 h-5 text-gold/70" />
        <span className="text-xs font-medium text-center leading-tight">
          {t('horoscope.spreadsForSign')}
        </span>
      </Button>
    </motion.div>
  );
}
