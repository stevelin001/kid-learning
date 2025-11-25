export enum QuestionType {
  MULTIPLE_CHOICE = 'MULTIPLE_CHOICE',
  ORDERING = 'ORDERING',
  MATCHING = 'MATCHING',
  FILL_IN_BLANK = 'FILL_IN_BLANK'
}

export interface Question {
  id: string;
  type: QuestionType;
  prompt: string;
  subPrompt?: string; // e.g., "Select the correct pinyin"
  options: any[]; // Can be strings or objects depending on type
  correctAnswer: any; // String, array order, or pairs
  explanation?: string; // Hardcoded explanation
}

export interface Level {
  id: string;
  title: string;
  description: string;
  icon: string;
  questions: Question[];
  color: string;
}

export interface GameState {
  currentLevelId: string | null;
  currentQuestionIndex: number;
  hearts: number;
  xp: number;
  streak: number;
  completedLevels: string[];
  isSessionComplete: boolean;
}

export const MAX_HEARTS = 5;
