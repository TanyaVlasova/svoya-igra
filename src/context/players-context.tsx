'use client';

import { createContext, useContext, useState, PropsWithChildren } from 'react';
import { v4 as uuidv4 } from 'uuid';

import type { Player } from '@/types/Player';
import type { Game } from '@/types/Game';

type PlayersContextValue = {
  game: Game | undefined;
  players: Player[];
  selectGame: (game: Game) => void;
  addPlayer: (name: string) => void;
  removePlayer: (id: string) => void;
  updateScore: (id: string, score: number) => void;
  disablePlayerAnswer: (id: string) => void;
  resetPlayersAnswers: () => void;
  resetPlayersScore: () => void;
};

export const PlayersContext = createContext<PlayersContextValue | null>(null);

export function PlayersProvider({ children }: PropsWithChildren) {
  const [players, setPlayers] = useState<Player[]>([]);
  const [game, setGame] = useState<Game | undefined>();

  const selectGame = (game: Game) => {
    setGame(game);
  };

  const addPlayer = (name: string) => {
    const newPlayer: Player = {
      id: uuidv4(),
      name,
      score: 0,
      canAnswerCurrentQuestion: true,
    };
    setPlayers((prev) => [...prev, newPlayer]);
  };

  const removePlayer = (id: string) => {
    setPlayers((prev) => prev.filter((player) => player.id !== id));
  };

  const updateScore = (id: string, score: number) => {
    setPlayers((prev) => prev.map((player) => (player.id === id ? { ...player, score } : player)));
  };

  const disablePlayerAnswer = (id: string) => {
    setPlayers((prev) =>
      prev.map((player) => (player.id === id ? { ...player, canAnswerCurrentQuestion: false } : player))
    );
  };

  const resetPlayersAnswers = () => {
    setPlayers((prev) =>
      prev.map((player) => ({
        ...player,
        canAnswerCurrentQuestion: true,
      }))
    );
  };

  const resetPlayersScore = () => {
    setPlayers((prev) => {
      return prev.map((player) => {
        return {
          ...player,
          score: 0,
          canAnswerCurrentQuestion: true,
        };
      });
    });
  };

  return (
    <PlayersContext.Provider
      value={{
        game,
        players,
        selectGame,
        addPlayer,
        removePlayer,
        updateScore,
        disablePlayerAnswer,
        resetPlayersAnswers,
        resetPlayersScore,
      }}
    >
      {children}
    </PlayersContext.Provider>
  );
}

export function usePlayers() {
  const ctx = useContext(PlayersContext);
  if (!ctx) throw new Error('usePlayers must be used within PlayersProvider');
  return ctx;
}
