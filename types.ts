export interface Option {
  id: string;
  text: string;
  score?: number;
}

export interface Question {
  id: number;
  question: string;
  options: Option[];
}

export enum AppState {
  WELCOME = 'WELCOME',
  QUIZ = 'QUIZ',
  ANALYZING = 'ANALYZING',
  SALES = 'SALES'
}