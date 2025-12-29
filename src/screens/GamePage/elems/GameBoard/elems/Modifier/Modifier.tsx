import cn from 'classnames';

import styles from './Modifier.module.css';

import type { FC, HTMLAttributes } from 'react';
import type { ModifierType } from '@/types/Game';

interface ModifierProps extends HTMLAttributes<HTMLDivElement> {
  modifier: ModifierType;
}

const Modifier: FC<ModifierProps> = (props) => {
  const { className, modifier, ...restProps } = props;

  return (
    <div
      {...restProps}
      className={cn(styles.container, className)}
      dangerouslySetInnerHTML={{ __html: modifier.text }}
    />
  );
};

export default Modifier;
