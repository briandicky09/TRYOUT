import { describe, expect, it } from 'vitest';
import { calculateScore, calculateTotalScores } from '../scoring';
import type { AnswerRecord, Question } from '../../types';

const makeQuestion = (overrides: Partial<Question> = {}): Question => ({
  id: 'q1',
  category: 'TWK',
  subcategory: 'Nasionalisme',
  questionType: 'multiple_choice',
  difficulty: 'medium',
  question: 'Sample question',
  options: [
    { id: 'A', text: 'Option A' },
    { id: 'B', text: 'Option B' },
    { id: 'C', text: 'Option C' },
    { id: 'D', text: 'Option D' },
    { id: 'E', text: 'Option E' },
  ],
  answer: 'B',
  scores: { A: 0, B: 5, C: 0, D: 0, E: 0 },
  explanation: 'Explanation',
  competency: 'Test',
  ...overrides,
});

describe('calculateScore', () => {
  it('returns 0 when no option is selected', () => {
    expect(calculateScore(makeQuestion(), null)).toBe(0);
    expect(calculateScore(makeQuestion(), '')).toBe(0);
  });

  it('scores TWK and TIU as 5 for correct answer and 0 otherwise', () => {
    const twk = makeQuestion({ category: 'TWK', answer: 'C' });
    const tiu = makeQuestion({ category: 'TIU', answer: 'E' });

    expect(calculateScore(twk, 'C')).toBe(5);
    expect(calculateScore(twk, 'A')).toBe(0);
    expect(calculateScore(tiu, 'E')).toBe(5);
    expect(calculateScore(tiu, 'B')).toBe(0);
  });

  it('looks up weighted score for TKP and defaults unknown options to 0', () => {
    const tkp = makeQuestion({
      category: 'TKP',
      answer: '',
      scores: { A: 1, B: 2, C: 3, D: 4, E: 5 },
    });

    expect(calculateScore(tkp, 'A')).toBe(1);
    expect(calculateScore(tkp, 'D')).toBe(4);
    expect(calculateScore(tkp, 'E')).toBe(5);
    expect(calculateScore(tkp, 'Z')).toBe(0);
  });
});

describe('calculateTotalScores', () => {
  it('aggregates scores per category and computes the overall total', () => {
    const questions: Question[] = [
      makeQuestion({ id: 'twk-1', category: 'TWK' }),
      makeQuestion({ id: 'twk-2', category: 'TWK' }),
      makeQuestion({ id: 'tiu-1', category: 'TIU' }),
      makeQuestion({ id: 'tkp-1', category: 'TKP' }),
      makeQuestion({ id: 'tkp-2', category: 'TKP' }),
    ];

    const answers: Record<string, AnswerRecord> = {
      'twk-1': { questionId: 'twk-1', selectedOptionId: 'B', isFlagged: false, score: 5 },
      'tiu-1': { questionId: 'tiu-1', selectedOptionId: 'B', isFlagged: false, score: 5 },
      'tkp-1': { questionId: 'tkp-1', selectedOptionId: 'E', isFlagged: true, score: 5 },
      'tkp-2': { questionId: 'tkp-2', selectedOptionId: 'C', isFlagged: false, score: 3 },
    };

    expect(calculateTotalScores(questions, answers)).toEqual({
      TWK: 5,
      TIU: 5,
      TKP: 8,
      total: 18,
    });
  });

  it('returns zeros when there are no questions or answers', () => {
    expect(calculateTotalScores([], {})).toEqual({
      TWK: 0,
      TIU: 0,
      TKP: 0,
      total: 0,
    });
  });
});
