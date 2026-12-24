export type GameState =
  | "home"
  | "levelSelect"
  | "btsQuiz"
  | "movieQuiz"
  | "englishQuiz"
  | "";

export type Level = {
  id: number;
  category: string;
  gameState: GameState;
  questions: Question[];
};

export type Question = {
  id: number;
  question: string;
  options: string[];
  proof?: string[] | null;
  answer: number;
};
