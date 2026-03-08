import { useState } from 'react';
import { motion } from 'framer-motion';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useLanguage } from '@/contexts/LanguageContext';
import { NatalChartPanel } from './NatalChartPanel';
import { PersonalForecastPanel } from './PersonalForecastPanel';
import { Star, TrendingUp } from 'lucide-react';

type PersonalTab = 'natal' | 'forecast';

export function PersonalHoroscopePanel() {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<PersonalTab>('natal');

  return (
    <div className="space-y-4">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as PersonalTab)}>
          <TabsList className="w-full bg-card/60 border border-gold/10">
            <TabsTrigger value="natal" className="flex-1 text-xs gap-1.5">
              <Star className="w-3.5 h-3.5" />
              {t('personal.natalChart')}
            </TabsTrigger>
            <TabsTrigger value="forecast" className="flex-1 text-xs gap-1.5">
              <TrendingUp className="w-3.5 h-3.5" />
              {t('personal.forecast')}
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </motion.div>

      {activeTab === 'natal' && <NatalChartPanel />}
      {activeTab === 'forecast' && <PersonalForecastPanel />}
    </div>
  );
}
