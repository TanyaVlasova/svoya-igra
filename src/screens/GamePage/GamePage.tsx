"use client";

import { useCallback, useState } from "react";
import Image from "next/image";
import cn from "classnames";

import { data } from "./data";
import { usePlayers } from "@/context/players-context";
import styles from "./GamePage.module.css";

import type { FC } from "react";
import type { Player } from "@/types/Player";
import type { GameCategory, GameQuestion } from "@/types/Game";
import { Button } from "antd";

const TOKEN = "6900525038:AAFcKOOmz1mhxe2ZeaB3O4XQhfxm_1KhlMY";
const CHAT_ID = "-1002215680433";
const URI_API = `https://api.telegram.org/bot${TOKEN}/sendMessage`;

const checkPlayerIs = (
  value: "best" | "lose",
  players: Player[],
  player: Player
) => {
  const allScore = new Set(players.map((player) => player.score));
  if (allScore.size === 1) return false;

  if (value === "best") {
    const maxScore = Math.max(...players.map((player) => player.score));
    return player.score === maxScore;
  } else if (value === "lose") {
    const minScore = Math.min(...players.map((player) => player.score));
    return player.score === minScore;
  }
};

const GamePage: FC = () => {
  const { players, updateScore } = usePlayers();
  const [game, setGame] = useState<GameCategory[]>(data);
  const [choosingPlayer, setChoosingPlayer] = useState<Player | undefined>(
    players[0]
  ); // Выбирающий игрок
  const [answeringPlayer, setAnsweringPlayer] = useState<Player>(); // Отвечающий игрок
  const [activeQuestion, setActiveQuestion] = useState<GameQuestion>(); // Активный вопрос
  const [activeCategory, setActiveCategory] = useState<GameCategory>(); // Категория активного вопроса
  const [isSendedRightAnswer, setIsSendedRightAnswer] = useState(false); // Отправлен ли правильный ответ
  const [isShowRightAnswer, setIsShowRightAnswer] = useState(false); // Показан ли правильный ответ

  const count = game.reduce((acc, cur) => acc + cur.questions.length, 0);
  const [questionCountLeft, setQuestionCountLeft] = useState(count);

  const handleClickSell = useCallback(
    (newCategory: GameCategory, newQuestion: GameQuestion) => {
      setActiveCategory(newCategory);
      setActiveQuestion(newQuestion);
      setChoosingPlayer(undefined);
    },
    []
  );

  const handlePlayerAnswer = useCallback((player: Player) => {
    setAnsweringPlayer(player);
  }, []);

  const handleShowRightAnswer = useCallback(async () => {
    if (!activeQuestion || !activeCategory) return;

    const text = `<b>Своя игра 🤩</b>\n\nКатегория: ${activeCategory.title} за ${activeQuestion.value}\nВопрос: ${activeQuestion.question}\nОтвет: ${activeQuestion.answer}`;

    const body = {
      chat_id: CHAT_ID,
      parse_mode: "html",
      text,
    };

    await fetch(URI_API, {
      method: "POST",
      headers: { "Content-Type": "application/json;charset=utf-8" },
      body: JSON.stringify(body),
    });

    setIsSendedRightAnswer(true);
  }, [activeCategory, activeQuestion]);

  const handleAnswerCorrectly = useCallback(() => {
    if (!answeringPlayer || !activeQuestion) return;

    updateScore(
      answeringPlayer.id,
      answeringPlayer.score + activeQuestion.value
    );

    setIsShowRightAnswer(true);
  }, [activeQuestion, answeringPlayer, updateScore]);

  const handleAnswerIncorrectly = useCallback(() => {
    if (!answeringPlayer || !activeQuestion) return;

    updateScore(
      answeringPlayer.id,
      answeringPlayer.score - activeQuestion.value
    );

    setAnsweringPlayer(undefined);
  }, [activeQuestion, answeringPlayer, updateScore]);

  const handleNextQuestion = useCallback(() => {
    if (!answeringPlayer || !activeQuestion || !activeCategory) return;

    setGame((prevGame) => {
      return prevGame.map((category) => {
        if (activeCategory?.id !== category.id) return category;
        return {
          ...category,
          questions: category.questions.map((question) => {
            if (activeQuestion?.id !== question.id) return question;
            return { ...question, completed: true };
          }),
        };
      });
    });

    setChoosingPlayer(answeringPlayer);
    setActiveQuestion(undefined);
    setAnsweringPlayer(undefined);
    setActiveQuestion(undefined);
    setActiveCategory(undefined);
    setIsSendedRightAnswer(false);
    setIsShowRightAnswer(false);
    setQuestionCountLeft((prev) => prev - 1);
  }, [activeCategory, activeQuestion, answeringPlayer]);

  if (questionCountLeft < 1) {
    const maxScore = Math.max(...players.map((player) => player.score));
    const bestPlayers = players.filter((player) => player.score === maxScore);
    const oneBestPlayer = bestPlayers.length === 1;

    return (
      <div className={styles.page}>
        <Image
          className={styles.background}
          src="/background.jpg"
          width={1920}
          height={1080}
          alt=""
        />
        <div className={cn(styles.container, styles.center)}>
          <h1 className={styles.title}>
            {oneBestPlayer ? (
              <span>
                Поздравляем, {bestPlayers[0].name} 🥳
                <br />
                {bestPlayers[0].score} баллов
              </span>
            ) : (
              <span>
                Поздравляем,{" "}
                {bestPlayers.map((player, index) => (
                  <span key={player.id}>
                    {index ? ` и ${player.name}` : player.name}
                  </span>
                ))}{" "}
                🥳
                <br />
                по {bestPlayers[0].score} баллов
              </span>
            )}
          </h1>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <Image
        className={styles.background}
        src="/background.jpg"
        width={1920}
        height={1080}
        alt=""
      />
      <div className={styles.container}>
        <h1 className={styles.title}>Своя игра</h1>

        {players.length > 0 && (
          <div className={styles.players}>
            <div
              className={cn(styles.subtitle, {
                [styles.notChoosingPlayer]: !choosingPlayer,
              })}
            >
              {choosingPlayer?.name} выбирает 😏
            </div>
            {players.map((player) => {
              const isBest = checkPlayerIs("best", players, player);
              const isLose = checkPlayerIs("lose", players, player);

              return (
                <div key={player.id} className={styles.card}>
                  <div
                    className={cn(styles.text, {
                      [styles.isActive]: choosingPlayer?.id === player.id,
                    })}
                  >
                    <div
                      className={cn(styles.playerName, {
                        [styles.isBest]: isBest,
                        [styles.isLose]: isLose,
                      })}
                    >
                      {player.name}
                    </div>
                    <div>{player.score}</div>
                  </div>
                  <div className={styles.buttons}>
                    <div
                      className={cn(styles.button, styles.choosingButton, {
                        [styles.disabled]: !activeQuestion || answeringPlayer,
                        [styles.active]:
                          activeQuestion && answeringPlayer?.id === player.id,
                        [styles.hidden]:
                          !activeQuestion ||
                          isShowRightAnswer ||
                          answeringPlayer,
                      })}
                      onClick={() => handlePlayerAnswer(player)}
                    >
                      🤚
                    </div>
                    <div
                      className={cn(styles.button, styles.answerButton, {
                        [styles.show]:
                          answeringPlayer?.id === player.id &&
                          isSendedRightAnswer &&
                          !isShowRightAnswer,
                      })}
                      onClick={handleAnswerCorrectly}
                    >
                      ✅
                    </div>
                    <div
                      className={cn(styles.button, styles.answerButton, {
                        [styles.show]:
                          answeringPlayer?.id === player.id &&
                          isSendedRightAnswer &&
                          !isShowRightAnswer,
                      })}
                      onClick={handleAnswerIncorrectly}
                    >
                      🚫
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        <div className={styles.game}>
          {activeQuestion && activeCategory ? (
            <div className={styles.activeQuestion}>
              <div className={styles.questionTitle}>
                {activeCategory.title} за {activeQuestion.value}
              </div>
              {isShowRightAnswer ? (
                <div className={styles.answer}>{activeQuestion.answer}</div>
              ) : (
                <div className={styles.question}>{activeQuestion.question}</div>
              )}
              {answeringPlayer && !isShowRightAnswer && (
                <Button
                  className={styles.showRightAnswerButton}
                  color="gold"
                  variant="solid"
                  onClick={handleShowRightAnswer}
                >
                  Узнать ответ
                </Button>
              )}
              {isShowRightAnswer && (
                <Button
                  className={styles.nextQuestionButton}
                  color="gold"
                  variant="solid"
                  onClick={handleNextQuestion}
                >
                  Следующий вопрос
                </Button>
              )}
            </div>
          ) : (
            game.map((category) => (
              <div key={category.id} className={styles.row}>
                <div className={styles.sell}>{category.title}</div>
                {category.questions.map((question) => (
                  <div
                    key={question.id}
                    className={cn(styles.sell, styles.value, {
                      [styles.completed]: question.completed,
                    })}
                    onClick={() => handleClickSell(category, question)}
                  >
                    {question.value}
                  </div>
                ))}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default GamePage;
