import { Button } from 'antd';
import cn from 'classnames';

import { useGame } from '@/context/game-context';
import styles from './GameBoard.module.css';

import type { FC, HTMLAttributes } from 'react';
import Image from 'next/image';

const GameBoard: FC<HTMLAttributes<HTMLDivElement>> = (props) => {
  const { className, ...restProps } = props;
  const { gameBoard, selectedQuestion, selectedCategory, isCorrectAnswerVisible, selectQuestion, nextQuestion } =
    useGame();

  return (
    <div {...restProps} className={cn(styles.gameBoard, className)}>
      {selectedQuestion && selectedCategory ? (
        <div className={styles.question}>
          <div className={styles.title}>
            {selectedCategory.title} за {selectedQuestion.value}
          </div>

          {selectedQuestion.type === 'text' &&
            (isCorrectAnswerVisible ? (
              <span className={styles.answer}>{selectedQuestion.answer}</span>
            ) : (
              <span>{selectedQuestion.question}</span>
            ))}

          {selectedQuestion.type === 'image' && (
            <Image
              className={styles.image}
              src={isCorrectAnswerVisible ? selectedQuestion.answerImage : selectedQuestion.questionImage}
              width={1280}
              height={765}
              alt=""
            />
          )}

          {isCorrectAnswerVisible && (
            <Button className={styles.nextButton} color="gold" variant="solid" onClick={nextQuestion}>
              Следующий вопрос
            </Button>
          )}
        </div>
      ) : (
        gameBoard?.categories.map((category) => (
          <div key={category.id} className={styles.row}>
            <div className={styles.sell}>{category.title}</div>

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
