import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { COURSE_CONFIG } from '../config/courseConfig';
import type { StudentProgressState } from '../types/course';

const DEFAULT_STATE: StudentProgressState = {
  completedLessons: [],
  lastLessonId: COURSE_CONFIG.defaultFirstLessonId,
  reviewedFlashcards: [],
  bookmarkedFormulas: [],
  questionAttempts: {},
  wrongQuestionIds: [],
  theme: 'light',
  fontScale: 'normal',
};

function loadInitialState(): StudentProgressState {
  try {
    const raw = window.localStorage.getItem(COURSE_CONFIG.storageKey);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<StudentProgressState>;
    return {
      completedLessons: Array.isArray(parsed.completedLessons) ? parsed.completedLessons : [],
      lastLessonId:
        typeof parsed.lastLessonId === 'string' && parsed.lastLessonId
          ? parsed.lastLessonId
          : COURSE_CONFIG.defaultFirstLessonId,
      reviewedFlashcards: Array.isArray(parsed.reviewedFlashcards) ? parsed.reviewedFlashcards : [],
      bookmarkedFormulas: Array.isArray(parsed.bookmarkedFormulas) ? parsed.bookmarkedFormulas : [],
      questionAttempts:
        parsed.questionAttempts && typeof parsed.questionAttempts === 'object' ? parsed.questionAttempts : {},
      wrongQuestionIds: Array.isArray(parsed.wrongQuestionIds) ? parsed.wrongQuestionIds : [],
      theme: parsed.theme === 'dark' ? 'dark' : 'light',
      fontScale:
        parsed.fontScale === 'large' || parsed.fontScale === 'xlarge' ? parsed.fontScale : 'normal',
    };
  } catch {
    return DEFAULT_STATE;
  }
}

interface ProgressContextValue {
  state: StudentProgressState;
  setLastLesson: (lessonId: string) => void;
  toggleLessonCompleted: (lessonId: string) => void;
  markLessonCompleted: (lessonId: string) => void;
  recordQuestionAttempt: (questionId: string, selectedIndex: number, isCorrect: boolean) => void;
  toggleFlashcardReviewed: (cardId: string) => void;
  toggleFormulaBookmark: (formulaId: string) => void;
  toggleTheme: () => void;
  cycleFontScale: () => void;
  setFontScale: (scale: 'normal' | 'large' | 'xlarge') => void;
  resetProgress: () => void;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

export const ProgressProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<StudentProgressState>(() => loadInitialState());

  useEffect(() => {
    try {
      window.localStorage.setItem(COURSE_CONFIG.storageKey, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors in restricted browsing modes
    }
  }, [state]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', state.theme);
    document.documentElement.setAttribute('data-font-scale', state.fontScale);
  }, [state.theme, state.fontScale]);

  const setLastLesson = useCallback((lessonId: string) => {
    setState((prev) => (prev.lastLessonId === lessonId ? prev : { ...prev, lastLessonId: lessonId }));
  }, []);

  const toggleLessonCompleted = useCallback((lessonId: string) => {
    setState((prev) => {
      const exists = prev.completedLessons.includes(lessonId);
      const completedLessons = exists
        ? prev.completedLessons.filter((id) => id !== lessonId)
        : [...prev.completedLessons, lessonId];
      return { ...prev, completedLessons };
    });
  }, []);

  const markLessonCompleted = useCallback((lessonId: string) => {
    setState((prev) => {
      if (prev.completedLessons.includes(lessonId)) return prev;
      return { ...prev, completedLessons: [...prev.completedLessons, lessonId] };
    });
  }, []);

  const recordQuestionAttempt = useCallback(
    (questionId: string, selectedIndex: number, isCorrect: boolean) => {
      setState((prev) => {
        const existing = prev.questionAttempts[questionId];
        const nextAttempts = (existing?.attempts ?? 0) + 1;
        const questionAttempts = {
          ...prev.questionAttempts,
          [questionId]: {
            selectedIndex,
            correct: isCorrect,
            attempts: nextAttempts,
            updatedAt: Date.now(),
          },
        };

        let wrongQuestionIds = prev.wrongQuestionIds;
        if (!isCorrect && !wrongQuestionIds.includes(questionId)) {
          wrongQuestionIds = [...wrongQuestionIds, questionId];
        } else if (isCorrect && wrongQuestionIds.includes(questionId)) {
          wrongQuestionIds = wrongQuestionIds.filter((id) => id !== questionId);
        }

        return {
          ...prev,
          questionAttempts,
          wrongQuestionIds,
        };
      });
    },
    []
  );

  const toggleFlashcardReviewed = useCallback((cardId: string) => {
    setState((prev) => {
      const exists = prev.reviewedFlashcards.includes(cardId);
      return {
        ...prev,
        reviewedFlashcards: exists
          ? prev.reviewedFlashcards.filter((id) => id !== cardId)
          : [...prev.reviewedFlashcards, cardId],
      };
    });
  }, []);

  const toggleFormulaBookmark = useCallback((formulaId: string) => {
    setState((prev) => {
      const exists = prev.bookmarkedFormulas.includes(formulaId);
      return {
        ...prev,
        bookmarkedFormulas: exists
          ? prev.bookmarkedFormulas.filter((id) => id !== formulaId)
          : [...prev.bookmarkedFormulas, formulaId],
      };
    });
  }, []);

  const toggleTheme = useCallback(() => {
    setState((prev) => ({ ...prev, theme: prev.theme === 'light' ? 'dark' : 'light' }));
  }, []);

  const cycleFontScale = useCallback(() => {
    setState((prev) => {
      const order: ('normal' | 'large' | 'xlarge')[] = ['normal', 'large', 'xlarge'];
      const next = order[(order.indexOf(prev.fontScale) + 1) % order.length];
      return { ...prev, fontScale: next };
    });
  }, []);

  const setFontScale = useCallback((scale: 'normal' | 'large' | 'xlarge') => {
    setState((prev) => ({ ...prev, fontScale: scale }));
  }, []);

  const resetProgress = useCallback(() => {
    setState((prev) => ({
      ...DEFAULT_STATE,
      theme: prev.theme,
      fontScale: prev.fontScale,
    }));
  }, []);

  return (
    <ProgressContext.Provider
      value={{
        state,
        setLastLesson,
        toggleLessonCompleted,
        markLessonCompleted,
        recordQuestionAttempt,
        toggleFlashcardReviewed,
        toggleFormulaBookmark,
        toggleTheme,
        cycleFontScale,
        setFontScale,
        resetProgress,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
};

export function useProgress(): ProgressContextValue {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgress must be used within ProgressProvider');
  return ctx;
}
