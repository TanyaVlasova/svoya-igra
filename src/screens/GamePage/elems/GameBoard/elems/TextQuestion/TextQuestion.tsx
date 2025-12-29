import cn from 'classnames';

import styles from './TextQuestion.module.css';

import type { FC, HTMLAttributes } from 'react';
import type { TextQuestionType } from '@/types/Game';

interface TextQuestionProps extends HTMLAttributes<HTMLDivElement> {
  question: TextQuestionType;
  isCorrectAnswerVisible: boolean;
}

const TextQuestion: FC<TextQuestionProps> = (props) => {
  const { className, question, isCorrectAnswerVisible, ...restProps } = props;

  return (
    <div {...restProps} className={cn(styles.container, className)}>
      {isCorrectAnswerVisible ? (
        <span dangerouslySetInnerHTML={{ __html: question.answer }} className={styles.answer} />
      ) : (
        <span dangerouslySetInnerHTML={{ __html: question.question }} />
      )}
    </div>
  );
};

export default TextQuestion;
