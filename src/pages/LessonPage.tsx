import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  CheckCircle2,
  Circle,
  Clock,
  AlertTriangle,
  HelpCircle,
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Target,
  CheckSquare,
} from 'lucide-react';
import { COURSE_CONFIG } from '../config/courseConfig';
import {
  UNITS,
  getLessonById,
  getUnitById,
  getLessonsByUnit,
  getAdjacentLessons,
  getQuestionsByLesson,
} from '../data';
import { useProgress } from '../hooks/useProgress';
import { MathTex, RichText } from '../components/MathTex';
import { InteractivePhysicsLab } from '../components/InteractiveLabs';
import { PhysicsDiagram } from '../components/PhysicsDiagrams';

const ARABIC_LETTERS = ['أ', 'ب', 'ج', 'د'];

export const LessonPage: React.FC = () => {
  const { lessonId } = useParams<{ lessonId: string }>();
  const lesson = getLessonById(lessonId || '') || getLessonById(COURSE_CONFIG.defaultFirstLessonId)!;
  const unit = getUnitById(lesson.unitId)!;
  const unitLessons = getLessonsByUnit(unit.id);
  const { prev, next } = getAdjacentLessons(lesson.id);
  const lessonQuestions = getQuestionsByLesson(lesson.id);

  const { state, setLastLesson, toggleLessonCompleted, markLessonCompleted } = useProgress();
  const [quickSelected, setQuickSelected] = useState<number | null>(null);
  const [showAllUnitsIndex, setShowAllUnitsIndex] = useState(false);

  useEffect(() => {
    setLastLesson(lesson.id);
    setQuickSelected(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    document.title = `${lesson.title} (${unit.codeLabel}) | ${COURSE_CONFIG.code}`;
  }, [lesson.id, lesson.title, unit.codeLabel, setLastLesson]);

  const isCompleted = state.completedLessons.includes(lesson.id);

  return (
    <div className="lesson-layout">
      {/* Sidebar Index of Current Unit & Course Switcher */}
      <aside className="lesson-sidebar" aria-label="فهرس دروس الوحدة">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBlockEnd: '0.5rem' }}>
          <span className="lesson-sidebar__heading" style={{ margin: 0 }}>
            {unit.codeLabel}: {unit.title}
          </span>
          <button
            type="button"
            className="icon-btn"
            style={{ minBlockSize: '28px', paddingInline: '0.5rem', fontSize: '0.78rem' }}
            onClick={() => setShowAllUnitsIndex((s) => !s)}
          >
            {showAllUnitsIndex ? 'هذه الوحدة' : 'كل الوحدات'}
          </button>
        </div>

        {!showAllUnitsIndex ? (
          <ul className="lesson-sidebar__list">
            {unitLessons.map((item) => {
              const done = state.completedLessons.includes(item.id);
              const active = item.id === lesson.id;
              return (
                <li key={item.id}>
                  <Link
                    to={`/lesson/${item.id}`}
                    className={`lesson-sidebar__item ${active ? 'lesson-sidebar__item--active' : ''}`}
                  >
                    {done ? (
                      <CheckCircle2 size={15} color="var(--color-success)" style={{ flexShrink: 0 }} />
                    ) : (
                      <Circle size={15} style={{ flexShrink: 0 }} />
                    )}
                    <span>
                      <bdi dir="ltr" style={{ fontSize: '0.76rem', opacity: 0.8 }}>
                        [{item.sectionCode}]
                      </bdi>{' '}
                      {item.title}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
            {UNITS.map((u) => {
              const ls = getLessonsByUnit(u.id);
              return (
                <div key={u.id}>
                  <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--color-primary)', marginBlockEnd: '0.2rem' }}>
                    {u.number}. {u.title}
                  </div>
                  <ul className="lesson-sidebar__list">
                    {ls.map((item) => (
                      <li key={item.id}>
                        <Link
                          to={`/lesson/${item.id}`}
                          onClick={() => setShowAllUnitsIndex(false)}
                          className={`lesson-sidebar__item ${item.id === lesson.id ? 'lesson-sidebar__item--active' : ''}`}
                          style={{ fontSize: '0.82rem', paddingBlock: '0.3rem' }}
                        >
                          <span>{item.title}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        )}

        <div style={{ marginBlockStart: '1rem', paddingBlockStart: '0.85rem', borderBlockStart: '1px solid var(--border-subtle)', display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
          <Link to={`/practice?mode=lesson&lessonId=${lesson.id}`} className="btn btn--secondary btn--sm">
            <CheckSquare size={15} />
            <span>تمارين هذا الدرس ({lessonQuestions.length})</span>
          </Link>
          <Link to={`/practice?mode=unit&unitId=${unit.id}`} className="btn btn--secondary btn--sm">
            <span>اختبار {unit.codeLabel}</span>
          </Link>
        </div>
      </aside>

      {/* Main 68ch Editorial Reading Sheet */}
      <article className="reading-sheet">
        <div className="reading-column">
          <nav className="lesson-breadcrumb" aria-label="مسار الصفحة">
            <Link to="/">المسار الدراسي</Link>
            <span aria-hidden="true">/</span>
            <span>
              {unit.codeLabel}: {unit.title}
            </span>
            <span aria-hidden="true">/</span>
            <bdi dir="ltr">Section {lesson.sectionCode}</bdi>
          </nav>

          <h1 id="lesson-main-title" style={{ marginBlockEnd: '0.35rem' }}>
            {lesson.title}
          </h1>
          <p className="lesson-subtitle">{lesson.subtitle}</p>

          <div className="lesson-meta-bar">
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
              <Clock size={15} aria-hidden="true" />
              <span>زمن القراءة والفهم: {lesson.estimatedMinutes} دقيقة</span>
            </span>

            <a
              href={lesson.sourceRef.slidesUrl}
              target="_blank"
              rel="noreferrer"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', fontWeight: 600 }}
            >
              <span>
                {lesson.sourceRef.slidesName} ({lesson.sourceRef.slidesPages})
              </span>
              <ExternalLink size={13} aria-hidden="true" />
            </a>

            <button
              type="button"
              id="toggle-complete-lesson-btn"
              onClick={() => toggleLessonCompleted(lesson.id)}
              className={`btn btn--sm ${isCompleted ? 'btn--secondary' : 'btn--primary'}`}
              style={{ marginInlineStart: 'auto' }}
            >
              <CheckCircle2 size={16} color={isCompleted ? 'var(--color-success)' : 'currentColor'} />
              <span>{isCompleted ? 'درس مكتمل' : 'علّم الدرس كمكتمل'}</span>
            </button>
          </div>

          {/* 1. What the student will understand */}
          <section className="objectives-box" aria-labelledby="objectives-heading">
            <h2 id="objectives-heading" className="objectives-box__title">
              <Target size={18} aria-hidden="true" />
              <span>ما ستفهمه في هذا الدرس</span>
            </h2>
            <ul>
              {lesson.objectives.map((obj, idx) => (
                <li key={idx}>
                  <RichText text={obj} />
                </li>
              ))}
            </ul>
          </section>

          {/* 2. Conceptual & Mathematical Sections */}
          {lesson.sections.map((sec, idx) => (
            <section key={idx} className="prose-section">
              <h2>{sec.heading}</h2>
              {sec.paragraphs.map((p, pIdx) => (
                <p key={pIdx}>
                  <RichText text={p} />
                </p>
              ))}
              {sec.highlightRule && (
                <div className="law-callout">
                  <div className="law-callout__label">{sec.highlightRule.label}</div>
                  <MathTex tex={sec.highlightRule.latex} display />
                  <div className="law-callout__caption">
                    <RichText text={sec.highlightRule.caption} />
                  </div>
                </div>
              )}
              {sec.bulletPoints && (
                <ul>
                  {sec.bulletPoints.map((bp, bIdx) => (
                    <li key={bIdx}>
                      <RichText text={bp} />
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          {/* 3. Interactive Physics Lab or Precision Diagram */}
          {lesson.interactiveLab && (
            <div style={{ marginBlock: '2rem' }}>
              <InteractivePhysicsLab
                type={lesson.interactiveLab.type}
                title={lesson.interactiveLab.title}
                prompt={lesson.interactiveLab.prompt}
              />
            </div>
          )}

          {lesson.diagram && <PhysicsDiagram spec={lesson.diagram} />}

          {/* 4. Concept Comparison Table (if applicable) */}
          {lesson.comparison && (
            <section style={{ marginBlock: '2rem' }}>
              <h3>{lesson.comparison.title}</h3>
              <div className="comparison-wrap">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      {lesson.comparison.headers.map((h, i) => (
                        <th key={i}>
                          <RichText text={h} />
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {lesson.comparison.rows.map((row, rIdx) => (
                      <tr key={rIdx}>
                        {row.map((cell, cIdx) => (
                          <td key={cIdx} style={{ fontWeight: cIdx === 0 ? 600 : 400 }}>
                            <RichText text={cell} />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {/* 5. How to Choose the Solution Method */}
          <section className="method-guide" aria-labelledby="method-guide-heading">
            <h2 id="method-guide-heading" style={{ fontSize: '1.15rem', marginBlockEnd: '0.4rem' }}>
              {lesson.methodGuide.title}
            </h2>
            <ol>
              {lesson.methodGuide.steps.map((st, idx) => (
                <li key={idx}>
                  <RichText text={st} />
                </li>
              ))}
            </ol>
          </section>

          {/* 6. Progressive Worked Examples (2+ per lesson) */}
          <section aria-labelledby="worked-examples-heading" style={{ marginBlockStart: '2.25rem' }}>
            <h2 id="worked-examples-heading">أمثلة محلولة خطوة بخطوة</h2>
            {lesson.examples.map((ex, exIdx) => (
              <div key={ex.id} className="example-block">
                <div className="example-block__header">
                  <strong style={{ fontFamily: 'var(--font-heading)', fontSize: '1.02rem' }}>
                    مثال {exIdx + 1}: {ex.title}
                  </strong>
                  <span
                    style={{
                      fontSize: '0.78rem',
                      fontWeight: 700,
                      padding: '0.18rem 0.6rem',
                      borderRadius: '999px',
                      background: 'var(--bg-tint-primary)',
                      color: 'var(--color-primary)',
                    }}
                  >
                    مستوى {ex.difficulty}
                  </span>
                </div>

                <div className="example-block__body">
                  <p style={{ margin: 0, fontWeight: 500, fontSize: '1.02rem' }}>
                    <RichText text={ex.problem} />
                  </p>

                  <div className="example-strategy">
                    <strong>خطة اختيار الحل: </strong>
                    <RichText text={ex.strategyNote} />
                  </div>

                  <div className="step-list">
                    {ex.steps.map((step, sIdx) => (
                      <div key={sIdx} className="step-row">
                        <div>
                          <div style={{ fontWeight: 700, fontSize: '0.93rem', marginBlockEnd: '0.3rem' }}>
                            الخطوة {sIdx + 1}: {step.stepTitle}
                          </div>
                          {step.mathLatex && <MathTex tex={step.mathLatex} display />}
                          <div style={{ fontSize: '0.94rem' }}>
                            <RichText text={step.explanation} />
                          </div>
                        </div>

                        <div className="step-row__why">
                          <span className="step-row__why-label">لماذا تنجح هذه الخطوة؟</span>
                          <RichText text={step.whyItWorks} />
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="example-answer">
                    <RichText text={`النتيجة النهائية: ${ex.finalAnswer}`} />
                  </div>
                </div>
              </div>
            ))}
          </section>

          {/* 7. Common Exam Mistake Warning */}
          <section className="mistake-alert" aria-labelledby="mistake-heading">
            <div id="mistake-heading" className="mistake-alert__title">
              <AlertTriangle size={19} aria-hidden="true" />
              <span>تنبيه خطأ شائع في الاختبارات: {lesson.commonMistake.title}</span>
            </div>
            <div className="mistake-grid">
              <div className="mistake-col" style={{ border: '1px solid var(--color-error-border)' }}>
                <strong style={{ color: 'var(--color-error)', display: 'block', marginBlockEnd: '0.25rem' }}>
                  الخطأ الشائع:
                </strong>
                <RichText text={lesson.commonMistake.wrongApproach} />
              </div>
              <div className="mistake-col" style={{ border: '1px solid var(--color-success-border)' }}>
                <strong style={{ color: 'var(--color-success)', display: 'block', marginBlockEnd: '0.25rem' }}>
                  الصواب المعتمد:
                </strong>
                <RichText text={lesson.commonMistake.rightApproach} />
              </div>
            </div>
          </section>

          {/* 8. Inline Quick Understanding Check */}
          <section
            style={{
              background: 'var(--bg-canvas)',
              border: '1px solid var(--border-strong)',
              borderRadius: 'var(--radius-md)',
              padding: '1.25rem 1.35rem',
              marginBlock: '2rem',
            }}
            aria-labelledby="quick-check-heading"
          >
            <h2 id="quick-check-heading" style={{ fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: '0.45rem', marginBlockEnd: '0.65rem' }}>
              <HelpCircle size={19} color="var(--color-primary)" aria-hidden="true" />
              <span>تحقق سريع من فهمك للدرس</span>
            </h2>
            <p style={{ fontWeight: 600, marginBlock: '0 1rem' }}>
              <RichText text={lesson.quickCheck.question} />
            </p>

            <div className="options-stack" style={{ marginBlock: '0.75rem' }}>
              {lesson.quickCheck.options.map((opt, oIdx) => {
                const answered = quickSelected !== null;
                const isRight = oIdx === lesson.quickCheck.correctIndex;
                const isPicked = quickSelected === oIdx;
                let cls = 'option-choice';
                if (answered && isRight) cls += ' option-choice--correct';
                else if (answered && isPicked && !isRight) cls += ' option-choice--wrong';

                return (
                  <button
                    key={oIdx}
                    type="button"
                    id={`quick-check-opt-${oIdx}`}
                    className={cls}
                    onClick={() => {
                      setQuickSelected(oIdx);
                      if (oIdx === lesson.quickCheck.correctIndex) {
                        markLessonCompleted(lesson.id);
                      }
                    }}
                  >
                    <span className="option-letter">{ARABIC_LETTERS[oIdx]}</span>
                    <span>
                      <RichText text={opt} />
                    </span>
                  </button>
                );
              })}
            </div>

            {quickSelected !== null && (
              <div
                className={`feedback-panel ${
                  quickSelected === lesson.quickCheck.correctIndex
                    ? 'feedback-panel--correct'
                    : 'feedback-panel--wrong'
                }`}
                role="status"
              >
                <strong style={{ display: 'block', marginBlockEnd: '0.3rem' }}>
                  {quickSelected === lesson.quickCheck.correctIndex
                    ? 'إجابة صحيحة! أحسنت الفهم — عُلِّم هذا الدرس كمكتمل في مسارك.'
                    : `ليست دقيقة — الإجابة الصحيحة هي (${ARABIC_LETTERS[lesson.quickCheck.correctIndex]}).`}
                </strong>
                <RichText text={lesson.quickCheck.explanation} />
              </div>
            )}
          </section>

          {/* Source Documentation & Transition to Practice / Next Lesson */}
          <div
            style={{
              fontSize: '0.83rem',
              color: 'var(--ink-muted)',
              paddingBlock: '0.75rem',
              borderBlockStart: '1px solid var(--border-subtle)',
              marginBlockEnd: '1.25rem',
            }}
          >
            توثيق المصدر: <bdi dir="ltr">{lesson.sourceRef.textbookSection}</bdi> · عرض{' '}
            <a href={lesson.sourceRef.slidesUrl} target="_blank" rel="noreferrer">
              {lesson.sourceRef.slidesName}
            </a>{' '}
            ({lesson.sourceRef.slidesPages}).
          </div>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '0.85rem',
              paddingBlockStart: '0.5rem',
            }}
          >
            {prev ? (
              <Link to={`/lesson/${prev.id}`} className="btn btn--secondary" id="prev-lesson-btn">
                <ArrowRight size={17} />
                <span>السابق: {prev.title}</span>
              </Link>
            ) : (
              <span />
            )}

            <Link
              to={`/practice?mode=lesson&lessonId=${lesson.id}`}
              className="btn btn--force"
              id="go-to-lesson-practice-btn"
            >
              <CheckSquare size={17} />
              <span>حل تمارين الدرس ({lessonQuestions.length})</span>
            </Link>

            {next ? (
              <Link to={`/lesson/${next.id}`} className="btn btn--primary" id="next-lesson-btn">
                <span>التالي: {next.title}</span>
                <ArrowLeft size={17} />
              </Link>
            ) : (
              <Link to="/practice?mode=comprehensive" className="btn btn--primary" id="finish-to-final-exam-btn">
                <span>انتقل للاختبار الشامل</span>
                <ArrowLeft size={17} />
              </Link>
            )}
          </div>
        </div>
      </article>
    </div>
  );
};
