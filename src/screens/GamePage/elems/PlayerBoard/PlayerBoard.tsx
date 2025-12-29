import cn from 'classnames';

import { usePlayers } from '@/context/players-context';
import { useGame } from '@/context/game-context';
import { checkPlayer } from '@/utils/checkPlayer';
import styles from './PlayerBoard.module.css';

import type { FC, HTMLAttributes } from 'react';

const PlayerBoard: FC<HTMLAttributes<HTMLDivElement>> = (props) => {
  const { players } = usePlayers();
  const {
    currentPlayer,
    buzzedPlayer,
    selectedQuestion,
    isCorrectAnswerVisible,
    buzzIn,
    scoreCorrect,
    scoreIncorrect,
  } = useGame();

  return (
    <div {...props}>
      <div className={cn(styles.title, { [styles.hidden]: !currentPlayer })}>{currentPlayer?.name} выбирает 😏</div>

      {players.length > 0 && (
        <div className={styles.players}>
          {players.map((player) => {
            const winningPlayer = checkPlayer('best', players, player);
            const losingPlayer = checkPlayer('lose', players, player);

            return (
              <div key={player.id} className={styles.playerContainer}>
                <div className={cn(styles.player, { [styles.currentPlayer]: currentPlayer?.id === player.id })}>
                  <div
                    className={cn(styles.playerName, {
                      [styles.winningPlayer]: winningPlayer,
                      [styles.losingPlayer]: losingPlayer,
                    })}
                  >
                    {player.name}
                  </div>
                  <div>{player.score}</div>
                </div>

                <div
                  className={cn(styles.buttonsWrapper, {
                    [styles.hidden]:
                      !selectedQuestion || isCorrectAnswerVisible || selectedQuestion.type === 'modifier',
                  })}
                >
                  <div
                    className={cn(styles.button, styles.buzzInButton, {
                      [styles.disabled]: !player.canAnswerCurrentQuestion,
                      [styles.hidden]: buzzedPlayer,
                    })}
                    onClick={() => buzzIn(player)}
                  >
                    🤚
                  </div>

                  <div className={cn(styles.answerButtons, { [styles.hidden]: buzzedPlayer?.id !== player.id })}>
                    <div className={styles.button} onClick={scoreCorrect}>
                      ✅
                    </div>
                    <div className={styles.button} onClick={scoreIncorrect}>
                      🚫
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default PlayerBoard;
