import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Question, TryoutAttempt } from '../types';
import { calculateScore, calculateTotalScores } from '../utils/scoring';

interface TryoutState {
  history: TryoutAttempt[];
  currentAttempt: TryoutAttempt | null;
  
  // Actions
  startNewTryout: (questions: Question[]) => void;
  answerQuestion: (questionId: string, optionId: string | null) => void;
  toggleFlagQuestion: (questionId: string) => void;
  finishTryout: () => void;
  clearHistory: () => void;
}

export const useTryoutStore = create<TryoutState>()(
  persist(
    (set) => ({
      history: [],
      currentAttempt: null,

      startNewTryout: (questions) => {
        const newAttempt: TryoutAttempt = {
          id: Date.now().toString(),
          date: new Date().toISOString(),
          questions,
          answers: {},
          status: 'in_progress',
          totalScore: 0,
          scores: { TWK: 0, TIU: 0, TKP: 0 },
        };
        set({ currentAttempt: newAttempt });
      },

      answerQuestion: (questionId, optionId) => {
        set((state) => {
          if (!state.currentAttempt) return state;

          const attempt = { ...state.currentAttempt };
          const question = attempt.questions.find(q => q.id === questionId);
          if (!question) return state;

          const currentAnswer = attempt.answers[questionId];
          const isFlagged = currentAnswer ? currentAnswer.isFlagged : false;
          
          attempt.answers = {
            ...attempt.answers,
            [questionId]: {
              questionId,
              selectedOptionId: optionId,
              isFlagged,
              score: calculateScore(question, optionId)
            }
          };

          return { currentAttempt: attempt };
        });
      },

      toggleFlagQuestion: (questionId) => {
        set((state) => {
          if (!state.currentAttempt) return state;

          const attempt = { ...state.currentAttempt };
          const currentAnswer = attempt.answers[questionId];
          
          attempt.answers = {
            ...attempt.answers,
            [questionId]: {
              questionId,
              selectedOptionId: currentAnswer?.selectedOptionId || null,
              isFlagged: currentAnswer ? !currentAnswer.isFlagged : true,
              score: currentAnswer?.score || 0
            }
          };

          return { currentAttempt: attempt };
        });
      },

      finishTryout: () => {
        set((state) => {
          if (!state.currentAttempt) return state;

          const attempt = { ...state.currentAttempt };
          attempt.status = 'completed';
          
          const { TWK, TIU, TKP, total } = calculateTotalScores(attempt.questions, attempt.answers);
          attempt.scores = { TWK, TIU, TKP };
          attempt.totalScore = total;

          // Keep only last 20 history
          const newHistory = [attempt, ...state.history].slice(0, 20);

          return {
            currentAttempt: attempt,
            history: newHistory,
          };
        });
      },

      clearHistory: () => {
        set({ history: [] });
      }
    }),
    {
      name: 'tryout-kedinasan-storage',
    }
  )
);
