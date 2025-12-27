import type { Player } from "@/types/Player";

export function checkPlayer(
  type: "best" | "lose",
  players: Player[],
  player: Player
) {
  const allScore = new Set(players.map((player) => player.score));
  if (allScore.size === 1) return false;

  if (type === "best") {
    const maxScore = Math.max(...players.map((player) => player.score));
    return player.score === maxScore;
  } else if (type === "lose") {
    const minScore = Math.min(...players.map((player) => player.score));
    return player.score === minScore;
  }
  return false;
}
