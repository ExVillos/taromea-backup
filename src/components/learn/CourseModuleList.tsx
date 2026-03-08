import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Award, Crown, Lock, GraduationCap, ChevronDown, ChevronUp, Brain, ClipboardCheck } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/hooks/useAuth';
import { useLearnProgress } from '@/hooks/useLearnProgress';
import { useSubscription } from '@/hooks/useSubscription';
import { UpgradeModal } from '@/components/premium/UpgradeModal';
import { loadLessons, loadExercises, MODULE_ICONS, LESSONS_PER_MODULE, getTotalLessons, getTotalModules } from '@/data/tarotCourse';
import type { TarotCourseLesson, ExerciseBlock, CourseLevel } from '@/data/tarotCourse';
import { toast } from '@/hooks/use-toast';

interface CourseModuleListProps {
  onSelectLesson: (lesson: TarotCourseLesson) => void;
  onSelectExercise: (block: ExerciseBlock) => void;
  onStartExam: (moduleIndex: number, questions: ExerciseBlock['quiz']) => void;
  courseLevel: CourseLevel;
}

// Module name translations
const MODULE_NAMES: Record<string, Record<number, string>> = {
  pl: { 1: 'Fundamenty', 2: 'Wielkie Arkana cz. 1', 3: 'Wielkie Arkana cz. 2', 4: 'Wielkie Arkana cz. 3', 5: 'Małe Arkana – wstęp', 6: 'Małe Arkana – cd.', 7: 'Karty dworskie', 8: 'Karty odwrócone i numerologia', 9: 'Podstawowe rozkłady', 10: 'Praca intuicyjna', 11: 'Symbolika uniwersalna', 12: 'Archetypy – cień i integracja', 13: 'Rozwój duchowy i transformacja', 14: 'Podróże bohatera', 15: 'Żywioły – ogień i woda', 16: 'Żywioły – powietrze i ziemia', 17: 'Numerologia w Małych Arkanach', 18: 'Astrologia i Tarot', 19: 'Rozkłady zaawansowane', 20: 'Tarot psychologiczny', 21: 'Historia systemów tarotowych', 22: 'Kabała i Drzewo Życia', 23: 'Ezoteryka i mistycyzm', 24: 'Alchemia i hermetyzm', 25: 'Wielowarstwowa analiza', 26: 'Astrologia zaawansowana', 27: 'Psychologia głębi', 28: 'Praca terapeutyczna', 29: 'Profesjonalna praktyka', 30: 'Nauczanie i mistrzostwo' },
  en: { 1: 'Foundations', 2: 'Major Arcana pt. 1', 3: 'Major Arcana pt. 2', 4: 'Major Arcana pt. 3', 5: 'Minor Arcana – intro', 6: 'Minor Arcana – cont.', 7: 'Court Cards', 8: 'Reversed Cards & Numerology', 9: 'Basic Spreads', 10: 'Intuitive Work', 11: 'Universal Symbolism', 12: 'Archetypes – Shadow & Integration', 13: 'Spiritual Growth & Transformation', 14: 'Hero\'s Journey', 15: 'Elements – Fire & Water', 16: 'Elements – Air & Earth', 17: 'Numerology in Minor Arcana', 18: 'Astrology & Tarot', 19: 'Advanced Spreads', 20: 'Psychological Tarot', 21: 'History of Tarot Systems', 22: 'Kabbalah & Tree of Life', 23: 'Esoterica & Mysticism', 24: 'Alchemy & Hermeticism', 25: 'Multi-layered Analysis', 26: 'Advanced Astrology', 27: 'Depth Psychology', 28: 'Therapeutic Work', 29: 'Professional Practice', 30: 'Teaching & Mastery' },
  de: { 1: 'Grundlagen', 2: 'Große Arkana Teil 1', 3: 'Große Arkana Teil 2', 4: 'Große Arkana Teil 3', 5: 'Kleine Arkana – Einführung', 6: 'Kleine Arkana – Forts.', 7: 'Hofkarten', 8: 'Umgekehrte Karten & Numerologie', 9: 'Grundlegende Legemuster', 10: 'Intuitive Arbeit', 11: 'Universelle Symbolik', 12: 'Archetypen – Schatten & Integration', 13: 'Spirituelles Wachstum', 14: 'Heldenreise', 15: 'Elemente – Feuer & Wasser', 16: 'Elemente – Luft & Erde', 17: 'Numerologie in Kleinen Arkana', 18: 'Astrologie & Tarot', 19: 'Fortgeschrittene Legemuster', 20: 'Psychologisches Tarot', 21: 'Geschichte der Tarot-Systeme', 22: 'Kabbala & Lebensbaum', 23: 'Esoterik & Mystik', 24: 'Alchemie & Hermetik', 25: 'Mehrschichtige Analyse', 26: 'Fortgeschrittene Astrologie', 27: 'Tiefenpsychologie', 28: 'Therapeutische Arbeit', 29: 'Professionelle Praxis', 30: 'Lehren & Meisterschaft' },
  fr: { 1: 'Fondamentaux', 2: 'Arcanes Majeurs pt. 1', 3: 'Arcanes Majeurs pt. 2', 4: 'Arcanes Majeurs pt. 3', 5: 'Arcanes Mineurs – intro', 6: 'Arcanes Mineurs – suite', 7: 'Cartes de Cour', 8: 'Cartes Inversées & Numérologie', 9: 'Tirages de Base', 10: 'Travail Intuitif', 11: 'Symbolisme universel', 12: 'Archétypes – Ombre & Intégration', 13: 'Croissance spirituelle', 14: 'Voyage du héros', 15: 'Éléments – Feu & Eau', 16: 'Éléments – Air & Terre', 17: 'Numérologie des Arcanes Mineurs', 18: 'Astrologie & Tarot', 19: 'Tirages avancés', 20: 'Tarot psychologique', 21: 'Histoire des systèmes de Tarot', 22: 'Kabbale & Arbre de Vie', 23: 'Ésotérisme & Mysticisme', 24: 'Alchimie & Hermétisme', 25: 'Analyse multicouche', 26: 'Astrologie avancée', 27: 'Psychologie des profondeurs', 28: 'Travail thérapeutique', 29: 'Pratique professionnelle', 30: 'Enseignement & Maîtrise' },
  es: { 1: 'Fundamentos', 2: 'Arcanos Mayores pt. 1', 3: 'Arcanos Mayores pt. 2', 4: 'Arcanos Mayores pt. 3', 5: 'Arcanos Menores – intro', 6: 'Arcanos Menores – cont.', 7: 'Cartas de Corte', 8: 'Cartas Invertidas y Numerología', 9: 'Tiradas Básicas', 10: 'Trabajo Intuitivo', 11: 'Simbolismo universal', 12: 'Arquetipos – Sombra e Integración', 13: 'Crecimiento espiritual', 14: 'Viaje del héroe', 15: 'Elementos – Fuego y Agua', 16: 'Elementos – Aire y Tierra', 17: 'Numerología en Arcanos Menores', 18: 'Astrología y Tarot', 19: 'Tiradas avanzadas', 20: 'Tarot psicológico', 21: 'Historia de los sistemas de Tarot', 22: 'Cábala y Árbol de la Vida', 23: 'Esoterismo y Misticismo', 24: 'Alquimia y Hermetismo', 25: 'Análisis multicapa', 26: 'Astrología avanzada', 27: 'Psicología profunda', 28: 'Trabajo terapéutico', 29: 'Práctica profesional', 30: 'Enseñanza y Maestría' },
  it: { 1: 'Fondamenti', 2: 'Arcani Maggiori pt. 1', 3: 'Arcani Maggiori pt. 2', 4: 'Arcani Maggiori pt. 3', 5: 'Arcani Minori – intro', 6: 'Arcani Minori – cont.', 7: 'Carte di Corte', 8: 'Carte Invertite e Numerologia', 9: 'Stese di Base', 10: 'Lavoro Intuitivo', 11: 'Simbolismo universale', 12: 'Archetipi – Ombra e Integrazione', 13: 'Crescita spirituale', 14: 'Viaggio dell\'eroe', 15: 'Elementi – Fuoco e Acqua', 16: 'Elementi – Aria e Terra', 17: 'Numerologia negli Arcani Minori', 18: 'Astrologia e Tarocchi', 19: 'Stese avanzate', 20: 'Tarocchi psicologici', 21: 'Storia dei sistemi di Tarocchi', 22: 'Cabala e Albero della Vita', 23: 'Esoterismo e Misticismo', 24: 'Alchimia ed Ermetismo', 25: 'Analisi multistrato', 26: 'Astrologia avanzata', 27: 'Psicologia del profondo', 28: 'Lavoro terapeutico', 29: 'Pratica professionale', 30: 'Insegnamento e Maestria' },
  pt: { 1: 'Fundamentos', 2: 'Arcanos Maiores pt. 1', 3: 'Arcanos Maiores pt. 2', 4: 'Arcanos Maiores pt. 3', 5: 'Arcanos Menores – intro', 6: 'Arcanos Menores – cont.', 7: 'Cartas da Corte', 8: 'Cartas Invertidas e Numerologia', 9: 'Tiragens Básicas', 10: 'Trabalho Intuitivo', 11: 'Simbolismo universal', 12: 'Arquétipos – Sombra e Integração', 13: 'Crescimento espiritual', 14: 'Jornada do herói', 15: 'Elementos – Fogo e Água', 16: 'Elementos – Ar e Terra', 17: 'Numerologia nos Arcanos Menores', 18: 'Astrologia e Tarot', 19: 'Tiragens avançadas', 20: 'Tarot psicológico', 21: 'História dos sistemas de Tarot', 22: 'Cabala e Árvore da Vida', 23: 'Esoterismo e Misticismo', 24: 'Alquimia e Hermetismo', 25: 'Análise multicamada', 26: 'Astrologia avançada', 27: 'Psicologia profunda', 28: 'Trabalho terapêutico', 29: 'Prática profissional', 30: 'Ensino e Maestria' },
  nl: { 1: 'Grondbeginselen', 2: 'Grote Arcana deel 1', 3: 'Grote Arcana deel 2', 4: 'Grote Arcana deel 3', 5: 'Kleine Arcana – intro', 6: 'Kleine Arcana – vervolg', 7: 'Hofkaarten', 8: 'Omgekeerde Kaarten & Numerologie', 9: 'Basis Leggingen', 10: 'Intuïtief Werk', 11: 'Universele symboliek', 12: 'Archetypen – Schaduw & Integratie', 13: 'Spirituele groei', 14: 'Heldenreis', 15: 'Elementen – Vuur & Water', 16: 'Elementen – Lucht & Aarde', 17: 'Numerologie in Kleine Arcana', 18: 'Astrologie & Tarot', 19: 'Gevorderde leggingen', 20: 'Psychologische Tarot', 21: 'Geschiedenis van Tarot-systemen', 22: 'Kabbala & Levensboom', 23: 'Esoterie & Mystiek', 24: 'Alchemie & Hermetiek', 25: 'Meerlagige analyse', 26: 'Gevorderde astrologie', 27: 'Dieptepsychologie', 28: 'Therapeutisch werk', 29: 'Professionele praktijk', 30: 'Onderwijzen & Meesterschap' },
  ru: { 1: 'Основы', 2: 'Старшие Арканы ч. 1', 3: 'Старшие Арканы ч. 2', 4: 'Старшие Арканы ч. 3', 5: 'Младшие Арканы – введение', 6: 'Младшие Арканы – прод.', 7: 'Придворные карты', 8: 'Перевёрнутые карты и нумерология', 9: 'Базовые расклады', 10: 'Интуитивная работа', 11: 'Универсальная символика', 12: 'Архетипы – тень и интеграция', 13: 'Духовный рост', 14: 'Путешествие героя', 15: 'Стихии – огонь и вода', 16: 'Стихии – воздух и земля', 17: 'Нумерология в Младших Арканах', 18: 'Астрология и Таро', 19: 'Продвинутые расклады', 20: 'Психологическое Таро', 21: 'История систем Таро', 22: 'Каббала и Древо Жизни', 23: 'Эзотерика и мистицизм', 24: 'Алхимия и герметизм', 25: 'Многослойный анализ', 26: 'Продвинутая астрология', 27: 'Глубинная психология', 28: 'Терапевтическая работа', 29: 'Профессиональная практика', 30: 'Обучение и мастерство' },
  uk: { 1: 'Основи', 2: 'Старші Аркани ч. 1', 3: 'Старші Аркани ч. 2', 4: 'Старші Аркани ч. 3', 5: 'Молодші Аркани – вступ', 6: 'Молодші Аркани – прод.', 7: 'Придворні карти', 8: 'Перевернуті карти та нумерологія', 9: 'Базові розклади', 10: 'Інтуїтивна робота', 11: 'Універсальна символіка', 12: 'Архетипи – тінь та інтеграція', 13: 'Духовний розвиток', 14: 'Подорож героя', 15: 'Стихії – вогонь і вода', 16: 'Стихії – повітря і земля', 17: 'Нумерологія в Молодших Арканах', 18: 'Астрологія і Таро', 19: 'Просунуті розклади', 20: 'Психологічне Таро', 21: 'Історія систем Таро', 22: 'Каббала і Дерево Життя', 23: 'Езотерика і містицизм', 24: 'Алхімія і герметизм', 25: 'Багатошаровий аналіз', 26: 'Просунута астрологія', 27: 'Глибинна психологія', 28: 'Терапевтична робота', 29: 'Професійна практика', 30: 'Навчання і майстерність' },
  sv: { 1: 'Grunder', 2: 'Stora Arkana del 1', 3: 'Stora Arkana del 2', 4: 'Stora Arkana del 3', 5: 'Lilla Arkana – intro', 6: 'Lilla Arkana – forts.', 7: 'Hovkort', 8: 'Omvända Kort & Numerologi', 9: 'Grundläggande Upplägg', 10: 'Intuitivt Arbete', 11: 'Universell symbolik', 12: 'Arketyper – Skugga & Integration', 13: 'Andlig tillväxt', 14: 'Hjältens resa', 15: 'Element – Eld & Vatten', 16: 'Element – Luft & Jord', 17: 'Numerologi i Lilla Arkana', 18: 'Astrologi & Tarot', 19: 'Avancerade upplägg', 20: 'Psykologisk Tarot', 21: 'Tarotsystemens historia', 22: 'Kabbala & Livets Träd', 23: 'Esoterism & Mystik', 24: 'Alkemi & Hermetism', 25: 'Flerskiktsanalys', 26: 'Avancerad astrologi', 27: 'Djuppsykologi', 28: 'Terapeutiskt arbete', 29: 'Professionell praktik', 30: 'Undervisning & Mästerskap' },
  no: { 1: 'Grunnlag', 2: 'Store Arkana del 1', 3: 'Store Arkana del 2', 4: 'Store Arkana del 3', 5: 'Lille Arkana – intro', 6: 'Lille Arkana – forts.', 7: 'Hoffkort', 8: 'Omvendte Kort & Numerologi', 9: 'Grunnleggende Oppstillinger', 10: 'Intuitivt Arbeid', 11: 'Universell symbolikk', 12: 'Arketyper – Skygge & Integrasjon', 13: 'Åndelig vekst', 14: 'Heltens reise', 15: 'Elementer – Ild & Vann', 16: 'Elementer – Luft & Jord', 17: 'Numerologi i Lille Arkana', 18: 'Astrologi & Tarot', 19: 'Avanserte oppstillinger', 20: 'Psykologisk Tarot', 21: 'Tarotsystemenes historie', 22: 'Kabbala & Livets Tre', 23: 'Esoterisme & Mystisisme', 24: 'Alkymi & Hermetisme', 25: 'Flerlags analyse', 26: 'Avansert astrologi', 27: 'Dybdepsykologi', 28: 'Terapeutisk arbeid', 29: 'Profesjonell praksis', 30: 'Undervisning & Mesterskap' },
};

export function CourseModuleList({ onSelectLesson, onSelectExercise, onStartExam, courseLevel }: CourseModuleListProps) {
  const { t, language } = useLanguage();
  const { user } = useAuth();
  const { isPremium, getLimits } = useSubscription();
  const { isLessonCompleted, isExamPassed, getExamScore, getOverallProgress } = useLearnProgress();
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const [expandedModule, setExpandedModule] = useState<number | null>(1);
  const [lessons, setLessons] = useState<TarotCourseLesson[]>([]);
  const [exercises, setExercises] = useState<ExerciseBlock[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([loadLessons(language), loadExercises(language)]).then(([l, e]) => {
      setLessons(l);
      setExercises(e);
      setLoading(false);
    });
  }, [language]);

  const totalLessons = getTotalLessons(courseLevel);
  const totalModules = getTotalModules(courseLevel);
  const overallProgress = getOverallProgress(totalLessons);

  // Sequential unlock helpers
  const isModuleUnlocked = useCallback((moduleIndex: number): boolean => {
    if (moduleIndex === 1) return true;
    // Previous module must have exam passed
    return isExamPassed(moduleIndex - 1);
  }, [isExamPassed]);

  const isLessonUnlocked = useCallback((lesson: TarotCourseLesson): boolean => {
    // First check module unlock
    if (!isModuleUnlocked(lesson.moduleIndex)) return false;
    // First lesson in module is always unlocked (if module is unlocked)
    const moduleLessons = lessons.filter(l => l.moduleIndex === lesson.moduleIndex);
    const lessonIdx = moduleLessons.findIndex(l => l.id === lesson.id);
    if (lessonIdx === 0) return true;
    // Previous lesson must be completed
    const prevLesson = moduleLessons[lessonIdx - 1];
    return prevLesson ? isLessonCompleted(prevLesson.id) : true;
  }, [lessons, isModuleUnlocked, isLessonCompleted]);

  const isExerciseBlockUnlocked = useCallback((moduleIndex: number): boolean => {
    if (!isModuleUnlocked(moduleIndex)) return false;
    const moduleLessons = lessons.filter(l => l.moduleIndex === moduleIndex);
    return moduleLessons.every(l => isLessonCompleted(l.id));
  }, [lessons, isModuleUnlocked, isLessonCompleted]);

  const isExamUnlocked = useCallback((moduleIndex: number): boolean => {
    if (!isModuleUnlocked(moduleIndex)) return false;
    const moduleLessons = lessons.filter(l => l.moduleIndex === moduleIndex);
    return moduleLessons.every(l => isLessonCompleted(l.id));
  }, [lessons, isModuleUnlocked, isLessonCompleted]);

  const handleLockedClick = useCallback((reason: string) => {
    toast({ title: reason, variant: 'destructive' });
  }, []);

  if (loading) {
    return (
      <div className="px-4 py-8 text-center text-muted-foreground">
        <div className="animate-pulse">{t('learn.loading') || '...'}</div>
      </div>
    );
  }

  const getModuleName = (moduleIndex: number) => {
    return MODULE_NAMES[language]?.[moduleIndex] || MODULE_NAMES.en[moduleIndex] || `Module ${moduleIndex}`;
  };

  const getModuleLessons = (moduleIndex: number) => lessons.filter(l => l.moduleIndex === moduleIndex);
  const getModuleExercise = (moduleIndex: number) => exercises.find(e => e.moduleIndex === moduleIndex);

  const getModuleProgress = (moduleIndex: number) => {
    const moduleLessons = getModuleLessons(moduleIndex);
    if (moduleLessons.length === 0) return 0;
    const completed = moduleLessons.filter(l => isLessonCompleted(l.id)).length;
    return Math.round((completed / moduleLessons.length) * 100);
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'advanced-beginner': return 'bg-amber-500/20 text-amber-400 border-amber-500/30';
      case 'intermediate': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const getDifficultyLabel = (difficulty: string) => {
    const labels: Record<string, Record<string, string>> = {
      beginner: { pl: 'Podstawowy', en: 'Beginner', de: 'Anfänger', fr: 'Débutant', es: 'Principiante', it: 'Principiante', pt: 'Iniciante', nl: 'Beginner', ru: 'Начальный', uk: 'Початковий', sv: 'Nybörjare', no: 'Nybegynner' },
      'advanced-beginner': { pl: 'Średniozaawansowany', en: 'Advanced Beginner', de: 'Fortgeschritten', fr: 'Avancé', es: 'Avanzado', it: 'Avanzato', pt: 'Avançado', nl: 'Gevorderd', ru: 'Продвинутый', uk: 'Просунутий', sv: 'Avancerad', no: 'Avansert' },
      intermediate: { pl: 'Średni', en: 'Intermediate', de: 'Mittel', fr: 'Intermédiaire', es: 'Intermedio', it: 'Intermedio', pt: 'Intermediário', nl: 'Gemiddeld', ru: 'Средний', uk: 'Середній', sv: 'Medel', no: 'Middels' },
    };
    return labels[difficulty]?.[language] || labels[difficulty]?.en || difficulty;
  };

  return (
    <div className="space-y-6">
      {/* Progress overview */}
      {user && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-4 rounded-xl bg-gradient-to-r from-gold/10 to-cosmic-purple/10 border border-gold/20"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Award className="w-5 h-5 text-gold" />
              <span className="font-display text-sm">{t('learn.yourProgress')}</span>
            </div>
            <Badge variant="outline" className="bg-gold/10 border-gold/30 text-gold">
              {lessons.filter(l => isLessonCompleted(l.id) && l.number <= totalLessons).length}/{totalLessons} {t('learn.lessons')}
            </Badge>
          </div>
          <Progress value={overallProgress} className="h-2" />
          <p className="text-xs text-muted-foreground mt-2">
            {overallProgress === 100 ? t('learn.completedAll') : `${overallProgress}% ${t('learn.progressPercent')}`}
          </p>
        </motion.div>
      )}

      {/* Modules */}
      <div className="space-y-3">
        {Array.from({ length: totalModules }, (_, i) => i + 1).map((moduleIndex) => {
          const moduleLessons = getModuleLessons(moduleIndex);
          const moduleExercise = getModuleExercise(moduleIndex);
          const moduleProgress = getModuleProgress(moduleIndex);
          const isExpanded = expandedModule === moduleIndex;
          const limits = getLimits();
          const firstLessonNumber = (moduleIndex - 1) * LESSONS_PER_MODULE + 1;
          const isPremiumLocked = !isPremium && firstLessonNumber > limits.lessons_available;
          const moduleUnlocked = isModuleUnlocked(moduleIndex);
          const isLocked = isPremiumLocked || !moduleUnlocked;
          const examPassed = isExamPassed(moduleIndex);
          const examScore = getExamScore(moduleIndex);
          const examUnlocked = isExamUnlocked(moduleIndex);

          return (
            <motion.div
              key={moduleIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: moduleIndex * 0.03 }}
              className={cn(
                "rounded-xl border overflow-hidden transition-all",
                isExpanded ? "border-gold/30 bg-card/80" : "border-gold/10 bg-card/30",
                isLocked && "opacity-60"
              )}
            >
              {/* Module header */}
              <button
                onClick={() => setExpandedModule(isExpanded ? null : moduleIndex)}
                className="w-full text-left p-4 flex items-center gap-3"
              >
                <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center text-lg shrink-0">
                  {MODULE_ICONS[moduleIndex]}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-gold font-medium">{t('learn.courseModule')} {moduleIndex}</span>
                    {isPremiumLocked && <Crown className="w-3 h-3 text-gold" />}
                    {!moduleUnlocked && !isPremiumLocked && <Lock className="w-3 h-3 text-muted-foreground" />}
                    {examPassed && <CheckCircle2 className="w-3 h-3 text-green-500" />}
                  </div>
                  <h3 className="font-display text-sm text-foreground truncate">{getModuleName(moduleIndex)}</h3>
                  {user && moduleProgress > 0 && (
                    <Progress value={moduleProgress} className="h-1 mt-1.5" />
                  )}
                </div>
                {isExpanded ? <ChevronUp className="w-4 h-4 text-gold shrink-0" /> : <ChevronDown className="w-4 h-4 text-muted-foreground shrink-0" />}
              </button>

              {/* Expanded lessons */}
              {isExpanded && (
                <div className="px-4 pb-4 space-y-2">
                  {!moduleUnlocked && !isPremiumLocked && (
                    <div className="text-xs text-muted-foreground bg-muted/20 rounded-lg p-2 text-center">
                      🔒 {t('learn.passExamToUnlock')}
                    </div>
                  )}

                  {moduleLessons.map((lesson) => {
                    const completed = isLessonCompleted(lesson.id);
                    const premiumLocked = !isPremium && lesson.number > (getLimits().lessons_available || 5);
                    const sequenceLocked = !isLessonUnlocked(lesson);
                    const lessonLocked = premiumLocked || sequenceLocked;

                    return (
                      <button
                        key={lesson.id}
                        onClick={() => {
                          if (premiumLocked) {
                            setShowUpgradeModal(true);
                          } else if (sequenceLocked) {
                            handleLockedClick(t('learn.completePreviousLesson'));
                          } else {
                            onSelectLesson(lesson);
                          }
                        }}
                        className={cn(
                          "w-full text-left py-2.5 px-3 rounded-lg transition-colors",
                          lessonLocked ? "opacity-50" : "hover:bg-gold/5",
                        )}
                      >
                        <div className="flex items-center gap-3">
                          <span className="text-lg shrink-0">{lesson.icon}</span>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-0.5">
                              <span className="text-xs text-muted-foreground">#{lesson.number}</span>
                              <h4 className="font-display text-sm text-foreground truncate">{lesson.title}</h4>
                              {completed && <CheckCircle2 className="w-3.5 h-3.5 text-green-500 shrink-0" />}
                              {lessonLocked && <Lock className="w-3 h-3 text-muted-foreground shrink-0" />}
                            </div>
                            <div className="flex items-center gap-2">
                              <Badge variant="outline" className={cn("text-[0.625rem] py-0 px-1.5", getDifficultyColor(lesson.difficulty))}>
                                {getDifficultyLabel(lesson.difficulty)}
                              </Badge>
                              <span className="text-[0.625rem] text-muted-foreground">{lesson.estimatedTime}</span>
                            </div>
                          </div>
                          <ArrowRight className={cn("w-3.5 h-3.5 shrink-0", completed ? "text-green-500" : "text-gold")} />
                        </div>
                      </button>
                    );
                  })}

                  {/* Exercise block button */}
                  {moduleExercise && (
                    <button
                      onClick={() => {
                        if (isPremiumLocked) {
                          setShowUpgradeModal(true);
                        } else if (!isExerciseBlockUnlocked(moduleIndex)) {
                          handleLockedClick(t('learn.completeAllLessons'));
                        } else {
                          onSelectExercise(moduleExercise);
                        }
                      }}
                      className={cn(
                        "w-full text-left py-3 px-3 rounded-lg bg-cosmic-purple/10 border border-cosmic-purple/20 hover:border-cosmic-purple/40 transition-colors mt-2",
                        (isPremiumLocked || !isExerciseBlockUnlocked(moduleIndex)) && "opacity-50"
                      )}
                    >
                      <div className="flex items-center gap-3">
                        <GraduationCap className="w-5 h-5 text-cosmic-purple shrink-0" />
                        <div className="flex-1">
                          <h4 className="font-display text-sm text-foreground">{t('learn.exerciseBlock')}</h4>
                           <p className="text-[0.625rem] text-muted-foreground">
                            {t('learn.quizLabel')} • {t('learn.practicalTasks')} • {t('learn.caseStudy')}
                          </p>
                        </div>
                        <Brain className="w-4 h-4 text-cosmic-purple" />
                      </div>
                    </button>
                  )}

                  {/* Mini Exam button */}
                  {moduleExercise && moduleExercise.quiz.length > 0 && (
                    <button
                      onClick={() => {
                        if (isPremiumLocked) {
                          setShowUpgradeModal(true);
                        } else if (!examUnlocked) {
                          handleLockedClick(t('learn.completeAllLessons'));
                        } else {
                          onStartExam(moduleIndex, moduleExercise.quiz);
                        }
                      }}
                      className={cn(
                        "w-full text-left py-3 px-3 rounded-lg border transition-colors mt-1",
                        examPassed
                          ? "bg-green-500/10 border-green-500/20"
                          : "bg-gold/5 border-gold/20 hover:border-gold/40",
                        (isPremiumLocked || !examUnlocked) && "opacity-50"
                      )}
                    >
                      <div className="flex items-center gap-3">
                        <ClipboardCheck className={cn("w-5 h-5 shrink-0", examPassed ? "text-green-500" : "text-gold")} />
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <h4 className="font-display text-sm text-foreground">{t('learn.miniExam')}</h4>
                            {examPassed && (
                              <Badge variant="outline" className="text-[0.625rem] py-0 px-1.5 bg-green-500/20 text-green-400 border-green-500/30">
                                {t('learn.examPassed')} ({examScore}/5)
                              </Badge>
                            )}
                            {examScore !== null && !examPassed && (
                              <Badge variant="outline" className="text-[0.625rem] py-0 px-1.5 bg-red-500/20 text-red-400 border-red-500/30">
                                {examScore}/5
                              </Badge>
                            )}
                          </div>
                          <p className="text-[0.625rem] text-muted-foreground">
                            {examPassed ? t('learn.examPassed') : (examUnlocked ? t('learn.startExam') : t('learn.completeAllLessons'))}
                          </p>
                        </div>
                        {!examUnlocked && <Lock className="w-3.5 h-3.5 text-muted-foreground" />}
                        {examUnlocked && !examPassed && <ArrowRight className="w-3.5 h-3.5 text-gold" />}
                        {examPassed && <CheckCircle2 className="w-3.5 h-3.5 text-green-500" />}
                      </div>
                    </button>
                  )}
                </div>
              )}
            </motion.div>
          );
        })}
      </div>

      <UpgradeModal open={showUpgradeModal} onOpenChange={setShowUpgradeModal} feature="all_lessons" />
    </div>
  );
}
