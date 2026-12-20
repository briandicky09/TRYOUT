import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { validateQuestion } from '../questionValidator';
import type { Question } from '../../types';

const validOptions = [
  { id: 'A', text: 'A' },
  { id: 'B', text: 'B' },
  { id: 'C', text: 'C' },
  { id: 'D', text: 'D' },
  { id: 'E', text: 'E' },
];

const validTwk = (): Question => ({
  id: 'twk-1',
  category: 'TWK',
  subcategory: 'Integritas',
  questionType: 'multiple_choice',
  difficulty: 'medium',
  question: 'Pertanyaan contoh',
  options: validOptions,
  answer: 'A',
  scores: { A: 5, B: 0, C: 0, D: 0, E: 0 },
  explanation: 'Pembahasan contoh',
  competency: 'Integritas',
});

const validTkp = (): Question => ({
  id: 'tkp-1',
  category: 'TKP',
  subcategory: 'Pelayanan Publik',
  questionType: 'multiple_choice',
  difficulty: 'easy',
  question: 'Studi kasus pelayanan',
  options: validOptions,
  answer: 'E',
  scores: { A: 1, B: 2, C: 3, D: 4, E: 5 },
  explanation: 'Pembahasan TKP',
  competency: 'Pelayanan Publik',
});

describe('validateQuestion', () => {
  beforeEach(() => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('accepts valid TWK, TIU, and TKP questions', () => {
    expect(validateQuestion(validTwk())).toBe(true);
    expect(validateQuestion({ ...validTwk(), id: 'tiu-1', category: 'TIU' })).toBe(true);
    expect(validateQuestion(validTkp())).toBe(true);
  });

  it('rejects questions missing required fields', () => {
    const missingExplanation = { ...validTwk(), explanation: '' };
    const missingId = { ...validTwk(), id: '' };

    expect(validateQuestion(missingExplanation)).toBe(false);
    expect(validateQuestion(missingId)).toBe(false);
  });

  it('rejects questions without exactly 5 options labeled A through E', () => {
    const tooFew = { ...validTwk(), options: validOptions.slice(0, 4) };
    const wrongLabels = {
      ...validTwk(),
      options: [
        { id: 'A', text: 'A' },
        { id: 'B', text: 'B' },
        { id: 'C', text: 'C' },
        { id: 'D', text: 'D' },
        { id: 'F', text: 'F' },
      ],
    };

    expect(validateQuestion(tooFew)).toBe(false);
    expect(validateQuestion(wrongLabels)).toBe(false);
  });

  it('rejects TKP questions missing any score from 1 to 5', () => {
    const duplicateScores = {
      ...validTkp(),
      scores: { A: 1, B: 2, C: 3, D: 5, E: 5 },
    };

    expect(validateQuestion(duplicateScores)).toBe(false);
  });

  it('rejects TWK/TIU questions without an answer or with a non-5 answer score', () => {
    const noAnswer = { ...validTwk(), answer: '' };
    const wrongScore = {
      ...validTwk(),
      scores: { A: 4, B: 0, C: 0, D: 0, E: 0 },
    };

    expect(validateQuestion(noAnswer)).toBe(false);
    expect(validateQuestion(wrongScore)).toBe(false);
  });
});
