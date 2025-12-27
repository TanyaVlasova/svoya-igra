import { Button, Input } from "antd";
import cn from "classnames";

import styles from "./AddPlayerCard.module.css";

import { ChangeEvent, useState, type FC, type HTMLAttributes } from "react";

interface AddPlayerCardProps extends HTMLAttributes<HTMLDivElement> {
  onAddPlayer?: (name: string) => void;
}

const AddPlayerCard: FC<AddPlayerCardProps> = (props) => {
  const { className, onAddPlayer, ...restProps } = props;
  const [name, setName] = useState("");

  const handleChangeName = (event: ChangeEvent<HTMLInputElement>) => {
    setName(event.target.value);
  };

  const handleAddPlayer = () => {
    onAddPlayer?.(name);
    setName("");
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      handleAddPlayer();
    }
  };

  return (
    <div {...restProps} className={cn(styles.wrapper, className)}>
      <span className={styles.emoji}>🙂</span>
      <Input
        className={styles.input}
        placeholder="Имя"
        size="large"
        value={name}
        onChange={handleChangeName}
        onKeyDown={handleKeyDown}
      />
      <Button
        className={styles.button}
        size="large"
        block
        color="gold"
        variant="solid"
        onClick={handleAddPlayer}
      >
        Добавить
      </Button>
    </div>
  );
};

export default AddPlayerCard;
