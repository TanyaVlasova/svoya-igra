"use client";

import { useRouter } from "next/navigation";
import Image from "next/image";

import { usePlayers } from "@/context/players-context";
import PlayerCard from "@/components/PlayerCard";
import AddPlayerCard from "@/components/AddPlayerCard";
import styles from "./StartPage.module.css";

import type { FC } from "react";
import { Button } from "antd";

const StartPage: FC = () => {
  const router = useRouter();
  const { players, addPlayer, removePlayer } = usePlayers();

  const handleClickNext = () => {
    router.push("/game");
  };

  const handleAddPlayer = (name: string) => {
    addPlayer(name);
  };

  const handleRemovePlayer = (id: number) => {
    removePlayer(id);
  };

  return (
    <div className={styles.page}>
      <Image
        className={styles.background}
        src="/background.jpg"
        width={1920}
        height={1080}
        alt=""
      />
      <div className={styles.container}>
        <h1 className={styles.title}>Игроки</h1>
        <div className={styles.players}>
          {players.map((player) => (
            <PlayerCard
              key={player.id}
              player={player}
              onRemovePlayer={handleRemovePlayer}
            />
          ))}
          <AddPlayerCard onAddPlayer={handleAddPlayer} />
        </div>
        <Button
          className={styles.button}
          size="large"
          disabled={players.length < 1}
          onClick={handleClickNext}
        >
          Продолжить
        </Button>
      </div>
    </div>
  );
};

export default StartPage;
