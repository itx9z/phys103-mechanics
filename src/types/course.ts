export type InteractiveLabType =
  | 'inclined-plane'
  | 'kinematics-1d'
  | 'vector-addition'
  | 'projectile-strobe'
  | 'circular-banked'
  | 'energy-conservation'
  | 'collision-1d'
  | 'torque-rotation';

export type ArcId = 'kinematics' | 'dynamics' | 'conservation-rotation';

export interface FormulaVariable {
  symbol: string;
  meaning: string;
  unit: string;
}

export interface FormulaItem {
  id: string;
  unitId: string;
  lessonId: string;
  title: string;
  latex: string;
  whenToUse: string;
  variables: FormulaVariable[];
}

export interface FlashcardItem {
  id: string;
  unitId: string;
  lessonId: string;
  category: 'تعريف' | 'قانون' | 'مفهوم امتحاني';
  front: string;
  frontLatex?: string;
  back: string;
  backLatex?: string;
}

export interface LessonContentSection {
  heading: string;
  paragraphs: string[];
  highlightRule?: {
    label: string;
    latex: string;
    caption: string;
  };
  bulletPoints?: string[];
}

export interface ConceptComparison {
  title: string;
  headers: [string, string, string];
  rows: [string, string, string][];
}

export interface WorkedExampleStep {
  stepTitle: string;
  mathLatex?: string;
  explanation: string;
  whyItWorks: string;
}

export interface WorkedExample {
  id: string;
  title: string;
  difficulty: 'أساسي' | 'متوسط' | 'متقدم';
  problem: string;
  problemLatex?: string;
  strategyNote: string;
  steps: WorkedExampleStep[];
  finalAnswer: string;
}

export interface QuickCheck {
  question: string;
  questionLatex?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface DiagramSpec {
  type:
    | 'si-dimensions'
    | 'free-fall-tower'
    | 'unit-vectors-ij'
    | 'atwood-machine'
    | 'dot-product-work'
    | 'hooke-spring'
    | 'potential-well'
    | 'impulse-curve'
    | 'moment-of-inertia-shapes';
  caption: string;
}

export interface Lesson {
  id: string;
  unitId: string;
  orderInUnit: number;
  sectionCode: string;
  title: string;
  subtitle: string;
  estimatedMinutes: number;
  objectives: string[];
  sections: LessonContentSection[];
  comparison?: ConceptComparison;
  methodGuide: {
    title: string;
    steps: string[];
  };
  interactiveLab?: {
    type: InteractiveLabType;
    title: string;
    prompt: string;
  };
  diagram?: DiagramSpec;
  examples: WorkedExample[];
  commonMistake: {
    title: string;
    wrongApproach: string;
    rightApproach: string;
  };
  quickCheck: QuickCheck;
  sourceRef: {
    slidesName: string;
    slidesUrl: string;
    slidesPages: string;
    textbookSection: string;
  };
}

export interface QuestionOption {
  text: string;
  latex?: string;
  /** For wrong options, explains the exact misconception or calculation trap */
  distractorReason?: string;
}

export interface PracticeQuestion {
  id: string;
  unitId: string;
  lessonId: string;
  difficulty: 'أساسي' | 'متوسط' | 'اختبار سابق';
  includeInUnitExam?: boolean;
  includeInComprehensive?: boolean;
  stem: string;
  stemLatex?: string;
  options: QuestionOption[];
  correctIndex: number;
  explanation: string;
  solutionLatex?: string;
  sourceTag: string;
  sourceUrl: string;
  /** نص إنجليزي يُعرض من اليسار لليمين (بنك سبر) */
  ltr?: boolean;
  /** يعتمد على شكل في الملف الأصلي */
  needsFigure?: boolean;
  sectionCode?: string;
}

export interface Unit {
  id: string;
  number: number;
  arc: ArcId;
  codeLabel: string;
  title: string;
  titleEn: string;
  hours: number;
  summary: string;
  quickReviewPoints: string[];
  slidesName: string;
  slidesUrl: string;
  trainingName: string;
  trainingUrl: string;
  textbookSections: string;
}

export interface QuestionAttemptRecord {
  selectedIndex: number;
  correct: boolean;
  attempts: number;
  updatedAt: number;
}

export interface StudentProgressState {
  completedLessons: string[];
  lastLessonId: string;
  reviewedFlashcards: string[];
  bookmarkedFormulas: string[];
  questionAttempts: Record<string, QuestionAttemptRecord>;
  wrongQuestionIds: string[];
  theme: 'light' | 'dark';
  fontScale: 'normal' | 'large' | 'xlarge';
}
