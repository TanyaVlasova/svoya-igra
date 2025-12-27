import Image from "next/image";
import cn from "classnames";

import styles from "./PlayerCard.module.css";

import type { FC, HTMLAttributes } from "react";
import type { Player } from "@/types/Player";

interface PlayerCardProps extends HTMLAttributes<HTMLDivElement> {
  player: Player;
  onRemovePlayer?: (id: string) => void;
}

const PlayerCard: FC<PlayerCardProps> = (props) => {
  const { className, player, onRemovePlayer, ...restProps } = props;

  const handleRemovePlayer = () => {
    onRemovePlayer?.(player.id);
  };

  return (
    <div {...restProps} className={cn(styles.wrapper, className)}>
      <div className={styles.container}>
        <span className={styles.emoji}>🙂</span>
        <Image
          className={styles.close}
          src="/cross.png"
          width={128}
          height={128}
          alt=""
          onClick={handleRemovePlayer}
        />
        <div className={styles.name}>{player.name}</div>
      </div>
    </div>
  );
};

export default PlayerCard;
