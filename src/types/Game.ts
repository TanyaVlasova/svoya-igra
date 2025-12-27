export type GameQuestion = {
  id: number;
  question: string;
  value: number;
  answer: string;
  completed?: boolean;
};

export type GameCategory = {
  id: number;
  title: string;
  questions: GameQuestion[];
};

export type Game = {
  name: string;
  categories: GameCategory[];
};
