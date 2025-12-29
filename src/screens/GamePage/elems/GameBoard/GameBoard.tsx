import { useEffect, useMemo, useState } from 'react';
import { Button } from 'antd';
import cn from 'classnames';

import { useGame } from '@/context/game-context';
import TextQuestion from './elems/TextQuestion';
import ImageQuestion from './elems/ImageQuestion';
import MusicQuestion from './elems/MusicQuestion';
import Modifier from './elems/Modifier';
import styles from './GameBoard.module.css';

import type { FC, HTMLAttributes } from 'react';

const GameBoard: FC<HTMLAttributes<HTMLDivElement>> = (props) => {
  const { className, ...restProps } = props;
  const {
    gameBoard,
    buzzedPlayer,
    selectedQuestion,
    selectedCategory,
    remainingQuestions,
    isCorrectAnswerVisible,
    selectQuestion,
    nextQuestion,
  } = useGame();
  const [isFirstRound, setIsFirstRound] = useState(true);

  // Переделать логику с раундами, тут пока пиздос
  const roundIsOver = useMemo(() => {
    return remainingQuestions <= 25;
  }, [remainingQuestions]);

  useEffect(() => {
    if (roundIsOver) {
      setIsFirstRound(false);
    }
  }, [roundIsOver]);

  return (
    <div {...restProps} className={cn(styles.gameBoard, className)}>
      {selectedQuestion && selectedCategory ? (
        <div className={styles.question}>
          <div className={styles.title}>
            <span dangerouslySetInnerHTML={{ __html: selectedCategory.title }} /> за {selectedQuestion.value}
          </div>

          <div className={styles.content}>
            {selectedQuestion.type === 'text' && (
              <TextQuestion question={selectedQuestion} isCorrectAnswerVisible={isCorrectAnswerVisible} />
            )}
            {selectedQuestion.type === 'image' && (
              <ImageQuestion question={selectedQuestion} isCorrectAnswerVisible={isCorrectAnswerVisible} />
            )}
            {selectedQuestion.type === 'music' && (
              <MusicQuestion question={selectedQuestion} isCorrectAnswerVisible={isCorrectAnswerVisible} />
            )}
            {selectedQuestion.type === 'modifier' && <Modifier modifier={selectedQuestion} />}
          </div>

          <div>
            {(isCorrectAnswerVisible || selectedQuestion.type === 'modifier') && (
              <Button className={styles.nextButton} color="gold" variant="solid" onClick={nextQuestion}>
                {isCorrectAnswerVisible || selectedQuestion.type === 'modifier'
                  ? 'Следующий вопрос'
                  : 'Пропустить вопрос'}
              </Button>
            )}

            {!isCorrectAnswerVisible && !buzzedPlayer && selectedQuestion.type !== 'modifier' && (
              <Button className={cn(styles.nextButton, styles.skipButton)} onClick={nextQuestion}>
                Пропустить вопрос
              </Button>
            )}
          </div>
        </div>
      ) : (
        gameBoard?.categories.slice(isFirstRound ? 0 : 5, isFirstRound ? 5 : 10)?.map((category) => (
          <div key={category.id} className={styles.row}>
            <div className={styles.sell} dangerouslySetInnerHTML={{ __html: category.title }} />

            {category.questions.map((question) => (
              <div
                key={question.id}
                className={cn(styles.sell, styles.valueSell, {
                  [styles.completed]: question.completed,
                })}
                onClick={() => selectQuestion(category, question)}
              >
                {question.value}
              </div>
            ))}
          </div>
        ))
      )}
    </div>
  );
};

export default GameBoard;
