import type { TarotCourseLesson, ExerciseBlock, CourseModule, CourseLevel } from './types';
import { COURSE_LEVEL_CONFIG } from './types';

export type { TarotCourseLesson, ExerciseBlock, CourseModule, QuizQuestion50, PracticalTask, CaseStudy, LessonDifficulty, CourseLevel, CourseLevelConfig } from './types';
export { COURSE_LEVEL_CONFIG } from './types';

type SupportedLanguage = 'pl' | 'en' | 'de' | 'fr' | 'es' | 'it' | 'pt' | 'nl' | 'ru' | 'uk' | 'sv' | 'no';

const lessonLoaders: Record<SupportedLanguage, () => Promise<{ default: TarotCourseLesson[] }>> = {
  pl: () => import('./lessons/pl/index').then(m => ({ default: m.allLessonsPL })),
  en: () => import('./lessons/en/index').then(m => ({ default: m.allLessonsEN })),
  de: () => import('./lessons/de/index').then(m => ({ default: m.allLessonsDE })),
  fr: () => import('./lessons/fr/index').then(m => ({ default: m.allLessonsFR })),
  es: () => import('./lessons/es/index').then(m => ({ default: m.allLessonsES })),
  it: () => import('./lessons/it/index').then(m => ({ default: m.allLessonsIT })),
  pt: () => import('./lessons/pt/index').then(m => ({ default: m.allLessonsPT })),
  nl: () => import('./lessons/nl/index').then(m => ({ default: m.allLessonsNL })),
  ru: () => import('./lessons/ru/index').then(m => ({ default: m.allLessonsRU })),
  uk: () => import('./lessons/uk/index').then(m => ({ default: m.allLessonsUK })),
  sv: () => import('./lessons/sv/index').then(m => ({ default: m.allLessonsSV })),
  no: () => import('./lessons/no/index').then(m => ({ default: m.allLessonsNO })),
};

const exerciseLoaders: Record<SupportedLanguage, () => Promise<{ default: ExerciseBlock[] }>> = {
  pl: () => import('./exercises/blocks_pl').then(m => ({ default: m.exerciseBlocksPL })),
  en: () => import('./exercises/blocks_en').then(m => ({ default: m.exerciseBlocksEN })),
  de: () => import('./exercises/blocks_de').then(m => ({ default: m.exerciseBlocksDE })),
  fr: () => import('./exercises/blocks_fr').then(m => ({ default: m.exerciseBlocksFR })),
  es: () => import('./exercises/blocks_es').then(m => ({ default: m.exerciseBlocksES })),
  it: () => import('./exercises/blocks_it').then(m => ({ default: m.exerciseBlocksIT })),
  pt: () => import('./exercises/blocks_pt').then(m => ({ default: m.exerciseBlocksPT })),
  nl: () => import('./exercises/blocks_nl').then(m => ({ default: m.exerciseBlocksNL })),
  ru: () => import('./exercises/blocks_ru').then(m => ({ default: m.exerciseBlocksRU })),
  uk: () => import('./exercises/blocks_uk').then(m => ({ default: m.exerciseBlocksUK })),
  sv: () => import('./exercises/blocks_sv').then(m => ({ default: m.exerciseBlocksSV })),
  no: () => import('./exercises/blocks_no').then(m => ({ default: m.exerciseBlocksNO })),
};

const lessonsCache = new Map<string, TarotCourseLesson[]>();
const exercisesCache = new Map<string, ExerciseBlock[]>();

export async function loadLessons(lang: string): Promise<TarotCourseLesson[]> {
  const key = lang as SupportedLanguage;
  if (lessonsCache.has(key)) return lessonsCache.get(key)!;
  
  const loader = lessonLoaders[key] || lessonLoaders.en;
  try {
    const mod = await loader();
    lessonsCache.set(key, mod.default);
    return mod.default;
  } catch {
    if (key !== 'en') {
      const fallback = await lessonLoaders.en();
      lessonsCache.set(key, fallback.default);
      return fallback.default;
    }
    return [];
  }
}

export async function loadExercises(lang: string): Promise<ExerciseBlock[]> {
  const key = lang as SupportedLanguage;
  if (exercisesCache.has(key)) return exercisesCache.get(key)!;

  const loader = exerciseLoaders[key] || exerciseLoaders.en;
  try {
    const mod = await loader();
    exercisesCache.set(key, mod.default);
    return mod.default;
  } catch {
    if (key !== 'en') {
      const fallback = await exerciseLoaders.en();
      exercisesCache.set(key, fallback.default);
      return fallback.default;
    }
    return [];
  }
}

export function getLessonById(lessons: TarotCourseLesson[], id: string): TarotCourseLesson | undefined {
  return lessons.find(l => l.id === id);
}

export function getLessonsByModule(lessons: TarotCourseLesson[], moduleIndex: number): TarotCourseLesson[] {
  return lessons.filter(l => l.moduleIndex === moduleIndex);
}

export function getExerciseForModule(exercises: ExerciseBlock[], moduleIndex: number): ExerciseBlock | undefined {
  return exercises.find(e => e.moduleIndex === moduleIndex);
}

// Dynamic helpers based on course level
export function getTotalLessons(level: CourseLevel): number {
  return COURSE_LEVEL_CONFIG[level].totalLessons;
}

export function getTotalModules(level: CourseLevel): number {
  return COURSE_LEVEL_CONFIG[level].totalModules;
}

export function getLessonsPerModule(): number {
  return 5;
}

export const MODULE_NAMES_PL: Record<number, string> = {
  1: 'Fundamenty',
  2: 'Wielkie Arkana cz. 1',
  3: 'Wielkie Arkana cz. 2',
  4: 'Wielkie Arkana cz. 3',
  5: 'Małe Arkana – wstęp',
  6: 'Małe Arkana – cd.',
  7: 'Karty dworskie',
  8: 'Karty odwrócone i numerologia',
  9: 'Podstawowe rozkłady',
  10: 'Praca intuicyjna',
  // Advanced (11-20)
  11: 'Symbolika uniwersalna',
  12: 'Archetypy – cień i integracja',
  13: 'Rozwój duchowy i transformacja',
  14: 'Podróże bohatera',
  15: 'Żywioły – ogień i woda',
  16: 'Żywioły – powietrze i ziemia',
  17: 'Numerologia w Małych Arkanach',
  18: 'Astrologia i Tarot',
  19: 'Rozkłady zaawansowane',
  20: 'Tarot psychologiczny',
  // Expert (21-30)
  21: 'Historia systemów tarotowych',
  22: 'Kabała i Drzewo Życia',
  23: 'Ezoteryka i mistycyzm',
  24: 'Alchemia i hermetyzm',
  25: 'Wielowarstwowa analiza',
  26: 'Astrologia zaawansowana',
  27: 'Psychologia głębi',
  28: 'Praca terapeutyczna',
  29: 'Profesjonalna praktyka',
  30: 'Nauczanie i mistrzostwo',
};

export const MODULE_ICONS: Record<number, string> = {
  1: '🏛️', 2: '⭐', 3: '🌙', 4: '🌍', 5: '🔥',
  6: '💨', 7: '👑', 8: '🔢', 9: '🃏', 10: '🔮',
  // Advanced (11-20)
  11: '🔱', 12: '🪞', 13: '🦋', 14: '🗡️', 15: '🌊',
  16: '🍃', 17: '🔣', 18: '♈', 19: '📐', 20: '🧠',
  // Expert (21-30)
  21: '📜', 22: '🕎', 23: '✨', 24: '⚗️', 25: '🔍',
  26: '🌌', 27: '🪷', 28: '💆', 29: '💼', 30: '🎓',
};

// Legacy constants for backward compatibility
export const TOTAL_LESSONS = 50;
export const TOTAL_MODULES = 10;
export const LESSONS_PER_MODULE = 5;
