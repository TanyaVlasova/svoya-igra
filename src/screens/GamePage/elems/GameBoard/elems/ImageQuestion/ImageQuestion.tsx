import Image from 'next/image';
import cn from 'classnames';

import styles from './ImageQuestion.module.css';

import type { FC, HTMLAttributes } from 'react';
import type { ImageQuestionType } from '@/types/Game';

interface ImageQuestionProps extends HTMLAttributes<HTMLDivElement> {
  question: ImageQuestionType;
  isCorrectAnswerVisible: boolean;
}

const ImageQuestion: FC<ImageQuestionProps> = (props) => {
  const { className, question, isCorrectAnswerVisible, ...restProps } = props;

  return (
    <div {...restProps} className={cn(styles.container, className)}>
      {question.answerImage ? (
        <Image
          className={styles.image}
          src={isCorrectAnswerVisible ? question.answerImage : question.questionImage}
          width={1280}
          height={765}
          alt=""
        />
      ) : (
        <>
          {isCorrectAnswerVisible ? (
            <span className={styles.answer}>{question.answer}</span>
          ) : (
            <Image className={styles.image} src={question.questionImage} width={1280} height={765} alt="" />
          )}
        </>
      )}
    </div>
  );
};

export default ImageQuestion;
