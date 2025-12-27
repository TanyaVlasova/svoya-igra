import cn from 'classnames';

import styles from './GameCard.module.css';

import type { FC, HTMLAttributes } from 'react';
import type { Game } from '@/types/Game';

interface GameCardProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onClick'> {
  game: Game;
  selected: boolean;
  onClick: (game: Game) => void;
}

const GameCard: FC<GameCardProps> = (props) => {
  const { className, game, selected, onClick, ...restProps } = props;

  return (
    <div
      {...restProps}
      className={cn(styles.card, className, { [styles.selected]: selected })}
      onClick={() => onClick(game)}
    >
      {game.name}
    </div>
  );
};

export default GameCard;
