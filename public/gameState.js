export let playerIndex = null;
export let currentPlayerTurn = null;
export let gameId = null;
export let turnCount = null;
export let gameOver = false;

export function setGameState(partialState) {
  if ("playerIndex" in partialState) playerIndex = partialState.playerIndex;
  if ("currentPlayerTurn" in partialState) currentPlayerTurn = partialState.currentPlayerTurn;
  if ("gameId" in partialState) gameId = partialState.gameId;
  if ("turnCount" in partialState) turnCount = partialState.turnCount;
  if ("gameOver" in partialState) gameOver = partialState.gameOver;
}