import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Circle, Play, RotateCcw, ExternalLink } from 'lucide-react';
import { COURSE_CONFIG } from '../config/courseConfig';
import { UNITS, LESSONS, QUESTIONS, SABR_QUESTIONS, getLessonById, getUnitById, getLessonsByUnit } from '../data';
import { useProgress } from '../hooks/useProgress';
import { InteractivePhysicsLab } from '../components/InteractiveLabs';
import { RichText } from '../components/MathTex';
import type { InteractiveLabType } from '../types/course';

const HERO_LABS: { id: InteractiveLabType; label: string }[] = [
  { id: 'inclined-plane', label: 'توازن القوى على مستوى مائل' },
  { id: 'projectile-strobe', label: 'مسار المقذوفات' },
  { id: 'torque-rotation', label: 'العزم والدوران' },
];

export const HomePage: React.FC = () => {
  const { state } = useProgress();
  const [heroLab, setHeroLab] = useState<InteractiveLabType>('inclined-plane');

  useEffect(() => {
    document.title = `${COURSE_CONFIG.code} | ${COURSE_CONFIG.platformName} — ${COURSE_CONFIG.name}`;
  }, []);

  const currentLesson =
    getLessonById(state.lastLessonId) ||
    LESSONS.find((l) => !state.completedLessons.includes(l.id)) ||
    LESSONS[0];
  const currentUnit = getUnitById(currentLesson.unitId);

  const completedCount = state.completedLessons.length;
  const totalLessons = LESSONS.length;
  const progressPct = Math.round((completedCount / totalLessons) * 100);
  const attemptedCount = QUESTIONS.filter((q) => state.questionAttempts[q.id]).length;

  return (
    <div>
      {/* Editorial Asymmetric Hero Spread */}
      <section className="hero-spread" aria-labelledby="course-main-heading">
        <div className="hero-copy">
          <div className="hero-copy__eyebrow">
            <span>{COURSE_CONFIG.institution}</span>
            <span aria-hidden="true">·</span>
            <bdi dir="ltr">{COURSE_CONFIG.codeEn}</bdi>
          </div>

          <h1 id="course-main-heading" style={{ marginBlockEnd: '0.75rem' }}>
            <span className="hero-copy__code">{COURSE_CONFIG.code}</span>
            <span className="hero-copy__title">{COURSE_CONFIG.name}</span>
          </h1>

          <p className="hero-copy__lead">{COURSE_CONFIG.heroTagline}</p>

          {/* Prominent Resume Studying Spotlight */}
          <div className="resume-spotlight" aria-label="متابعة المذاكرة والتقدم الحالي">
            <div className="resume-spotlight__top">
              <div>
                <span className="resume-spotlight__label">
                  {completedCount === 0 ? 'ابدأ مسارك الدراسي من هنا' : 'محطتك الحالية في المسار'}
                </span>
                <div className="resume-spotlight__lesson">
                  {currentUnit?.codeLabel}: {currentLesson.title}
                </div>
              </div>

              <Link
                to={`/lesson/${currentLesson.id}`}
                id="resume-study-cta"
                className="btn btn--primary"
              >
                <Play size={17} aria-hidden="true" />
                <span>أكمل المذاكرة</span>
                <ArrowLeft size={17} aria-hidden="true" />
              </Link>
            </div>

            <div
              className="progress-meter"
              role="progressbar"
              aria-valuenow={progressPct}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="نسبة إنجاز دروس المقرر"
            >
              <div className="progress-meter__fill" style={{ inlineSize: `${progressPct}%` }} />
            </div>

            <div className="resume-spotlight__meta">
              <span>
                التقدّم: <strong>{completedCount}</strong> من <strong>{totalLessons}</strong> درسًا ({progressPct}%)
              </span>
              <span>
                التمارين المحلولة: <strong>{attemptedCount}</strong> من <strong>{QUESTIONS.length}</strong>
              </span>
              <Link
                to="/practice?mode=sabr&unitId=all"
                id="home-sabr-bank-link"
                style={{ fontWeight: 700 }}
              >
                بنك سبر الكامل ({SABR_QUESTIONS.length} سؤالًا)
              </Link>
              {state.wrongQuestionIds.length > 0 && (
                <Link
                  to="/practice?mode=mistakes"
                  id="home-retry-mistakes-link"
                  style={{ color: 'var(--color-force)', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}
                >
                  <RotateCcw size={14} aria-hidden="true" />
                  <span>أعد {state.wrongQuestionIds.length} أسئلة أخطأت فيها</span>
                </Link>
              )}
            </div>
          </div>

          <div className="hero-actions">
            <Link to="/study" id="hero-study-hub-btn" className="btn btn--secondary">
              <span>المذاكرة السريعة والقوانين</span>
            </Link>
            <Link to="/practice?mode=comprehensive" id="hero-comprehensive-exam-btn" className="btn btn--secondary">
              <span>الاختبار الشامل للمقرر</span>
            </Link>
          </div>
        </div>

        {/* Interactive Mechanics Visual Workbench */}
        <div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBlockEnd: '0.65rem' }} role="tablist" aria-label="ظواهر ميكانيكية تفاعلية">
            {HERO_LABS.map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={heroLab === item.id}
                id={`hero-lab-tab-${item.id}`}
                onClick={() => setHeroLab(item.id)}
                className={`tab-btn ${heroLab === item.id ? 'tab-btn--active' : ''}`}
                style={{ fontSize: '0.84rem', padding: '0.42rem 0.8rem' }}
              >
                {item.label}
              </button>
            ))}
          </div>
          <InteractivePhysicsLab
            type={heroLab}
            title={
              heroLab === 'inclined-plane'
                ? 'استكشف توازن القوى على جسم فوق مستوى مائل'
                : heroLab === 'projectile-strobe'
                  ? 'استكشف استقلال مركبتي السرعة في المقذوفات'
                  : 'استكشف ذراع القوة وعزم الدوران حول محور ثابت'
            }
            prompt="حرّك المؤشرات لملاحظة استجابة المتجهات والتسارع لحظيًا وفق قوانين الميكانيكا."
          />
        </div>
      </section>

      {/* Course Trajectory Spine (3 Physical Arcs -> 10 Units -> 24 Lessons Ledger) */}
      <section className="course-path-section" aria-labelledby="syllabus-path-heading">
        <div className="section-heading-row">
          <div>
            <h2 id="syllabus-path-heading" style={{ marginBlockEnd: '0.25rem' }}>
              مسار المقرر الدراسي (الوحدات 1 – 10)
            </h2>
            <p style={{ margin: 0, color: 'var(--ink-secondary)', fontSize: '0.96rem' }}>
              مرتّب وفق التوصيف الرسمي لمقرر {COURSE_CONFIG.code} وسلايدات الشرح المعتمدة — اقرأ الدرس، ثم طبّق على تمارينه المتدرجة واختبار وحدته.
            </p>
          </div>
          <Link to="/study?tab=formulas" className="btn btn--secondary btn--sm">
            <span>فهرس القوانين القابل للبحث</span>
          </Link>
        </div>

        {COURSE_CONFIG.arcs.map((arc) => {
          const arcUnits = UNITS.filter((u) => u.arc === arc.id);
          return (
            <div key={arc.id} className="arc-block">
              <div className="arc-header">
                <h3 className="arc-header__title">{arc.label}</h3>
                <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--ink-muted)' }}>
                  {arc.chaptersRange}
                </span>
                <p className="arc-header__desc">{arc.description}</p>
              </div>

              <div className="unit-spine">
                {arcUnits.map((unit) => {
                  const unitLessons = getLessonsByUnit(unit.id);
                  const unitDone = unitLessons.filter((l) => state.completedLessons.includes(l.id)).length;
                  const isUnitComplete = unitDone === unitLessons.length && unitLessons.length > 0;
                  const isCurrentUnit = currentLesson.unitId === unit.id;

                  return (
                    <article
                      key={unit.id}
                      id={`unit-${unit.id}`}
                      className={`unit-node ${isUnitComplete ? 'unit-node--complete' : ''} ${isCurrentUnit ? 'unit-node--current' : ''}`}
                    >
                      <div className="unit-node__head">
                        <div>
                          <span className="unit-node__num">
                            {unit.codeLabel} · <bdi dir="ltr">{unit.titleEn}</bdi> · {unit.hours} ساعات معتمدة
                          </span>
                          <h4 className="unit-node__title">{unit.title}</h4>
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                          <span
                            style={{
                              fontSize: '0.82rem',
                              fontWeight: 700,
                              padding: '0.22rem 0.65rem',
                              borderRadius: '999px',
                              background: isUnitComplete ? 'var(--color-success-bg)' : 'var(--bg-subtle)',
                              color: isUnitComplete ? 'var(--color-success)' : 'var(--ink-secondary)',
                            }}
                          >
                            {unitDone} / {unitLessons.length} دروس
                          </span>
                          <Link
                            to={`/practice?mode=unit&unitId=${unit.id}`}
                            className="btn btn--secondary btn--sm"
                            id={`unit-exam-btn-${unit.id}`}
                          >
                            <span>اختبار الوحدة</span>
                          </Link>
                        </div>
                      </div>

                      <p className="unit-node__summary">
                        <RichText text={unit.summary} />
                      </p>

                      <ol className="lesson-ledger">
                        {unitLessons.map((lesson) => {
                          const isDone = state.completedLessons.includes(lesson.id);
                          const isCurrent = currentLesson.id === lesson.id;
                          return (
                            <li key={lesson.id} className="lesson-ledger__row">
                              <Link
                                to={`/lesson/${lesson.id}`}
                                className="lesson-ledger__link"
                                id={`home-lesson-link-${lesson.id}`}
                              >
                                {isDone ? (
                                  <CheckCircle2 size={18} color="var(--color-success)" aria-label="درس مكتمل" />
                                ) : (
                                  <Circle size={18} color="var(--ink-muted)" aria-label="درس غير مكتمل" />
                                )}
                                <span className="lesson-ledger__sec">Sec {lesson.sectionCode}</span>
                                <span className="lesson-ledger__name">{lesson.title}</span>
                                {isCurrent && <span className="lesson-ledger__current-tag">الدرس الحالي</span>}
                              </Link>

                              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.84rem', color: 'var(--ink-muted)' }}>
                                <span>{lesson.estimatedMinutes} د</span>
                                <Link
                                  to={`/practice?mode=lesson&lessonId=${lesson.id}`}
                                  style={{ fontWeight: 600 }}
                                >
                                  تمارين
                                </Link>
                              </div>
                            </li>
                          );
                        })}
                      </ol>

                      <div
                        style={{
                          marginBlockStart: '0.75rem',
                          paddingBlockStart: '0.6rem',
                          borderBlockStart: '1px dashed var(--border-subtle)',
                          display: 'flex',
                          flexWrap: 'wrap',
                          gap: '1rem',
                          fontSize: '0.8rem',
                          color: 'var(--ink-muted)',
                        }}
                      >
                        <a href={unit.slidesUrl} target="_blank" rel="noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                          <span>المصدر: {unit.slidesName}</span>
                          <ExternalLink size={12} aria-hidden="true" />
                        </a>
                        <a href={unit.trainingUrl} target="_blank" rel="noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                          <span>تدريبات: {unit.trainingName}</span>
                          <ExternalLink size={12} aria-hidden="true" />
                        </a>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          );
        })}
      </section>
    </div>
  );
};
