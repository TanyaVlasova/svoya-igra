export type BaseQuestion = {
  id: number;
  value: number;
  completed?: boolean;
};

export type TextQuestionType = BaseQuestion & {
  type: 'text';
  question: string;
  answer: string;
};

export type ImageQuestionType = BaseQuestion & {
  type: 'image';
  question: string;
  answer: string;
  questionImage: string;
  answerImage?: string;
};

export type MusicQuestionType = BaseQuestion & {
  type: 'music';
  question: string;
  answer: string;
  music: string;
  image: string;
};

export type ModifierType = BaseQuestion & {
  type: 'modifier';
  text: string;
};

export type GameQuestion = TextQuestionType | ImageQuestionType | MusicQuestionType | ModifierType;

export type GameCategory = {
  id: number;
  title: string;
  questions: GameQuestion[];
};

export type Game = {
  name: string;
  categories: GameCategory[];
};
