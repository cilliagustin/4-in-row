import {
  playerIndex,
  currentPlayerTurn,
  gameId,
  turnCount,
  gameOver,
  setGameState,
} from "./gameState.js";

import {
  initBoardListeners,
  applyMoveToBoard,
  disableBoard,
} from "./boardManipulation.js";

import { updateTurnDisplay } from "./uiHelpers.js";

import { initSocket } from "./socketConnection.js";



initSocket();
initBoardListeners(sendMove);

function sendMove(colIndex) {
  console.log("trigger")
  console.log(gameOver)
  if (gameOver) {
    console.log("🚫 Game is already over.");
    return;
  }

  if (playerIndex !== currentPlayerTurn) {
    console.log("⏳ Not your turn!");
    return;
  }

  window._socket.send(
    JSON.stringify({
      type: "move",
      payload: {
        gameId,
        playerIndex,
        column: parseInt(colIndex, 10),
      },
    })
  );
}

