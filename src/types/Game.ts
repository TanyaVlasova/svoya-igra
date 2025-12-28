export type BaseQuestion = {
  id: number;
  question: string;
  value: number;
  answer: string;
  completed?: boolean;
};

export type TextQuestion = BaseQuestion & {
  type: 'text';
};

export type ImageQuestion = BaseQuestion & {
  type: 'image';
  questionImage: string;
  answerImage: string;
};

export type GameQuestion = TextQuestion | ImageQuestion;

export type GameCategory = {
  id: number;
  title: string;
  questions: GameQuestion[];
};

export type Game = {
  name: string;
  categories: GameCategory[];
};
