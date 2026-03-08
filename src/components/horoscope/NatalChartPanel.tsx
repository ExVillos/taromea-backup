import { motion } from 'framer-motion';
import { Sun, Moon, Compass, Flame, Sparkles, Shield, Target } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useNatalChart } from '@/hooks/useNatalChart';
import { Loader2 } from 'lucide-react';

export function NatalChartPanel() {
  const { t } = useLanguage();
  const { chartData, isLoading, error } = useNatalChart();

  if (isLoading) {
    return (
      <div className="bg-card/60 backdrop-blur-xl rounded-2xl p-6 border border-gold/15">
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

  if (!chartData) return null;

  const sections = [
    { icon: Sun, label: t('natal.sun'), sign: chartData.sunSign, desc: chartData.sunDescription, color: 'text-amber-400' },
    { icon: Moon, label: t('natal.moon'), sign: chartData.moonSign, desc: chartData.moonDescription, color: 'text-blue-300' },
    { icon: Compass, label: t('natal.ascendant'), sign: chartData.ascendant, desc: chartData.ascendantDescription, color: 'text-purple-400' },
    { icon: Flame, label: t('natal.element'), sign: chartData.dominantElement, desc: chartData.elementDescription, color: 'text-orange-400' },
  ];

  return (
    <div className="space-y-4">
      {/* Personality Snapshot */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-card/60 backdrop-blur-xl rounded-2xl p-5 border border-gold/15"
      >
        <div className="flex items-center gap-2 mb-3">
          <Sparkles className="w-5 h-5 text-gold" />
          <h3 className="font-display text-sm font-semibold">{t('natal.personality')}</h3>
        </div>
        <p className="text-sm text-muted-foreground leading-relaxed">{chartData.personalitySnapshot}</p>
      </motion.div>

      {/* Planets Grid */}
      <div className="grid grid-cols-1 gap-3">
        {sections.map((section, i) => (
          <motion.div
            key={section.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-card/60 backdrop-blur-xl rounded-2xl p-4 border border-gold/10"
          >
            <div className="flex items-center gap-2 mb-2">
              <section.icon className={`w-5 h-5 ${section.color}`} />
              <span className="text-xs text-muted-foreground">{section.label}</span>
              <span className="text-sm font-semibold ml-auto">{section.sign}</span>
            </div>
            <p className="text-xs text-muted-foreground/80 leading-relaxed">{section.desc}</p>
          </motion.div>
        ))}
      </div>

      {/* Strengths & Challenges */}
      <div className="grid grid-cols-2 gap-3">
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-card/60 backdrop-blur-xl rounded-2xl p-4 border border-emerald-500/15"
        >
          <div className="flex items-center gap-2 mb-2">
            <Shield className="w-4 h-4 text-emerald-400" />
            <h4 className="text-xs font-semibold">{t('natal.strengths')}</h4>
          </div>
          <ul className="space-y-1">
            {chartData.strengths.map((s, i) => (
              <li key={i} className="text-xs text-muted-foreground">• {s}</li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-card/60 backdrop-blur-xl rounded-2xl p-4 border border-amber-500/15"
        >
          <div className="flex items-center gap-2 mb-2">
            <Target className="w-4 h-4 text-amber-400" />
            <h4 className="text-xs font-semibold">{t('natal.challenges')}</h4>
          </div>
          <ul className="space-y-1">
            {chartData.challenges.map((c, i) => (
              <li key={i} className="text-xs text-muted-foreground">• {c}</li>
            ))}
          </ul>
        </motion.div>
      </div>

      {/* Life Theme */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-gradient-to-r from-gold/5 to-primary/5 rounded-2xl p-4 border border-gold/15"
      >
        <div className="flex items-center gap-2 mb-2">
          <Sparkles className="w-4 h-4 text-gold" />
          <h4 className="text-xs font-semibold">{t('natal.lifeTheme')}</h4>
        </div>
        <p className="text-sm text-muted-foreground leading-relaxed">{chartData.lifeTheme}</p>
      </motion.div>

      {/* Key Aspects */}
      {chartData.keyAspects?.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-card/60 backdrop-blur-xl rounded-2xl p-4 border border-gold/10"
        >
          <h4 className="text-xs font-semibold mb-2">{t('natal.keyAspects')}</h4>
          <div className="space-y-1">
            {chartData.keyAspects.map((aspect, i) => (
              <p key={i} className="text-xs text-muted-foreground">✦ {aspect}</p>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
}
