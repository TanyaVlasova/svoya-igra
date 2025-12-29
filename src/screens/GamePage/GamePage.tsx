'use client';

import { useRouter } from 'next/navigation';
import Image from 'next/image';

import { usePlayers } from '@/context/players-context';
import { useGame } from '@/context/game-context';
import GameBoard from './elems/GameBoard';
import PlayerBoard from './elems/PlayerBoard';
import ScoreManager from './elems/ScoreManager';
import styles from './GamePage.module.css';

import type { FC } from 'react';

const GamePage: FC = () => {
  const { gameBoard, remainingQuestions } = useGame();
  const { players } = usePlayers();
  const router = useRouter();

  if (!gameBoard || !players.length) {
    router.push('/start');
    return;
  }

  if (remainingQuestions < 1) {
    router.push('/result');
    return;
  }

  return (
    <div className={styles.page}>
      <Image className={styles.background} src="/background.jpg" width={1920} height={1080} alt="" />
      <div className={styles.container}>
        <h1 className={styles.title}>Своя игра</h1>
        <GameBoard className={styles.gameBoard} />
        <PlayerBoard className={styles.playerBoard} />
        <ScoreManager className={styles.scoreManager} />
      </div>
    </div>
  );
};

export default GamePage;
