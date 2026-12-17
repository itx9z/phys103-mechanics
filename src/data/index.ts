import { UNITS } from './units';
import { FORMULAS, FLASHCARDS } from './formulasAndCards';
import { LESSONS_U1_U2 } from './lessonsU1U2';
import { LESSONS_U3_U4 } from './lessonsU3U4';
import { LESSONS_U5_U6 } from './lessonsU5U6';
import { LESSONS_U7_U8 } from './lessonsU7U8';
import { LESSONS_U9_U10 } from './lessonsU9U10';
import { QUESTIONS_ARC1 } from './questionsArc1';
import { QUESTIONS_ARC2 } from './questionsArc2';
import { QUESTIONS_ARC3 } from './questionsArc3';
import { SABR_BANK } from './sabrBank';
import type { Lesson, PracticeQuestion, Unit } from '../types/course';

export const LESSONS: Lesson[] = [
  ...LESSONS_U1_U2,
  ...LESSONS_U3_U4,
  ...LESSONS_U5_U6,
  ...LESSONS_U7_U8,
  ...LESSONS_U9_U10,
];

export const QUESTIONS: PracticeQuestion[] = [
  ...QUESTIONS_ARC1,
  ...QUESTIONS_ARC2,
  ...QUESTIONS_ARC3,
];

export { UNITS, FORMULAS, FLASHCARDS };

export function getUnitById(unitId: string): Unit | undefined {
  return UNITS.find((u) => u.id === unitId);
}

export function getLessonById(lessonId: string): Lesson | undefined {
  return LESSONS.find((l) => l.id === lessonId);
}

export function getLessonsByUnit(unitId: string): Lesson[] {
  return LESSONS.filter((l) => l.unitId === unitId).sort((a, b) => a.orderInUnit - b.orderInUnit);
}

export function getAdjacentLessons(lessonId: string): { prev: Lesson | null; next: Lesson | null } {
  const idx = LESSONS.findIndex((l) => l.id === lessonId);
  if (idx === -1) return { prev: null, next: null };
  return {
    prev: idx > 0 ? LESSONS[idx - 1] : null,
    next: idx < LESSONS.length - 1 ? LESSONS[idx + 1] : null,
  };
}

export function getQuestionsByLesson(lessonId: string): PracticeQuestion[] {
  return QUESTIONS.filter((q) => q.lessonId === lessonId);
}

export function getUnitExamQuestions(unitId: string): PracticeQuestion[] {
  const flagged = QUESTIONS.filter((q) => q.unitId === unitId && q.includeInUnitExam);
  return flagged.length >= 4 ? flagged : QUESTIONS.filter((q) => q.unitId === unitId);
}

export function getComprehensiveExamQuestions(): PracticeQuestion[] {
  return QUESTIONS.filter((q) => q.includeInComprehensive);
}

const LETTERS = ['A', 'B', 'C', 'D'];

/** بنك سبر الكامل محوَّلًا إلى صيغة أسئلة التدريب */
export const SABR_QUESTIONS: PracticeQuestion[] = SABR_BANK.map((s) => ({
  id: s.id,
  unitId: s.unitId,
  lessonId: s.lessonId,
  difficulty: 'اختبار سابق',
  stem: s.stem,
  options: s.options.map((text) => ({ text })),
  correctIndex: s.correct,
  explanation:
    `الإجابة المعتمدة في ملف سبر هي (${LETTERS[s.correct]}) [[${s.options[s.correct]}]]. ` +
    'راجع الدرس المرتبط لتعرف القانون وطريقة الحل، ثم أعد حساب الناتج بنفسك وقارنه بالخيارات.' +
    (s.figure ? ' تنبيه: يعتمد هذا السؤال على شكل موجود في الملف الأصلي، افتح رابط المصدر لمشاهدته.' : ''),
  sourceTag: `سبر ${s.section} — صفحة ${s.page}${s.exam ? ' — ' + s.exam : ''}`,
  sourceUrl: `https://drive.google.com/drive/folders/${s.folder}`,
  ltr: true,
  needsFigure: s.figure,
  sectionCode: s.section,
}));

export const ALL_QUESTIONS: PracticeQuestion[] = [...QUESTIONS, ...SABR_QUESTIONS];
