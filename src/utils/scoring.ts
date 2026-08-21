import type { AnswerRecord, Question } from '../types';

export function calculateScore(question: Question, selectedOptionId: string | null): number {
  if (!selectedOptionId) return 0;

  if (question.category === 'TKP') {
    return question.scores[selectedOptionId] || 0;
  }

  // TWK and TIU
  return question.answer === selectedOptionId ? 5 : 0;
}

export function calculateTotalScores(questions: Question[], answers: Record<string, AnswerRecord>) {
  let TWK = 0;
  let TIU = 0;
  let TKP = 0;

  questions.forEach((q) => {
    const record = answers[q.id];
    const score = record ? record.score : 0;
    
    if (q.category === 'TWK') TWK += score;
    else if (q.category === 'TIU') TIU += score;
    else if (q.category === 'TKP') TKP += score;
  });

  return { TWK, TIU, TKP, total: TWK + TIU + TKP };
}
