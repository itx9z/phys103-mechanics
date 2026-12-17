import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Compass, BookOpen, Layers, CheckSquare, Sun, Moon, Type } from 'lucide-react';
import { COURSE_CONFIG } from '../config/courseConfig';
import { useProgress } from '../hooks/useProgress';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const { state, toggleTheme, cycleFontScale } = useProgress();

  const isHome = location.pathname === '/';
  const isStudy = location.pathname.startsWith('/study');
  const isLesson = location.pathname.startsWith('/lesson');
  const isPractice = location.pathname.startsWith('/practice');

  const fontScaleLabel =
    state.fontScale === 'normal' ? 'أ' : state.fontScale === 'large' ? 'أ+' : 'أ++';

  return (
    <div className="app-shell">
      <a href="#main-content" className="skip-link">
        تخطَّ إلى المحتوى الرئيسي
      </a>

      <header className="site-header">
        <div className="site-header__inner">
          <Link to="/" className="brand-mark" id="nav-brand-link">
            <span className="brand-mark__emblem" aria-hidden="true">
              <Compass size={20} />
            </span>
            <span className="brand-mark__titles">
              <span className="brand-mark__name">
                {COURSE_CONFIG.platformName} · {COURSE_CONFIG.code}
              </span>
              <span className="brand-mark__course">{COURSE_CONFIG.shortName}</span>
            </span>
          </Link>

          <nav className="primary-nav" aria-label="التنقل الرئيسي">
            <Link
              to="/"
              id="nav-home-link"
              className={`nav-link ${isHome ? 'nav-link--active' : ''}`}
            >
              <span>الرئيسية</span>
            </Link>

            <Link
              to="/study"
              id="nav-study-link"
              className={`nav-link ${isStudy ? 'nav-link--active' : ''}`}
            >
              <Layers size={16} aria-hidden="true" />
              <span>المذاكرة</span>
            </Link>

            <Link
              to={`/lesson/${state.lastLessonId || COURSE_CONFIG.defaultFirstLessonId}`}
              id="nav-lessons-link"
              className={`nav-link ${isLesson ? 'nav-link--active' : ''}`}
            >
              <BookOpen size={16} aria-hidden="true" />
              <span>الدروس</span>
            </Link>

            <Link
              to="/practice"
              id="nav-practice-link"
              className={`nav-link ${isPractice ? 'nav-link--active' : ''}`}
            >
              <CheckSquare size={16} aria-hidden="true" />
              <span>التدريب</span>
              {state.wrongQuestionIds.length > 0 && (
                <span
                  className="nav-badge"
                  title={`لديك ${state.wrongQuestionIds.length} أسئلة للمراجعة`}
                >
                  {state.wrongQuestionIds.length}
                </span>
              )}
            </Link>
          </nav>

          <div className="utility-controls">
            <button
              type="button"
              id="font-scale-btn"
              className="icon-btn"
              onClick={cycleFontScale}
              aria-label={`حجم النص الحالي: ${fontScaleLabel} — اضغط لتكبير أو استعادة حجم الخط`}
              title="تغيير حجم خط القراءة"
            >
              <Type size={15} aria-hidden="true" />
              <span>{fontScaleLabel}</span>
            </button>

            <button
              type="button"
              id="theme-toggle-btn"
              className="icon-btn"
              onClick={toggleTheme}
              aria-label={state.theme === 'light' ? 'التبديل إلى الوضع الداكن' : 'التبديل إلى الوضع الفاتح'}
              title={state.theme === 'light' ? 'الوضع الداكن' : 'الوضع الفاتح'}
            >
              {state.theme === 'light' ? <Moon size={16} aria-hidden="true" /> : <Sun size={16} aria-hidden="true" />}
              <span>{state.theme === 'light' ? 'داكن' : 'فاتح'}</span>
            </button>
          </div>
        </div>
      </header>

      <main id="main-content" className="page-container">
        {children}
      </main>

      <footer className="site-footer">
        <div className="site-footer__inner">
          <div style={{ maxInlineSize: '60ch' }}>
            <strong style={{ color: 'var(--ink-primary)', display: 'block', marginBlockEnd: '0.35rem' }}>
              {COURSE_CONFIG.platformName} — {COURSE_CONFIG.code} ({COURSE_CONFIG.name})
            </strong>
            <p style={{ margin: '0 0 0.45rem' }}>
              بُني المحتوى وفق{' '}
              <a href={COURSE_CONFIG.sources.syllabusUrl} target="_blank" rel="noreferrer">
                {COURSE_CONFIG.sources.syllabusTitle}
              </a>{' '}
              وعروض {COURSE_CONFIG.sources.slidesAuthorNote}، وبنك تدريبات{' '}
              <a href={COURSE_CONFIG.sources.trainingFolderUrl} target="_blank" rel="noreferrer">
                {COURSE_CONFIG.sources.trainingFolderTitle}
              </a>
              .
            </p>
            <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--ink-muted)' }}>
              يُحفظ تقدّمك ومحاولاتك محليًا على متصفح جهازك دون الحاجة إلى إنشاء حساب أو إرسال أي بيانات شخصية.
            </p>
          </div>

          <div>
            <div style={{ fontWeight: 600, color: 'var(--ink-primary)', marginBlockEnd: '0.35rem' }}>
              المرجع المعتمد للمقرر
            </div>
            <div dir="ltr" style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
              {COURSE_CONFIG.textbook}
            </div>
            <div style={{ fontSize: '0.82rem', color: 'var(--ink-muted)', marginBlockStart: '0.35rem' }}>
              10 وحدات · 24 درسًا متكاملًا · 41 ساعة معتمدة
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
