'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from 'antd';
import Image from 'next/image';

import { usePlayers } from '@/context/players-context';
import { useGame } from '@/context/game-context';
import { games } from './games';
import PlayerCard from './elems/PlayerCard';
import AddPlayerCard from './elems/AddPlayerCard';
import GameCard from './elems/GameCard';
import styles from './StartPage.module.css';

import type { FC } from 'react';
import type { Game } from '@/types/Game';

const StartPage: FC = () => {
  const router = useRouter();
  const { players, addPlayer, removePlayer, resetPlayersScore } = usePlayers();
  const { selectGame } = useGame();
  const [currentGame, setCurrentGame] = useState<Game>(games[0]);

  const handleClickNext = () => {
    if (!currentGame) return;
    resetPlayersScore();
    router.push('/game');
  };

  useEffect(() => {
    if (currentGame) {
      selectGame(currentGame);
    }
  }, [currentGame, selectGame]);

  return (
    <div className={styles.page}>
      <Image className={styles.background} src="/background.jpg" width={1920} height={1080} alt="" />
      <div className={styles.container}>
        <h1 className={styles.title}>Игроки</h1>

        <div className={styles.players}>
          {players.map((player) => (
            <PlayerCard key={player.id} player={player} onRemovePlayer={removePlayer} />
          ))}
          <AddPlayerCard onAddPlayer={addPlayer} />
        </div>

        <div className={styles.games}>
          {games.map((game) => (
            <GameCard key={game.name} game={game} selected={game.name === currentGame?.name} onClick={setCurrentGame} />
          ))}
        </div>

        <Button
          className={styles.button}
          size="large"
          disabled={players.length < 1 || !currentGame}
          onClick={handleClickNext}
        >
          Начать
        </Button>
      </div>
    </div>
  );
};

export default StartPage;
