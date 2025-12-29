import Image from 'next/image';
import cn from 'classnames';

import styles from './MusicQuestion.module.css';

import type { FC, HTMLAttributes } from 'react';
import type { MusicQuestionType } from '@/types/Game';

interface MusicQuestionProps extends HTMLAttributes<HTMLDivElement> {
  question: MusicQuestionType;
  isCorrectAnswerVisible: boolean;
}

const MusicQuestion: FC<MusicQuestionProps> = (props) => {
  const { className, question, isCorrectAnswerVisible, ...restProps } = props;

  return (
    <div {...restProps} className={cn(styles.container, className)}>
      {isCorrectAnswerVisible ? (
        <span dangerouslySetInnerHTML={{ __html: question.answer }} className={styles.answer} />
      ) : (
        <Image className={styles.image} src={question.image} width={1280} height={765} alt="" />
      )}
      <audio src={question.music} autoPlay></audio>
    </div>
  );
};

export default MusicQuestion;
