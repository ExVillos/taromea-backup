export type LessonDifficulty = 'beginner' | 'intermediate' | 'advanced-beginner' | 'advanced';

export type CourseLevel = 'basic' | 'advanced' | 'expert';

export interface CourseLevelConfig {
  totalModules: number;
  totalLessons: number;
  lessonsPerModule: number;
}

export const COURSE_LEVEL_CONFIG: Record<CourseLevel, CourseLevelConfig> = {
  basic: { totalModules: 10, totalLessons: 50, lessonsPerModule: 5 },
  advanced: { totalModules: 20, totalLessons: 100, lessonsPerModule: 5 },
  expert: { totalModules: 30, totalLessons: 150, lessonsPerModule: 5 },
};

export interface TarotCourseLesson {
  id: string;
  number: number;
  title: string;
  objective: string;
  theory: string;
  practice: string;
  homework: string;
  commonMistakes: string;
  summary: string;
  difficulty: LessonDifficulty;
  moduleIndex: number;
  estimatedTime: string;
  icon: string;
}

export interface QuizQuestion50 {
  question: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
}

export interface PracticalTask {
  title: string;
  description: string;
  steps: string[];
}

export interface CaseStudy {
  title: string;
  scenario: string;
  questions: string[];
  sampleAnalysis: string;
}

export interface ExerciseBlock {
  afterLesson: number;
  moduleIndex: number;
  title: string;
  quiz: QuizQuestion50[];
  practicalTasks: PracticalTask[];
  caseStudy: CaseStudy;
  reflection: string;
}

export interface CourseModule {
  index: number;
  title: string;
  description: string;
  icon: string;
  lessons: TarotCourseLesson[];
}
