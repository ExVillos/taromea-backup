import { motion } from 'framer-motion';
import { Crown, GraduationCap, Award } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/contexts/LanguageContext';
import type { CourseLevel } from '@/data/tarotCourse/types';
import { COURSE_LEVEL_CONFIG } from '@/data/tarotCourse/types';

interface CourseLevelSelectorProps {
  value: CourseLevel;
  onChange: (level: CourseLevel) => void;
}

const LEVEL_LABELS: Record<string, Record<CourseLevel, string>> = {
  pl: { basic: 'Podstawowy', advanced: 'Zaawansowany', expert: 'Ekspercki' },
  en: { basic: 'Basic', advanced: 'Advanced', expert: 'Expert' },
  de: { basic: 'Grundkurs', advanced: 'Fortgeschritten', expert: 'Experte' },
  fr: { basic: 'Basique', advanced: 'Avancé', expert: 'Expert' },
  es: { basic: 'Básico', advanced: 'Avanzado', expert: 'Experto' },
  it: { basic: 'Base', advanced: 'Avanzato', expert: 'Esperto' },
  pt: { basic: 'Básico', advanced: 'Avançado', expert: 'Especialista' },
  nl: { basic: 'Basis', advanced: 'Gevorderd', expert: 'Expert' },
  ru: { basic: 'Базовый', advanced: 'Продвинутый', expert: 'Экспертный' },
  uk: { basic: 'Базовий', advanced: 'Просунутий', expert: 'Експертний' },
  sv: { basic: 'Grundläggande', advanced: 'Avancerad', expert: 'Expert' },
  no: { basic: 'Grunnleggende', advanced: 'Avansert', expert: 'Ekspert' },
};

const LEVEL_DESCS: Record<string, Record<CourseLevel, string>> = {
  pl: { basic: '50 lekcji, 10 modułów', advanced: '100 lekcji, 20 modułów', expert: '150 lekcji, 30 modułów' },
  en: { basic: '50 lessons, 10 modules', advanced: '100 lessons, 20 modules', expert: '150 lessons, 30 modules' },
  de: { basic: '50 Lektionen, 10 Module', advanced: '100 Lektionen, 20 Module', expert: '150 Lektionen, 30 Module' },
  fr: { basic: '50 leçons, 10 modules', advanced: '100 leçons, 20 modules', expert: '150 leçons, 30 modules' },
  es: { basic: '50 lecciones, 10 módulos', advanced: '100 lecciones, 20 módulos', expert: '150 lecciones, 30 módulos' },
  it: { basic: '50 lezioni, 10 moduli', advanced: '100 lezioni, 20 moduli', expert: '150 lezioni, 30 moduli' },
  pt: { basic: '50 lições, 10 módulos', advanced: '100 lições, 20 módulos', expert: '150 lições, 30 módulos' },
  nl: { basic: '50 lessen, 10 modules', advanced: '100 lessen, 20 modules', expert: '150 lessen, 30 modules' },
  ru: { basic: '50 уроков, 10 модулей', advanced: '100 уроков, 20 модулей', expert: '150 уроков, 30 модулей' },
  uk: { basic: '50 уроків, 10 модулів', advanced: '100 уроків, 20 модулів', expert: '150 уроків, 30 модулів' },
  sv: { basic: '50 lektioner, 10 moduler', advanced: '100 lektioner, 20 moduler', expert: '150 lektioner, 30 moduler' },
  no: { basic: '50 leksjoner, 10 moduler', advanced: '100 leksjoner, 20 moduler', expert: '150 leksjoner, 30 moduler' },
};

const LEVEL_ICONS: Record<CourseLevel, React.ReactNode> = {
  basic: <GraduationCap className="w-5 h-5" />,
  advanced: <Award className="w-5 h-5" />,
  expert: <Crown className="w-5 h-5" />,
};

const LEVEL_COLORS: Record<CourseLevel, { active: string; border: string; icon: string }> = {
  basic: { active: 'bg-green-500/10 border-green-500/40', border: 'border-green-500/15', icon: 'text-green-400' },
  advanced: { active: 'bg-gold/10 border-gold/40', border: 'border-gold/15', icon: 'text-gold' },
  expert: { active: 'bg-cosmic-purple/10 border-cosmic-purple/40', border: 'border-cosmic-purple/15', icon: 'text-cosmic-purple' },
};

const levels: CourseLevel[] = ['basic', 'advanced', 'expert'];

export function CourseLevelSelector({ value, onChange }: CourseLevelSelectorProps) {
  const { language } = useLanguage();
  const labels = LEVEL_LABELS[language] || LEVEL_LABELS.en;
  const descs = LEVEL_DESCS[language] || LEVEL_DESCS.en;

  return (
    <div className="flex gap-2">
      {levels.map((level, i) => {
        const isActive = value === level;
        const colors = LEVEL_COLORS[level];
        return (
          <motion.button
            key={level}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            onClick={() => onChange(level)}
            className={cn(
              "flex-1 p-3 rounded-xl border transition-all text-center",
              isActive ? colors.active : `${colors.border} bg-card/30 hover:bg-card/50`
            )}
          >
            <div className={cn("flex justify-center mb-1", isActive ? colors.icon : "text-muted-foreground")}>
              {LEVEL_ICONS[level]}
            </div>
            <div className={cn("font-display text-xs", isActive ? "text-foreground" : "text-muted-foreground")}>
              {labels[level]}
            </div>
            <div className="text-[0.625rem] text-muted-foreground mt-0.5">
              {descs[level]}
            </div>
          </motion.button>
        );
      })}
    </div>
  );
}
