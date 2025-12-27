'use client';

import { useRouter } from 'next/navigation';
import { Button } from 'antd';
import Image from 'next/image';

import { usePlayers } from '@/context/players-context';
import { useGame } from '@/context/game-context';
import styles from './ResultPage.module.css';

import type { FC } from 'react';

const ResultPage: FC = () => {
  const { players, resetPlayersScore } = usePlayers();
  const { resetGame } = useGame();
  const router = useRouter();
  const maxScore = Math.max(...players.map((player) => player.score));
  const bestPlayers = players.filter((player) => player.score === maxScore);
  const oneBestPlayer = bestPlayers.length === 1;

  if (!players.length) {
    router.push('/start');
    return;
  }

  const handleClick = () => {
    resetPlayersScore();
    resetGame();
    router.push('/start');
  };

  return (
    <div className={styles.page}>
      <Image className={styles.background} src="/background.jpg" width={1920} height={1080} alt="" />
      <div className={styles.container}>
        <h1 className={styles.title}>
          {oneBestPlayer ? (
            <span>
              Поздравляем, {bestPlayers[0].name} 🥳
              <br />
              {bestPlayers[0].score} баллов
            </span>
          ) : (
            <span>
              Поздравляем,{' '}
              {bestPlayers.map((player, index) => (
                <span key={player.id}>{index ? ` и ${player.name}` : player.name}</span>
              ))}{' '}
              🥳
              <br />
              по {bestPlayers[0].score} баллов
            </span>
          )}
        </h1>
        <Button className={styles.button} size="large" onClick={handleClick}>
          Сыграть в другую игру
        </Button>
      </div>
    </div>
  );
};

export default ResultPage;
