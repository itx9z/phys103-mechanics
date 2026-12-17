import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, Bookmark, RotateCw, CheckCircle2, ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react';
import { COURSE_CONFIG } from '../config/courseConfig';
import { UNITS, LESSONS, FORMULAS, FLASHCARDS, getLessonById, getUnitById, getLessonsByUnit } from '../data';
import { useProgress } from '../hooks/useProgress';
import { MathTex, RichText } from '../components/MathTex';

type StudyTab = 'summaries' | 'formulas' | 'flashcards';

export const StudyHubPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialTab = (searchParams.get('tab') as StudyTab) || 'summaries';
  const [activeTab, setActiveTab] = useState<StudyTab>(
    ['summaries', 'formulas', 'flashcards'].includes(initialTab) ? initialTab : 'summaries'
  );
  const [query, setQuery] = useState('');
  const [unitFilter, setUnitFilter] = useState<string>('all');
  const [onlyBookmarked, setOnlyBookmarked] = useState(false);

  // Flashcard state
  const [cardIndex, setCardIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const { state, toggleFormulaBookmark, toggleFlashcardReviewed } = useProgress();

  useEffect(() => {
    document.title = `المذاكرة السريعة والقوانين | ${COURSE_CONFIG.code} — ${COURSE_CONFIG.platformName}`;
  }, []);

  const handleTabChange = (tab: StudyTab) => {
    setActiveTab(tab);
    setSearchParams({ tab });
  };

  const normalizedQuery = query.trim().toLowerCase();

  const filteredUnits = useMemo(() => {
    return UNITS.filter((u) => {
      if (unitFilter !== 'all' && u.id !== unitFilter) return false;
      if (!normalizedQuery) return true;
      const unitLessons = getLessonsByUnit(u.id);
      const haystack = [
        u.title,
        u.titleEn,
        u.summary,
        ...u.quickReviewPoints,
        ...unitLessons.map((l) => `${l.title} ${l.subtitle}`),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(normalizedQuery);
    });
  }, [unitFilter, normalizedQuery]);

  const filteredFormulas = useMemo(() => {
    return FORMULAS.filter((f) => {
      if (unitFilter !== 'all' && f.unitId !== unitFilter) return false;
      if (onlyBookmarked && !state.bookmarkedFormulas.includes(f.id)) return false;
      if (!normalizedQuery) return true;
      const haystack = [
        f.title,
        f.whenToUse,
        f.latex,
        ...f.variables.map((v) => `${v.symbol} ${v.meaning} ${v.unit}`),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(normalizedQuery);
    });
  }, [unitFilter, onlyBookmarked, state.bookmarkedFormulas, normalizedQuery]);

  const filteredCards = useMemo(() => {
    return FLASHCARDS.filter((c) => {
      if (unitFilter !== 'all' && c.unitId !== unitFilter) return false;
      if (!normalizedQuery) return true;
      return `${c.front} ${c.back} ${c.category}`.toLowerCase().includes(normalizedQuery);
    });
  }, [unitFilter, normalizedQuery]);

  useEffect(() => {
    setCardIndex(0);
    setFlipped(false);
  }, [unitFilter, normalizedQuery]);

  const lastLesson = getLessonById(state.lastLessonId) || LESSONS[0];
  const lastUnit = getUnitById(lastLesson.unitId);

  const safeCardIndex = filteredCards.length > 0 ? Math.min(cardIndex, filteredCards.length - 1) : 0;
  const currentCard = filteredCards[safeCardIndex];

  return (
    <div>
      <header style={{ marginBlockEnd: '1.5rem' }}>
        <h1 style={{ marginBlockEnd: '0.35rem' }}>مركز المذاكرة والمراجعة السريعة</h1>
        <p style={{ margin: 0, color: 'var(--ink-secondary)', maxInlineSize: '65ch' }}>
          ملخصات قابلة للبحث لكل وحدة، ودليل شامل للقوانين والرموز والوحدات، وبطاقات مراجعة سريعة للمفاهيم الامتحانية المتكررة في {COURSE_CONFIG.code}.
        </p>
      </header>

      {/* Unit-Level Progress & Last Lesson Overview */}
      <section
        style={{
          background: 'var(--bg-surface)',
          border: '1px solid var(--border-subtle)',
          borderRadius: 'var(--radius-lg)',
          padding: '1.15rem 1.35rem',
          marginBlockEnd: '1.5rem',
        }}
        aria-label="ملخص التقدم على مستوى الوحدات"
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '0.75rem',
            marginBlockEnd: '1rem',
          }}
        >
          <div>
            <span style={{ fontSize: '0.82rem', color: 'var(--ink-muted)', display: 'block' }}>
              آخر درس توقفت عنده
            </span>
            <strong style={{ fontSize: '1.02rem' }}>
              {lastUnit?.codeLabel}: {lastLesson.title}
            </strong>
          </div>
          <Link to={`/lesson/${lastLesson.id}`} className="btn btn--primary btn--sm">
            <span>متابعة الدرس</span>
            <ArrowLeft size={15} aria-hidden="true" />
          </Link>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(175px, 1fr))',
            gap: '0.65rem',
          }}
        >
          {UNITS.map((u) => {
            const uLessons = getLessonsByUnit(u.id);
            const done = uLessons.filter((l) => state.completedLessons.includes(l.id)).length;
            const pct = Math.round((done / uLessons.length) * 100);
            return (
              <div
                key={u.id}
                style={{
                  padding: '0.55rem 0.75rem',
                  borderRadius: 'var(--radius-sm)',
                  background: 'var(--bg-canvas)',
                  border: '1px solid var(--border-subtle)',
                  fontSize: '0.83rem',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 600, marginBlockEnd: '0.3rem' }}>
                  <span>
                    وحدة {u.number}: {u.title}
                  </span>
                  <span style={{ color: pct === 100 ? 'var(--color-success)' : 'var(--ink-muted)' }}>
                    {done}/{uLessons.length}
                  </span>
                </div>
                <div className="progress-meter" style={{ blockSize: '5px' }}>
                  <div className="progress-meter__fill" style={{ inlineSize: `${pct}%` }} />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Search & Unit Filter Controls */}
      <div className="search-bar-wrap" role="search">
        <div style={{ position: 'relative', flex: 1, minInlineSize: '240px' }}>
          <Search
            size={18}
            aria-hidden="true"
            style={{
              position: 'absolute',
              insetInlineStart: '0.9rem',
              insetBlockStart: '50%',
              transform: 'translateY(-50%)',
              color: 'var(--ink-muted)',
              pointerEvents: 'none',
            }}
          />
          <input
            id="study-search-input"
            type="search"
            className="search-input"
            style={{ inlineSize: '100%', paddingInlineStart: '2.5rem' }}
            placeholder="ابحث في الملخصات أو القوانين أو الرموز (مثال: عزم، نابض، مقذوف، زخم...)"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="ابحث في الملخصات والقوانين والبطاقات"
          />
        </div>

        <select
          id="study-unit-filter"
          className="unit-filter-select"
          value={unitFilter}
          onChange={(e) => setUnitFilter(e.target.value)}
          aria-label="تصفية حسب الوحدة"
        >
          <option value="all">جميع الوحدات (1 – 10)</option>
          {UNITS.map((u) => (
            <option key={u.id} value={u.id}>
              الوحدة {u.number}: {u.title}
            </option>
          ))}
        </select>
      </div>

      {/* Mode Tabs */}
      <div className="study-tabs" role="tablist" aria-label="أقسام المذاكرة">
        <button
          type="button"
          role="tab"
          id="tab-summaries"
          aria-selected={activeTab === 'summaries'}
          className={`tab-btn ${activeTab === 'summaries' ? 'tab-btn--active' : ''}`}
          onClick={() => handleTabChange('summaries')}
        >
          ملخصات الوحدات ({filteredUnits.length})
        </button>
        <button
          type="button"
          role="tab"
          id="tab-formulas"
          aria-selected={activeTab === 'formulas'}
          className={`tab-btn ${activeTab === 'formulas' ? 'tab-btn--active' : ''}`}
          onClick={() => handleTabChange('formulas')}
        >
          أهم القوانين والمعادلات ({filteredFormulas.length})
        </button>
        <button
          type="button"
          role="tab"
          id="tab-flashcards"
          aria-selected={activeTab === 'flashcards'}
          className={`tab-btn ${activeTab === 'flashcards' ? 'tab-btn--active' : ''}`}
          onClick={() => handleTabChange('flashcards')}
        >
          بطاقات المراجعة القصيرة ({filteredCards.length})
        </button>
      </div>

      {/* TAB 1: Unit Quick Summaries */}
      {activeTab === 'summaries' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {filteredUnits.length === 0 ? (
            <p style={{ color: 'var(--ink-secondary)' }}>لا توجد وحدات تطابق عبارة البحث الحالية.</p>
          ) : (
            filteredUnits.map((unit) => {
              const unitLessons = getLessonsByUnit(unit.id);
              return (
                <article
                  key={unit.id}
                  style={{
                    background: 'var(--bg-surface)',
                    border: '1px solid var(--border-subtle)',
                    borderRadius: 'var(--radius-md)',
                    padding: '1.35rem 1.5rem',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem', marginBlockEnd: '0.6rem' }}>
                    <div>
                      <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-primary)' }}>
                        {unit.codeLabel} · الأقسام المقررة: <bdi dir="ltr">{unit.textbookSections}</bdi>
                      </span>
                      <h2 style={{ fontSize: '1.25rem', margin: '0.15rem 0 0' }}>{unit.title}</h2>
                    </div>
                    <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                      <Link to={`/lesson/${unitLessons[0]?.id}`} className="btn btn--secondary btn--sm">
                        <span>فتح الدروس</span>
                      </Link>
                      <Link to={`/practice?mode=unit&unitId=${unit.id}`} className="btn btn--secondary btn--sm">
                        <span>اختبار الوحدة</span>
                      </Link>
                    </div>
                  </div>

                  <p style={{ color: 'var(--ink-secondary)', marginBlock: '0 0.9rem' }}>
                    <RichText text={unit.summary} />
                  </p>

                  <div
                    style={{
                      background: 'var(--bg-canvas)',
                      borderRadius: 'var(--radius-sm)',
                      padding: '0.95rem 1.15rem',
                      border: '1px solid var(--border-subtle)',
                    }}
                  >
                    <strong style={{ display: 'block', fontSize: '0.9rem', color: 'var(--color-primary)', marginBlockEnd: '0.45rem' }}>
                      زبدة المراجعة السريعة قبل الاختبار:
                    </strong>
                    <ul style={{ margin: 0, paddingInlineStart: '1.2rem' }}>
                      {unit.quickReviewPoints.map((pt, idx) => (
                        <li key={idx} style={{ marginBlockEnd: '0.4rem', fontSize: '0.95rem' }}>
                          <RichText text={pt} />
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div style={{ marginBlockStart: '0.85rem', display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
                    {unitLessons.map((l) => (
                      <Link
                        key={l.id}
                        to={`/lesson/${l.id}`}
                        style={{
                          fontSize: '0.84rem',
                          padding: '0.28rem 0.65rem',
                          borderRadius: '999px',
                          background: 'var(--bg-tint-primary)',
                          fontWeight: 600,
                        }}
                      >
                        <bdi dir="ltr">{l.sectionCode}</bdi>: {l.title}
                      </Link>
                    ))}
                    <a
                      href={unit.slidesUrl}
                      target="_blank"
                      rel="noreferrer"
                      style={{
                        marginInlineStart: 'auto',
                        fontSize: '0.82rem',
                        color: 'var(--ink-muted)',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.25rem',
                      }}
                    >
                      <span>{unit.slidesName}</span>
                      <ExternalLink size={12} />
                    </a>
                  </div>
                </article>
              );
            })
          )}
        </div>
      )}

      {/* TAB 2: Searchable Formula Sheet */}
      {activeTab === 'formulas' && (
        <div>
          <div style={{ marginBlockEnd: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
            <span style={{ fontSize: '0.9rem', color: 'var(--ink-secondary)' }}>
              جميع المعادلات معزولة الاتجاه وقابلة للتمرير الأفقي على شاشات الجوال الضيقة.
            </span>
            <button
              type="button"
              id="filter-bookmarked-formulas-btn"
              className={`btn btn--sm ${onlyBookmarked ? 'btn--primary' : 'btn--secondary'}`}
              onClick={() => setOnlyBookmarked((b) => !b)}
            >
              <Bookmark size={15} />
              <span>القوانين المحفوظة فقط ({state.bookmarkedFormulas.length})</span>
            </button>
          </div>

          <div className="formula-list">
            {filteredFormulas.length === 0 ? (
              <p style={{ color: 'var(--ink-secondary)' }}>لا توجد قوانين مطابقة للتصفية الحالية.</p>
            ) : (
              filteredFormulas.map((f) => {
                const unit = getUnitById(f.unitId);
                const isSaved = state.bookmarkedFormulas.includes(f.id);
                return (
                  <article key={f.id} className="formula-row">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.75rem', flexWrap: 'wrap' }}>
                      <div>
                        <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--color-primary)' }}>
                          {unit?.codeLabel} — {unit?.title}
                        </span>
                        <h3 style={{ margin: '0.1rem 0 0.35rem', fontSize: '1.1rem' }}>{f.title}</h3>
                      </div>

                      <div style={{ display: 'flex', gap: '0.45rem' }}>
                        <button
                          type="button"
                          className="icon-btn"
                          onClick={() => toggleFormulaBookmark(f.id)}
                          aria-label={isSaved ? 'إزالة القانون من المحفوظات' : 'حفظ القانون للمراجعة'}
                          style={{ color: isSaved ? 'var(--color-force)' : undefined }}
                        >
                          <Bookmark size={15} fill={isSaved ? 'currentColor' : 'none'} />
                          <span>{isSaved ? 'محفوظ' : 'حفظ'}</span>
                        </button>
                        <Link to={`/lesson/${f.lessonId}`} className="btn btn--secondary btn--sm">
                          <span>شرح القانون</span>
                        </Link>
                      </div>
                    </div>

                    <MathTex tex={f.latex} display />

                    <p style={{ margin: '0.5rem 0', fontSize: '0.93rem', color: 'var(--ink-primary)' }}>
                      <strong>متى نستخدمه؟</strong> <RichText text={f.whenToUse} />
                    </p>

                    <div className="formula-vars">
                      {f.variables.map((v, idx) => (
                        <span
                          key={idx}
                          style={{
                            background: 'var(--bg-canvas)',
                            padding: '0.2rem 0.6rem',
                            borderRadius: '4px',
                            border: '1px solid var(--border-subtle)',
                          }}
                        >
                          <MathTex tex={v.symbol} />: {v.meaning} (<bdi dir="ltr">{v.unit}</bdi>)
                        </span>
                      ))}
                    </div>
                  </article>
                );
              })
            )}
          </div>
        </div>
      )}

      {/* TAB 3: Short Review Flashcards */}
      {activeTab === 'flashcards' && (
        <div className="flashcard-stage">
          {!currentCard ? (
            <p style={{ color: 'var(--ink-secondary)', textAlign: 'center' }}>
              لا توجد بطاقات مراجعة تطابق البحث الحالي.
            </p>
          ) : (
            <>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBlockEnd: '0.75rem', fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>
                <span>
                  البطاقة <strong>{safeCardIndex + 1}</strong> من <strong>{filteredCards.length}</strong>
                </span>
                <span>
                  أنهيت مراجعة <strong>{state.reviewedFlashcards.length}</strong> من <strong>{FLASHCARDS.length}</strong> بطاقة
                </span>
              </div>

              <div
                id="flashcard-interactive-box"
                className="flashcard-box"
                role="button"
                tabIndex={0}
                aria-label="بطاقة مراجعة — اضغط لإظهار الإجابة أو السؤال"
                onClick={() => setFlipped((fl) => !fl)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setFlipped((fl) => !fl);
                  }
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                  <span
                    style={{
                      fontSize: '0.78rem',
                      fontWeight: 700,
                      padding: '0.2rem 0.6rem',
                      borderRadius: '999px',
                      background: flipped ? 'var(--color-success-bg)' : 'var(--bg-tint-primary)',
                      color: flipped ? 'var(--color-success)' : 'var(--color-primary)',
                    }}
                  >
                    {flipped ? 'الإجابة والتفسير' : `${currentCard.category} · ${getUnitById(currentCard.unitId)?.codeLabel}`}
                  </span>
                  <span style={{ fontSize: '0.8rem', color: 'var(--ink-muted)', display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                    <RotateCw size={13} />
                    <span>اضغط لقلب البطاقة</span>
                  </span>
                </div>

                <div style={{ fontSize: '1.12rem', fontWeight: flipped ? 500 : 600, marginBlock: '1.35rem', lineHeight: 1.85 }}>
                  <RichText text={flipped ? currentCard.back : currentCard.front} />
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.84rem', color: 'var(--ink-muted)' }}>
                  <Link
                    to={`/lesson/${currentCard.lessonId}`}
                    onClick={(e) => e.stopPropagation()}
                    style={{ fontWeight: 600 }}
                  >
                    الدرس المرتبط
                  </Link>
                  {state.reviewedFlashcards.includes(currentCard.id) && (
                    <span style={{ color: 'var(--color-success)', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                      <CheckCircle2 size={15} />
                      <span>تمت مراجعتها</span>
                    </span>
                  )}
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.65rem', marginBlockStart: '1rem', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className="btn btn--secondary"
                  disabled={safeCardIndex === 0}
                  onClick={() => {
                    setCardIndex((i) => Math.max(0, i - 1));
                    setFlipped(false);
                  }}
                >
                  <ArrowRight size={17} />
                  <span>السابقة</span>
                </button>

                <button
                  type="button"
                  id="mark-flashcard-reviewed-btn"
                  className={`btn ${state.reviewedFlashcards.includes(currentCard.id) ? 'btn--secondary' : 'btn--primary'}`}
                  onClick={() => toggleFlashcardReviewed(currentCard.id)}
                >
                  <CheckCircle2 size={17} />
                  <span>
                    {state.reviewedFlashcards.includes(currentCard.id) ? 'إلغاء علامة الإتقان' : 'أتقنت هذه البطاقة'}
                  </span>
                </button>

                <button
                  type="button"
                  className="btn btn--secondary"
                  disabled={safeCardIndex >= filteredCards.length - 1}
                  onClick={() => {
                    setCardIndex((i) => Math.min(filteredCards.length - 1, i + 1));
                    setFlipped(false);
                  }}
                >
                  <span>التالية</span>
                  <ArrowLeft size={17} />
                </button>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
};
