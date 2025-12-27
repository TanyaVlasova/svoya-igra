'use client';

import { useRouter } from 'next/navigation';
import Image from 'next/image';

import { GameProvider, useGame } from '@/context/game-context';
import { usePlayers } from '@/context/players-context';
import GameBoard from './elems/GameBoard';
import PlayerBoard from './elems/PlayerBoard';
import styles from './GamePage.module.css';

import type { FC } from 'react';

const Game: FC = () => {
  const { remainingQuestions } = useGame();
  const router = useRouter();

  if (remainingQuestions < 100) {
    router.push('/result');
  }

  return (
    <div className={styles.page}>
      <Image className={styles.background} src="/background.jpg" width={1920} height={1080} alt="" />
      <div className={styles.container}>
        <h1 className={styles.title}>Своя игра</h1>
        <GameBoard className={styles.gameBoard} />
        <PlayerBoard className={styles.playerBoard} />
      </div>
    </div>
  );
};

const GamePage: FC = () => {
  const { game, players, updateScore, disablePlayerAnswer, resetPlayersAnswers } = usePlayers();
  const router = useRouter();

  if (!game) {
    router.push('/start');
    return;
  }

  return (
    <GameProvider
      game={game}
      players={players}
      updateScore={updateScore}
      disablePlayerAnswer={disablePlayerAnswer}
      resetPlayersAnswers={resetPlayersAnswers}
    >
      <Game />
    </GameProvider>
  );
};

export default GamePage;
