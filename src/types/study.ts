export type UnitId = 'unit-1' | 'unit-2' | 'unit-3';

export type TopicId =
  | 'fundamentos'
  | 'virtualizacion'
  | 'compute'
  | 'storage'
  | 'networking'
  | 'security'
  | 'messaging'
  | 'devops';

export type Difficulty = 'Esencial' | 'Intermedio' | 'Avanzado';

export type MascotMood = 'hero' | 'study' | 'celebrate' | 'encourage';

export interface StudyUnit {
  id: UnitId;
  numberLabel: string;
  ribbonLabel: string;
  title: string;
  subtitle: string;
  description: string;
  topicIds: TopicId[];
  mascotMood: MascotMood;
  hasCalculations?: boolean;
  accentHex: string;
  secondaryHex: string;
  gradientFrom: string;
  gradientVia: string;
  gradientTo: string;
  ribbonBgClass: string;
  accentBgClass: string;
  accentTextClass: string;
  accentSoftClass: string;
  barClass: string;
}

export interface StudyModule {
  id: TopicId;
  order: string;
  title: string;
  shortTitle: string;
  summary: string;
  services: string[];
  accentHex: string;
  accentBgClass: string;
  accentTextClass: string;
  accentSoftClass: string;
  accentBorderClass: string;
  barClass: string;
}

export interface Question {
  id: string;
  topicId: TopicId;
  difficulty: Difficulty;
  prompt: string;
  codeSnippet?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  examTip: string;
  serviceRef: string;
}

export interface CalculationBlank {
  id: string;
  kind: 'number' | 'text';
  answer?: number;
  tolerance?: number;
  /** Canonical display answer shown in solution feedback */
  displayAnswer: string;
  /** Accepted normalized answers for text blanks */
  acceptedAnswers?: string[];
  unitLabel: string;
  placeholder?: string;
  widthClass?: string;
}

export type ExerciseCategory =
  | 'Fundamentos Cloud y GCP'
  | 'Virtualización y VPC'
  | 'Comandos Linux Ubuntu IaaS'
  | 'Cálculo (VM, Cloud Run y Traffic)'
  | 'Arquitectura GCP y Migración'
  | 'Docker, Kubernetes y Linux';

export interface CalculationExercise {
  id: string;
  unitId: UnitId;
  category: ExerciseCategory;
  difficulty: Difficulty;
  /** Segments split by blanks: segments.length === blanks.length + 1 */
  segments: string[];
  blanks: CalculationBlank[];
  /** If true, text blanks in this exercise can be entered in any order without repeating */
  unorderedTextBlanks?: boolean;
  formulaHint: string;
  steps: string[];
  examTip: string;
}

export interface Flashcard {
  id: string;
  topicId: TopicId;
  front: string;
  back: string;
  keyCommand?: string;
}

export interface DecisionRow {
  category: 'Cómputo' | 'Bases de datos' | 'Mensajería';
  service: string;
  bestFor: string;
  scaling: string;
  examSignal: string;
  accentHex: string;
}

export interface ExamAttempt {
  id: string;
  dateIso: string;
  unitLabel?: string;
  totalQuestions: number;
  correctCount: number;
  percentage: number;
  durationSeconds: number;
  passed: boolean;
  topicBreakdown: Partial<Record<TopicId, { correct: number; total: number }>>;
}

export interface StudyProgress {
  answeredHistory: Record<
    string,
    { attempts: number; correct: number; lastCorrect: boolean; lastSeenIso: string }
  >;
  calculationHistory: Record<
    string,
    { attempts: number; solved: boolean; lastSeenIso: string }
  >;
  bookmarkedIds: string[];
  knownFlashcards: string[];
  currentStreak: number;
  bestStreak: number;
  examHistory: ExamAttempt[];
}

export type ActiveView =
  | 'home'
  | 'unit'
  | 'practice'
  | 'calculations'
  | 'flashcards'
  | 'exam'
  | 'syllabus'
  | 'contact'
  | 'contact-inbox';

export interface PracticeFilter {
  mode: 'topic' | 'unit' | 'all' | 'mistakes' | 'bookmarks';
  topicId?: TopicId;
  unitId?: UnitId;
  title: string;
}
