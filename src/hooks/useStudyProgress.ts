import { useCallback, useEffect, useState } from 'react';
import { ExamAttempt, StudyProgress } from '../types/study';

const STORAGE_KEY = 'gallocloud_gcp_progress_v2';

const DEFAULT_PROGRESS: StudyProgress = {
  answeredHistory: {},
  calculationHistory: {},
  bookmarkedIds: [],
  knownFlashcards: [],
  currentStreak: 0,
  bestStreak: 0,
  examHistory: [],
};

function loadInitialProgress(): StudyProgress {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY) ?? window.localStorage.getItem('gallocloud_gcp_progress_v1');
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<StudyProgress>;
    return {
      answeredHistory: parsed.answeredHistory ?? {},
      calculationHistory: parsed.calculationHistory ?? {},
      bookmarkedIds: Array.isArray(parsed.bookmarkedIds) ? parsed.bookmarkedIds : [],
      knownFlashcards: Array.isArray(parsed.knownFlashcards) ? parsed.knownFlashcards : [],
      currentStreak: typeof parsed.currentStreak === 'number' ? parsed.currentStreak : 0,
      bestStreak: typeof parsed.bestStreak === 'number' ? parsed.bestStreak : 0,
      examHistory: Array.isArray(parsed.examHistory) ? parsed.examHistory : [],
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function useStudyProgress() {
  const [progress, setProgress] = useState<StudyProgress>(loadInitialProgress);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [progress]);

  const recordAnswer = useCallback((questionId: string, isCorrect: boolean) => {
    setProgress((prev) => {
      const existing = prev.answeredHistory[questionId] ?? {
        attempts: 0,
        correct: 0,
        lastCorrect: false,
        lastSeenIso: new Date().toISOString(),
      };
      const nextStreak = isCorrect ? prev.currentStreak + 1 : 0;
      return {
        ...prev,
        currentStreak: nextStreak,
        bestStreak: Math.max(prev.bestStreak, nextStreak),
        answeredHistory: {
          ...prev.answeredHistory,
          [questionId]: {
            attempts: existing.attempts + 1,
            correct: existing.correct + (isCorrect ? 1 : 0),
            lastCorrect: isCorrect,
            lastSeenIso: new Date().toISOString(),
          },
        },
      };
    });
  }, []);

  const recordCalculation = useCallback((exerciseId: string, isCorrect: boolean) => {
    setProgress((prev) => {
      const existing = prev.calculationHistory[exerciseId] ?? {
        attempts: 0,
        solved: false,
        lastSeenIso: new Date().toISOString(),
      };
      const nextStreak = isCorrect ? prev.currentStreak + 1 : 0;
      return {
        ...prev,
        currentStreak: nextStreak,
        bestStreak: Math.max(prev.bestStreak, nextStreak),
        calculationHistory: {
          ...prev.calculationHistory,
          [exerciseId]: {
            attempts: existing.attempts + 1,
            solved: existing.solved || isCorrect,
            lastSeenIso: new Date().toISOString(),
          },
        },
      };
    });
  }, []);

  const toggleBookmark = useCallback((questionId: string) => {
    setProgress((prev) => {
      const exists = prev.bookmarkedIds.includes(questionId);
      return {
        ...prev,
        bookmarkedIds: exists
          ? prev.bookmarkedIds.filter((id) => id !== questionId)
          : [...prev.bookmarkedIds, questionId],
      };
    });
  }, []);

  const toggleKnownFlashcard = useCallback((cardId: string, known: boolean) => {
    setProgress((prev) => {
      const exists = prev.knownFlashcards.includes(cardId);
      if (known && !exists) {
        return { ...prev, knownFlashcards: [...prev.knownFlashcards, cardId] };
      }
      if (!known && exists) {
        return {
          ...prev,
          knownFlashcards: prev.knownFlashcards.filter((id) => id !== cardId),
        };
      }
      return prev;
    });
  }, []);

  const recordExamAttempt = useCallback((attempt: ExamAttempt) => {
    setProgress((prev) => ({
      ...prev,
      examHistory: [attempt, ...prev.examHistory].slice(0, 15),
    }));
  }, []);

  const resetProgress = useCallback(() => {
    setProgress(DEFAULT_PROGRESS);
  }, []);

  return {
    progress,
    recordAnswer,
    recordCalculation,
    toggleBookmark,
    toggleKnownFlashcard,
    recordExamAttempt,
    resetProgress,
  };
}
