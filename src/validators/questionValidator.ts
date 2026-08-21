import type { Question } from '../types';

export function validateQuestion(q: any): q is Question {
  if (!q.id || !q.category || !q.subcategory || !q.question || !q.options || !q.scores || !q.explanation) {
    console.error('Validation failed: Missing required fields', q);
    return false;
  }

  if (!Array.isArray(q.options) || q.options.length !== 5) {
    console.error('Validation failed: Options must be an array of 5', q.options);
    return false;
  }

  const optionIds = q.options.map((o: any) => o.id);
  const expectedIds = ['A', 'B', 'C', 'D', 'E'];
  if (!expectedIds.every(id => optionIds.includes(id))) {
    console.error('Validation failed: Options must have IDs A, B, C, D, E', optionIds);
    return false;
  }

  // Validate Scores
  if (q.category === 'TKP') {
    const scores = Object.values(q.scores) as number[];
    const expectedScores = [1, 2, 3, 4, 5];
    const hasAllScores = expectedScores.every(s => scores.includes(s));
    if (!hasAllScores) {
      console.error('Validation failed: TKP must have unique scores 1-5', scores);
      return false;
    }
  } else {
    // TWK & TIU
    if (!q.answer) {
      console.error('Validation failed: TWK/TIU must have an answer');
      return false;
    }
    const scoreVal = q.scores[q.answer];
    if (scoreVal !== 5) {
      console.error('Validation failed: Correct answer must have score 5', q.scores);
      return false;
    }
  }

  return true;
}
