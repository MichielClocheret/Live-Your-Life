import type { GamePhase } from "../types";

const GAME_PHASE_ORDER: GamePhase[] = [
  "PreGame",
  "Lobby",
  "InvestersProfile",
  "Personas",
  "GamePhase1",
  "GamePhase2",
  "GamePhase3",
  "Results",
];

export function getNextPhase(current: GamePhase): GamePhase {
  const index = GAME_PHASE_ORDER.indexOf(current);

  if (index === -1 || index === GAME_PHASE_ORDER.length - 1) {
    return current;
  }

  return GAME_PHASE_ORDER[index + 1];
}

export function getPreviousPhase(current: GamePhase): GamePhase {
  const index = GAME_PHASE_ORDER.indexOf(current);

  if (index <= 0) {
    return current;
  }

  return GAME_PHASE_ORDER[index - 1];
}
