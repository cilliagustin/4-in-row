import { playerIndex, currentPlayerTurn, turnCount } from "./gameState.js";

const turnNumber = document.getElementById("turnNumber");
const turnInfo = document.getElementById("turnInfo");

export function updateTurnDisplay() {
  turnNumber.innerText = `Turn ${turnCount + 1}`;
  const playerTurnText =
    playerIndex === currentPlayerTurn
      ? "🎯 Your Turn"
      : "⏳ Waiting for other player";
  turnInfo.innerText = playerTurnText;
}
