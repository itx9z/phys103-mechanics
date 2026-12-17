import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  CheckCircle2,
  XCircle,
  RotateCcw,
  BookOpen,
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Award,
} from 'lucide-react';
import { COURSE_CONFIG } from '../config/courseConfig';
import {
  UNITS,
  LESSONS,
  ALL_QUESTIONS,
  SABR_QUESTIONS,
  getLessonById,
  getUnitById,
  getQuestionsByLesson,
  getUnitExamQuestions,
  getComprehensiveExamQuestions,
} from '../data';
import { useProgress } from '../hooks/useProgress';
import { MathTex, RichText } from '../components/MathTex';
import type { PracticeQuestion } from '../types/course';

type PracticeMode = 'lesson' | 'unit' | 'comprehensive' | 'mistakes' | 'sabr';
const MODES = ['lesson', 'unit', 'comprehensive', 'mistakes', 'sabr'];
const ARABIC_LETTERS = ['أ', 'ب', 'ج', 'د'];

const DIFFICULTY_RANK: Record<PracticeQuestion['difficulty'], number> = {
  أساسي: 1,
  متوسط: 2,
  'اختبار سابق': 3,
};

export const PracticePage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { state, recordQuestionAttempt } = useProgress();

  const paramMode = searchParams.get('mode') as PracticeMode | null;
  const paramLessonId = searchParams.get('lessonId');
  const paramUnitId = searchParams.get('unitId');

  const [mode, setMode] = useState<PracticeMode>(
    paramMode && MODES.includes(paramMode)
      ? paramMode
      : 'lesson'
  );
  const [selectedLessonId, setSelectedLessonId] = useState<string>(
    paramLessonId && getLessonById(paramLessonId)
      ? paramLessonId
      : state.lastLessonId || COURSE_CONFIG.defaultFirstLessonId
  );
  const [selectedUnitId, setSelectedUnitId] = useState<string>(
    paramUnitId && (paramUnitId === 'all' || getUnitById(paramUnitId)) ? paramUnitId : 'u1'
  );

  const [sabrSection, setSabrSection] = useState<string>('all');
  const [currentIdx, setCurrentIdx] = useState(0);
  // Local per-session answers map so student can re-solve cleanly while syncing every attempt to localStorage
  const [sessionAnswers, setSessionAnswers] = useState<Record<string, number>>({});
  // Snapshot of wrong IDs when entering mistakes mode so card doesn't vanish mid-feedback
  const [mistakeSessionIds, setMistakeSessionIds] = useState<string[]>(() => state.wrongQuestionIds);

  useEffect(() => {
    document.title = `التدريب والاختبارات | ${COURSE_CONFIG.code} — ${COURSE_CONFIG.platformName}`;
  }, []);

  // Sync URL query changes
  useEffect(() => {
    if (paramMode && MODES.includes(paramMode)) {
      setMode(paramMode);
      if (paramMode === 'mistakes') {
        setMistakeSessionIds(state.wrongQuestionIds);
      }
    }
    if (paramLessonId && getLessonById(paramLessonId)) {
      setSelectedLessonId(paramLessonId);
    }
    if (paramUnitId && (paramUnitId === 'all' || getUnitById(paramUnitId))) {
      setSelectedUnitId(paramUnitId);
    }
    setCurrentIdx(0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paramMode, paramLessonId, paramUnitId]);

  const switchMode = (nextMode: PracticeMode, extra?: { lessonId?: string; unitId?: string }) => {
    setMode(nextMode);
    setCurrentIdx(0);
    setSessionAnswers({});
    if (nextMode === 'mistakes') {
      setMistakeSessionIds(state.wrongQuestionIds);
      setSearchParams({ mode: 'mistakes' });
    } else if (nextMode === 'lesson') {
      const lid = extra?.lessonId || selectedLessonId;
      setSelectedLessonId(lid);
      setSearchParams({ mode: 'lesson', lessonId: lid });
    } else if (nextMode === 'unit') {
      const uid = extra?.unitId || selectedUnitId;
      setSelectedUnitId(uid);
      setSearchParams({ mode: 'unit', unitId: uid });
    } else if (nextMode === 'sabr') {
      const uid = extra?.unitId ?? selectedUnitId;
      setSelectedUnitId(uid);
      setSearchParams({ mode: 'sabr', unitId: uid });
    } else {
      setSearchParams({ mode: 'comprehensive' });
    }
  };

  const activeQuestions: PracticeQuestion[] = useMemo(() => {
    if (mode === 'lesson') {
      return [...getQuestionsByLesson(selectedLessonId)].sort(
        (a, b) => DIFFICULTY_RANK[a.difficulty] - DIFFICULTY_RANK[b.difficulty]
      );
    }
    if (mode === 'unit') {
      return getUnitExamQuestions(selectedUnitId);
    }
    if (mode === 'comprehensive') {
      return getComprehensiveExamQuestions();
    }
    if (mode === 'sabr') {
      return SABR_QUESTIONS.filter(
        (q) => (selectedUnitId === 'all' || q.unitId === selectedUnitId) && (sabrSection === 'all' || q.sectionCode === sabrSection)
      );
    }
    return ALL_QUESTIONS.filter((q) => mistakeSessionIds.includes(q.id));
  }, [mode, selectedLessonId, selectedUnitId, mistakeSessionIds, sabrSection]);

  const safeIdx = activeQuestions.length > 0 ? Math.min(currentIdx, activeQuestions.length - 1) : 0;
  const currentQ = activeQuestions[safeIdx];

  // Hydrate previously saved answer if not yet answered in current fresh reset
  const chosenOption =
    currentQ && sessionAnswers[currentQ.id] !== undefined
      ? sessionAnswers[currentQ.id]
      : undefined;

  const handleSelectOption = (q: PracticeQuestion, optIndex: number) => {
    if (sessionAnswers[q.id] !== undefined) return;
    const isCorrect = optIndex === q.correctIndex;
    setSessionAnswers((prev) => ({ ...prev, [q.id]: optIndex }));
    recordQuestionAttempt(q.id, optIndex, isCorrect);
  };

  const handleResetSet = () => {
    setSessionAnswers({});
    setCurrentIdx(0);
    if (mode === 'mistakes') {
      setMistakeSessionIds(state.wrongQuestionIds);
    }
  };

  const sessionAnsweredCount = activeQuestions.filter((q) => sessionAnswers[q.id] !== undefined).length;
  const sessionCorrectCount = activeQuestions.filter(
    (q) => sessionAnswers[q.id] === q.correctIndex
  ).length;

  const relatedLesson = currentQ ? getLessonById(currentQ.lessonId) : undefined;
  const relatedUnit = currentQ ? getUnitById(currentQ.unitId) : undefined;

  return (
    <div>
      <header style={{ marginBlockEnd: '1.4rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ marginBlockEnd: '0.3rem' }}>لوحة التدريب والاختبارات المصححة</h1>
          <p style={{ margin: 0, color: 'var(--ink-secondary)', maxInlineSize: '65ch' }}>
            تمارين متدرجة لكل درس، واختبارات للوحدات العشر، واختبار شامل، إضافة إلى بنك سبر الكامل من اختبارات جامعة الملك سعود السابقة مع تشخيص سبب كل خطأ شائع.
          </p>
        </div>

        {state.wrongQuestionIds.length > 0 && mode !== 'mistakes' && (
          <button
            type="button"
            id="launch-mistakes-retry-btn"
            className="btn btn--force btn--sm"
            onClick={() => switchMode('mistakes')}
          >
            <RotateCcw size={15} />
            <span>إعادة الأسئلة الخاطئة ({state.wrongQuestionIds.length})</span>
          </button>
        )}
      </header>

      <div className="practice-layout">
        {/* Left/Start Control Panel */}
        <aside className="mode-selector" aria-label="اختيار نوع التدريب">
          <div style={{ fontWeight: 700, fontSize: '0.9rem', marginBlockEnd: '0.65rem', color: 'var(--ink-primary)' }}>
            نوع التدريب
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem', marginBlockEnd: '1.1rem' }}>
            <button
              type="button"
              id="mode-lesson-btn"
              className={`tab-btn ${mode === 'lesson' ? 'tab-btn--active' : ''}`}
              style={{ textAlign: 'start' }}
              onClick={() => switchMode('lesson')}
            >
              1. تمارين درس متدرجة
            </button>
            <button
              type="button"
              id="mode-unit-btn"
              className={`tab-btn ${mode === 'unit' ? 'tab-btn--active' : ''}`}
              style={{ textAlign: 'start' }}
              onClick={() => switchMode('unit')}
            >
              2. اختبار وحدة كاملة
            </button>
            <button
              type="button"
              id="mode-comprehensive-btn"
              className={`tab-btn ${mode === 'comprehensive' ? 'tab-btn--active' : ''}`}
              style={{ textAlign: 'start' }}
              onClick={() => switchMode('comprehensive')}
            >
              3. الاختبار الشامل للمقرر
            </button>
            <button
              type="button"
              id="mode-sabr-btn"
              className={`tab-btn ${mode === 'sabr' ? 'tab-btn--active' : ''}`}
              style={{ textAlign: 'start', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
              onClick={() => switchMode('sabr')}
            >
              <span>4. بنك سبر الكامل</span>
              <span className="nav-badge" style={{ background: 'var(--color-primary)' }}>{SABR_QUESTIONS.length}</span>
            </button>
            <button
              type="button"
              id="mode-mistakes-btn"
              className={`tab-btn ${mode === 'mistakes' ? 'tab-btn--active' : ''}`}
              style={{ textAlign: 'start', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
              onClick={() => switchMode('mistakes')}
            >
              <span>5. إعادة الأسئلة الخاطئة</span>
              <span className="nav-badge" style={{ background: state.wrongQuestionIds.length > 0 ? 'var(--color-force)' : 'var(--ink-muted)' }}>
                {state.wrongQuestionIds.length}
              </span>
            </button>
          </div>

          {mode === 'lesson' && (
            <div style={{ marginBlockEnd: '1rem' }}>
              <label htmlFor="practice-lesson-select" style={{ display: 'block', fontSize: '0.84rem', fontWeight: 600, marginBlockEnd: '0.35rem' }}>
                اختر الدرس:
              </label>
              <select
                id="practice-lesson-select"
                className="unit-filter-select"
                style={{ inlineSize: '100%', fontSize: '0.88rem' }}
                value={selectedLessonId}
                onChange={(e) => switchMode('lesson', { lessonId: e.target.value })}
              >
                {LESSONS.map((l) => {
                  const u = getUnitById(l.unitId);
                  return (
                    <option key={l.id} value={l.id}>
                      [وحدة {u?.number} · {l.sectionCode}] {l.title}
                    </option>
                  );
                })}
              </select>
            </div>
          )}

          {mode === 'sabr' && (
            <div style={{ marginBlockEnd: '1rem' }}>
              <label htmlFor="sabr-unit-select" style={{ display: 'block', fontSize: '0.84rem', fontWeight: 600, marginBlockEnd: '0.35rem' }}>
                الوحدة:
              </label>
              <select
                id="sabr-unit-select"
                className="unit-filter-select"
                style={{ inlineSize: '100%', fontSize: '0.88rem', marginBlockEnd: '0.6rem' }}
                value={selectedUnitId}
                onChange={(e) => {
                  setSabrSection('all');
                  switchMode('sabr', { unitId: e.target.value });
                }}
              >
                <option value="all">كل الوحدات ({SABR_QUESTIONS.length})</option>
                {UNITS.map((u) => (
                  <option key={u.id} value={u.id}>
                    الوحدة {u.number}: {u.title} ({SABR_QUESTIONS.filter((q) => q.unitId === u.id).length})
                  </option>
                ))}
              </select>
              <label htmlFor="sabr-section-select" style={{ display: 'block', fontSize: '0.84rem', fontWeight: 600, marginBlockEnd: '0.35rem' }}>
                القسم:
              </label>
              <select
                id="sabr-section-select"
                className="unit-filter-select"
                style={{ inlineSize: '100%', fontSize: '0.88rem' }}
                value={sabrSection}
                onChange={(e) => {
                  setSabrSection(e.target.value);
                  setCurrentIdx(0);
                  setSessionAnswers({});
                }}
              >
                <option value="all">كل الأقسام</option>
                {Array.from(
                  new Set(
                    SABR_QUESTIONS.filter((q) => selectedUnitId === 'all' || q.unitId === selectedUnitId).map((q) => q.sectionCode!)
                  )
                ).map((sc) => (
                  <option key={sc} value={sc}>
                    {sc}
                  </option>
                ))}
              </select>
            </div>
          )}

          {mode === 'unit' && (
            <div style={{ marginBlockEnd: '1rem' }}>
              <label htmlFor="practice-unit-select" style={{ display: 'block', fontSize: '0.84rem', fontWeight: 600, marginBlockEnd: '0.35rem' }}>
                اختر الوحدة:
              </label>
              <select
                id="practice-unit-select"
                className="unit-filter-select"
                style={{ inlineSize: '100%', fontSize: '0.88rem' }}
                value={selectedUnitId}
                onChange={(e) => switchMode('unit', { unitId: e.target.value })}
              >
                {UNITS.map((u) => (
                  <option key={u.id} value={u.id}>
                    الوحدة {u.number}: {u.title}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Question Navigator Grid */}
          {activeQuestions.length > 0 && (
            <div style={{ paddingBlockStart: '0.85rem', borderBlockStart: '1px solid var(--border-subtle)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.83rem', marginBlockEnd: '0.5rem', color: 'var(--ink-secondary)' }}>
                <span>خريطة الأسئلة</span>
                <span>
                  النتيجة: <strong>{sessionCorrectCount}</strong> / {sessionAnsweredCount}
                </span>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.38rem' }}>
                {activeQuestions.map((q, idx) => {
                  const ans = sessionAnswers[q.id];
                  const prevSaved = state.questionAttempts[q.id];
                  let bg = 'var(--bg-canvas)';
                  let col = 'var(--ink-primary)';
                  if (ans !== undefined) {
                    bg = ans === q.correctIndex ? 'var(--color-success)' : 'var(--color-error)';
                    col = '#fff';
                  } else if (prevSaved) {
                    bg = prevSaved.correct ? 'var(--color-success-bg)' : 'var(--color-error-bg)';
                  }

                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => setCurrentIdx(idx)}
                      aria-label={`انتقل إلى السؤال ${idx + 1}`}
                      style={{
                        inlineSize: '34px',
                        blockSize: '34px',
                        borderRadius: '6px',
                        border: idx === safeIdx ? '2px solid var(--color-primary)' : '1px solid var(--border-strong)',
                        background: bg,
                        color: col,
                        fontWeight: 700,
                        fontSize: '0.85rem',
                        cursor: 'pointer',
                      }}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>

              {sessionAnsweredCount > 0 && (
                <button
                  type="button"
                  id="reset-current-quiz-btn"
                  className="btn btn--secondary btn--sm"
                  style={{ inlineSize: '100%', marginBlockStart: '0.85rem' }}
                  onClick={handleResetSet}
                >
                  <RotateCcw size={14} />
                  <span>إعادة محاولة هذه المجموعة</span>
                </button>
              )}
            </div>
          )}
        </aside>

        {/* Main Problem Solving Board */}
        <section className="question-board" aria-live="polite">
          {!currentQ ? (
            <div style={{ textAlign: 'center', paddingBlock: '2.5rem' }}>
              <Award size={44} color="var(--color-success)" style={{ marginBlockEnd: '0.75rem' }} />
              <h2 style={{ fontSize: '1.3rem', marginBlockEnd: '0.4rem' }}>
                سجلّك خالٍ من الأسئلة الخاطئة حاليًا!
              </h2>
              <p style={{ color: 'var(--ink-secondary)', marginBlockEnd: '1.25rem' }}>
                أي سؤال تخطئ فيه أثناء حل تمارين الدروس أو اختبارات الوحدات سيُحفظ هنا تلقائيًا لتعيد التدرّب عليه حتى تتقنه.
              </p>
              <button
                type="button"
                className="btn btn--primary"
                onClick={() => switchMode('comprehensive')}
              >
                <span>جرّب الاختبار الشامل للمقرر</span>
              </button>
            </div>
          ) : (
            <>
              {/* Question Header Meta */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', marginBlockEnd: '1rem', paddingBlockEnd: '0.75rem', borderBlockEnd: '1px solid var(--border-subtle)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                  <span style={{ fontWeight: 700, color: 'var(--color-primary)', fontSize: '0.92rem' }}>
                    السؤال {safeIdx + 1} من {activeQuestions.length}
                  </span>
                  <span
                    style={{
                      fontSize: '0.78rem',
                      fontWeight: 700,
                      padding: '0.16rem 0.55rem',
                      borderRadius: '999px',
                      background: 'var(--bg-subtle)',
                      color: 'var(--ink-secondary)',
                    }}
                  >
                    {currentQ.difficulty}
                  </span>
                  {relatedUnit && (
                    <span style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>
                      {relatedUnit.codeLabel}
                    </span>
                  )}
                </div>

                {state.questionAttempts[currentQ.id] && chosenOption === undefined && (
                  <span
                    style={{
                      fontSize: '0.78rem',
                      fontWeight: 600,
                      color: state.questionAttempts[currentQ.id].correct
                        ? 'var(--color-success)'
                        : 'var(--color-error)',
                    }}
                  >
                    {state.questionAttempts[currentQ.id].correct
                      ? '✓ حللته إجابة صحيحة سابقًا'
                      : '↺ أخطأت فيه سابقًا — حاول مجددًا'}
                  </span>
                )}
              </div>

              {/* Question Stem */}
              <div style={{ fontSize: '1.1rem', fontWeight: 600, lineHeight: 1.85, marginBlockEnd: '1.25rem' }}>
                {currentQ.ltr ? (
                  <div dir="ltr" style={{ textAlign: 'left' }}>{currentQ.stem}</div>
                ) : (
                  <RichText text={currentQ.stem} />
                )}
                {currentQ.needsFigure && (
                  <p style={{ fontSize: '0.84rem', fontWeight: 500, color: 'var(--color-warning)', marginBlock: '0.5rem 0' }}>
                    يعتمد هذا السؤال على شكل في الملف الأصلي — افتح رابط المصدر أسفل الصفحة لمشاهدته.
                  </p>
                )}
              </div>
              {currentQ.stemLatex && <MathTex tex={currentQ.stemLatex} display />}

              {/* MCQ Options */}
              <div className="options-stack" role="group" aria-label="خيارات الإجابة">
                {currentQ.options.map((opt, idx) => {
                  const isAnswered = chosenOption !== undefined;
                  const isCorrectOpt = idx === currentQ.correctIndex;
                  const isSelectedOpt = chosenOption === idx;

                  let cls = 'option-choice';
                  if (isAnswered) {
                    if (isCorrectOpt) cls += ' option-choice--correct';
                    else if (isSelectedOpt) cls += ' option-choice--wrong';
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      id={`practice-option-${idx}`}
                      className={cls}
                      disabled={isAnswered}
                      onClick={() => handleSelectOption(currentQ, idx)}
                    >
                      <span className="option-letter">{ARABIC_LETTERS[idx]}</span>
                      <span style={{ flex: 1 }}>
                        {currentQ.ltr ? <bdi dir="ltr">{opt.text}</bdi> : <RichText text={opt.text} />}
                        {opt.latex && <MathTex tex={opt.latex} />}
                      </span>
                      {isAnswered && isCorrectOpt && (
                        <CheckCircle2 size={20} color="var(--color-success)" style={{ flexShrink: 0 }} />
                      )}
                      {isAnswered && isSelectedOpt && !isCorrectOpt && (
                        <XCircle size={20} color="var(--color-error)" style={{ flexShrink: 0 }} />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Diagnostic Explanation Panel after Attempt */}
              {chosenOption !== undefined && (
                <div
                  id="practice-feedback-panel"
                  className={`feedback-panel ${
                    chosenOption === currentQ.correctIndex
                      ? 'feedback-panel--correct'
                      : 'feedback-panel--wrong'
                  }`}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700, fontSize: '1.04rem', marginBlockEnd: '0.55rem' }}>
                    {chosenOption === currentQ.correctIndex ? (
                      <>
                        <CheckCircle2 size={20} color="var(--color-success)" />
                        <span style={{ color: 'var(--color-success)' }}>
                          إجابة صحيحة!
                          {mode === 'mistakes' ? ' — أُزيل هذا السؤال من قائمة الأسئلة الخاطئة.' : ''}
                        </span>
                      </>
                    ) : (
                      <>
                        <XCircle size={20} color="var(--color-error)" />
                        <span style={{ color: 'var(--color-error)' }}>
                          إجابة غير صحيحة — الخيار الصحيح هو ({ARABIC_LETTERS[currentQ.correctIndex]})، وحُفظ السؤال في قائمة المراجعة.
                        </span>
                      </>
                    )}
                  </div>

                  {/* Specific diagnosis of why the student's wrong choice failed */}
                  {chosenOption !== currentQ.correctIndex &&
                    currentQ.options[chosenOption]?.distractorReason && (
                      <div
                        style={{
                          background: 'var(--bg-surface)',
                          border: '1px solid var(--color-error-border)',
                          borderRadius: 'var(--radius-sm)',
                          padding: '0.75rem 0.95rem',
                          marginBlockEnd: '0.8rem',
                          fontSize: '0.94rem',
                        }}
                      >
                        <strong style={{ color: 'var(--color-error)' }}>
                          تشخيص الخطأ في خيارك ({ARABIC_LETTERS[chosenOption]}):{' '}
                        </strong>
                        <RichText text={currentQ.options[chosenOption].distractorReason!} />
                      </div>
                    )}

                  {/* Full Solution */}
                  <div style={{ fontSize: '0.97rem', lineHeight: 1.85 }}>
                    <strong>الشرح وطريقة الحل: </strong>
                    <RichText text={currentQ.explanation} />
                  </div>

                  {currentQ.solutionLatex && <MathTex tex={currentQ.solutionLatex} display />}

                  {/* Expandable inspection of other distractors */}
                  <details style={{ marginBlockStart: '0.75rem', fontSize: '0.88rem' }}>
                    <summary style={{ cursor: 'pointer', fontWeight: 600, color: 'var(--ink-secondary)' }}>
                      لماذا استُبعدت بقية الخيارات الخاطئة؟
                    </summary>
                    <ul style={{ margin: '0.45rem 0 0', paddingInlineStart: '1.2rem' }}>
                      {currentQ.options.map((o, oIdx) => {
                        if (oIdx === currentQ.correctIndex || !o.distractorReason) return null;
                        return (
                          <li key={oIdx} style={{ marginBlockEnd: '0.3rem' }}>
                            <strong>الخيار ({ARABIC_LETTERS[oIdx]}): </strong>
                            <RichText text={o.distractorReason} />
                          </li>
                        );
                      })}
                    </ul>
                  </details>

                  {/* Link back to Associated Lesson + Source Attribution */}
                  <div
                    style={{
                      marginBlockStart: '0.95rem',
                      paddingBlockStart: '0.75rem',
                      borderBlockStart: '1px solid var(--border-subtle)',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      flexWrap: 'wrap',
                      gap: '0.75rem',
                    }}
                  >
                    {relatedLesson && (
                      <Link
                        to={`/lesson/${relatedLesson.id}`}
                        id="feedback-related-lesson-link"
                        className="btn btn--secondary btn--sm"
                      >
                        <BookOpen size={15} />
                        <span>راجع الدرس المرتبط: {relatedLesson.title}</span>
                      </Link>
                    )}

                    <a
                      href={currentQ.sourceUrl}
                      target="_blank"
                      rel="noreferrer"
                      style={{ fontSize: '0.8rem', color: 'var(--ink-muted)', display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}
                    >
                      <span>{currentQ.sourceTag}</span>
                      <ExternalLink size={12} />
                    </a>
                  </div>
                </div>
              )}

              {/* Bottom Prev / Next Question Bar */}
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '0.75rem',
                  marginBlockStart: '1.35rem',
                  paddingBlockStart: '1rem',
                  borderBlockStart: '1px solid var(--border-subtle)',
                  flexWrap: 'wrap',
                }}
              >
                <button
                  type="button"
                  id="prev-question-btn"
                  className="btn btn--secondary"
                  disabled={safeIdx === 0}
                  onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                >
                  <ArrowRight size={17} />
                  <span>السؤال السابق</span>
                </button>

                {sessionAnsweredCount === activeQuestions.length && activeQuestions.length > 0 && (
                  <span style={{ fontWeight: 700, color: 'var(--color-primary)', fontSize: '0.95rem' }}>
                    أنهيت المجموعة: {sessionCorrectCount} من {activeQuestions.length} صحيحة (
                    {Math.round((sessionCorrectCount / activeQuestions.length) * 100)}%)
                  </span>
                )}

                <button
                  type="button"
                  id="next-question-btn"
                  className="btn btn--primary"
                  disabled={safeIdx >= activeQuestions.length - 1}
                  onClick={() => setCurrentIdx((i) => Math.min(activeQuestions.length - 1, i + 1))}
                >
                  <span>السؤال التالي</span>
                  <ArrowLeft size={17} />
                </button>
              </div>
            </>
          )}
        </section>
      </div>
    </div>
  );
};
