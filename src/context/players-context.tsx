"use client";

import { createContext, useContext, useState, ReactNode } from "react";

import type { Player } from "@/types/Player";

type PlayersContextValue = {
  players: Player[];
  addPlayer: (name: string) => void;
  removePlayer: (id: number) => void;
  updateScore: (id: number, score: number) => void;
  clearPlayers: () => void;
};

export const PlayersContext = createContext<PlayersContextValue | null>(null);

export function PlayersProvider({ children }: { children: ReactNode }) {
  const [players, setPlayers] = useState<Player[]>([]);

  const addPlayer = (name: string) => {
    const newPlayer: Player = {
      id: Date.now(), // простой ID, в продакшене используй uuid
      name,
      score: 0,
    };
    setPlayers((prev) => [...prev, newPlayer]); // иммутабельное добавление
  };

  const removePlayer = (id: number) => {
    setPlayers((prev) => prev.filter((player) => player.id !== id));
  };

  const updateScore = (id: number, score: number) => {
    setPlayers((prev) =>
      prev.map((player) => (player.id === id ? { ...player, score } : player))
    );
  };

  const clearPlayers = () => setPlayers([]);

  return (
    <PlayersContext.Provider
      value={{ players, addPlayer, removePlayer, updateScore, clearPlayers }}
    >
      {children}
    </PlayersContext.Provider>
  );
}

export function usePlayers() {
  const ctx = useContext(PlayersContext);
  if (!ctx) throw new Error("usePlayers must be used within PlayersProvider");
  return ctx;
}
