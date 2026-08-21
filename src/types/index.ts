export type Category = 'TWK' | 'TIU' | 'TKP';
export type Difficulty = 'easy' | 'medium' | 'hard';

export interface Option {
  id: string; // A, B, C, D, E
  text: string;
}

export interface VisualData {
  type: 'svg';
  content: string; // The raw SVG string
}

export interface Question {
  id: string;
  category: Category;
  subcategory: string;
  questionType: string;
  difficulty: Difficulty;
  question: string;
  options: Option[];
  answer: string; // ID of the correct option (A-E). For TKP, this can be empty or the best option.
  scores: Record<string, number>; // e.g., { A: 1, B: 2, C: 3, D: 4, E: 5 }
  explanation: string;
  competency: string;
  sourceReference?: string;
  visualData?: VisualData | null;
}

export interface AnswerRecord {
  questionId: string;
  selectedOptionId: string | null;
  isFlagged: boolean;
  score: number;
}

export interface TryoutAttempt {
  id: string;
  date: string;
  questions: Question[];
  answers: Record<string, AnswerRecord>;
  status: 'in_progress' | 'completed';
  totalScore: number;
  scores: {
    TWK: number;
    TIU: number;
    TKP: number;
  };
}
