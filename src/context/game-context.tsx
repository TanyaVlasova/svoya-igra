'use client';

// prettier-ignore
import { createContext, FC, HTMLAttributes, PropsWithChildren, useCallback, useContext, useEffect, useMemo, useState } from 'react';

import { revealCorrectAnswer } from '@/queries/revealCorrectAnswer';
import { getRandomObject } from '@/utils/getRandomObject';

import type { Game, GameCategory, GameQuestion } from '@/types/Game';
import type { Player } from '@/types/Player';

interface GameContextValue {
  gameBoard: GameCategory[];
  currentPlayer: Player | undefined;
  buzzedPlayer: Player | undefined;
  selectedQuestion: GameQuestion | undefined;
  selectedCategory: GameCategory | undefined;
  isCorrectAnswerVisible: boolean;
  remainingQuestions: number;

  selectQuestion: (category: GameCategory, question: GameQuestion) => void;
  buzzIn: (player: Player) => void;
  scoreCorrect: () => void;
  scoreIncorrect: () => void;
  nextQuestion: () => void;
}

const GameContext = createContext<GameContextValue | null>(null);

interface GameProviderProps extends HTMLAttributes<HTMLDivElement>, PropsWithChildren {
  game: Game;
  players: Player[];
  updateScore: (id: string, score: number) => void;
  disablePlayerAnswer: (id: string) => void;
  resetPlayersAnswers: () => void;
}

export const GameProvider: FC<GameProviderProps> = (props) => {
  const { children, game, players, updateScore, disablePlayerAnswer, resetPlayersAnswers } = props;
  const [gameBoard, setGameBoard] = useState<GameCategory[]>(game.categories);
  const [currentPlayer, setCurrentPlayer] = useState<Player | undefined>(getRandomObject(players));
  const [buzzedPlayer, setBuzzedPlayer] = useState<Player | undefined>();
  const [selectedQuestion, setSelectedQuestion] = useState<GameQuestion | undefined>();
  const [selectedCategory, setSelectedCategory] = useState<GameCategory | undefined>();
  const [isCorrectAnswerVisible, setIsCorrectAnswerVisible] = useState(false);

  const remainingQuestions = useMemo(() => {
    return gameBoard.reduce((acc, cat) => acc + cat.questions.filter((q) => !q.completed).length, 0);
  }, [gameBoard]);

  const selectQuestion = useCallback((category: GameCategory, question: GameQuestion) => {
    setSelectedCategory(category);
    setSelectedQuestion(question);
    setCurrentPlayer(undefined);

    revealCorrectAnswer(category, question);
  }, []);

  const buzzIn = useCallback((player: Player) => {
    if (!player.canAnswerCurrentQuestion) return;
    setBuzzedPlayer(player);
  }, []);

  const scoreCorrect = useCallback(() => {
    if (!buzzedPlayer || !selectedQuestion) return;
    updateScore(buzzedPlayer.id, buzzedPlayer.score + selectedQuestion.value);
    setIsCorrectAnswerVisible(true);
  }, [buzzedPlayer, selectedQuestion, updateScore]);

  const scoreIncorrect = useCallback(() => {
    if (!buzzedPlayer || !selectedQuestion) return;
    updateScore(buzzedPlayer.id, buzzedPlayer.score - selectedQuestion.value);
    setBuzzedPlayer(undefined);
    disablePlayerAnswer(buzzedPlayer.id);
  }, [buzzedPlayer, disablePlayerAnswer, selectedQuestion, updateScore]);

  const nextQuestion = useCallback(() => {
    if (!selectedQuestion || !selectedCategory) return;

    setGameBoard((prev) =>
      prev.map((category) =>
        category.id === selectedCategory.id
          ? {
              ...category,
              questions: category.questions.map((question) =>
                question.id === selectedQuestion.id ? { ...question, completed: true } : question
              ),
            }
          : category
      )
    );

    const randomPlayer = getRandomObject(players); // Если все ответили неправильно
    setCurrentPlayer(buzzedPlayer || randomPlayer);
    setSelectedQuestion(undefined);
    setSelectedCategory(undefined);
    setBuzzedPlayer(undefined);
    setIsCorrectAnswerVisible(false);
    resetPlayersAnswers();
  }, [buzzedPlayer, players, resetPlayersAnswers, selectedCategory, selectedQuestion]);

  useEffect(() => {
    const fail = players.every((player) => !player.canAnswerCurrentQuestion);
    if (fail) {
      setIsCorrectAnswerVisible(true);
    }
  }, [players]);

  return (
    <GameContext.Provider
      value={{
        gameBoard,
        currentPlayer,
        buzzedPlayer,
        selectedQuestion,
        selectedCategory,
        isCorrectAnswerVisible,
        remainingQuestions,
        selectQuestion,
        buzzIn,
        scoreCorrect,
        scoreIncorrect,
        nextQuestion,
      }}
    >
      {children}
    </GameContext.Provider>
  );
};

export function useGame() {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error('useGame must be used within GameProvider');
  return ctx;
}
