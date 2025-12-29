import { useCallback, useState } from 'react';
import { Button, InputNumber, Modal } from 'antd';
import cn from 'classnames';

import { usePlayers } from '@/context/players-context';
import styles from './ScoreManager.module.css';

import type { FC, HTMLAttributes } from 'react';
import type { Player as PlayerType } from '@/types/Player';

interface PlayerProps extends HTMLAttributes<HTMLDivElement> {
  player: PlayerType;
}

const Player: FC<PlayerProps> = (props) => {
  const { className, player, ...restProps } = props;
  const [value, setValue] = useState<number | null>();
  const { updateScore } = usePlayers();

  const handleApply = useCallback(
    (player: PlayerType) => {
      if (value) {
        updateScore(player.id, player.score + value);
        setValue(null);
      }
    },
    [updateScore, value]
  );

  return (
    <div {...restProps} className={cn(styles.player, className)} key={player.id}>
      <div>{player.name}</div>
      <div className={styles.score}>{player.score} баллов</div>
      <div />
      <InputNumber className={styles.input} value={value} onChange={setValue} />
      <Button className={styles.applyButton} variant="solid" color="primary" onClick={() => handleApply(player)}>
        Ok
      </Button>
    </div>
  );
};

const ScoreManager: FC<HTMLAttributes<HTMLDivElement>> = (props) => {
  const { className, ...restProps } = props;
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { players } = usePlayers();

  const showModal = () => {
    setIsModalOpen(true);
  };

  const handleOk = () => {
    setIsModalOpen(false);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  return (
    <div {...restProps} className={cn(styles.wrapper, className)}>
      <Button className={styles.button} type="primary" onClick={showModal}>
        Управлять баллами
      </Button>

      <Modal footer={null} width={'50vw'} open={isModalOpen} onOk={handleOk} onCancel={handleCancel}>
        <div className={styles.content}>
          <div className={styles.title}>Сейчас наколдуем 🤓 🪄</div>
          <div className={styles.text}>Укажи, насколько изменить количество баллов</div>

          <div className={styles.players}>
            {players.map((player) => (
              <Player key={player.id} player={player} />
            ))}
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default ScoreManager;
