export enum ViewState {
  HOME = 'HOME'
}

export interface RamadanAdvice {
  text: string;
  category: string;
  arabicTranslation?: string;
}

export interface Recipe {
  name: string;
  description: string;
  prepTime: string;
  calories: number;
  difficulty: string;
  ingredients: string[];
  instructions: string[];
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}