import { setGameState } from "./gameState.js";
import { updateTurnDisplay } from "./uiHelpers.js";
import { applyMoveToBoard, disableBoard } from "./boardManipulation.js";

export function initSocket() {
  const socket = new WebSocket("ws://localhost:3000");

  socket.addEventListener("open", () => {
    console.log("✅ Connected");
    socket.send(JSON.stringify({ type: "ping" }));
  });

  socket.addEventListener("message", (event) => {
    try {
      const message = JSON.parse(event.data);
      handleMessage(message);
    } catch (e) {
      console.log("📨 Raw message from server:", event.data);
    }
  });

  // Save to global so sendMove can access it
  window._socket = socket;
}

function handleMessage(message) {
  if (message.type === "start") {
    handleStart(message.payload);
  }

  if (message.type === "moveApplied") {
    console.log("📩 moveApplied received:", message.payload);
    handleMoveApplied(message.payload);
  }

  if (message.type === "gameOver") {
    handleGameOver(message.payload);
  }
}

function handleStart(payload) {
  const { playerIndex: idx, turn, gameId: id, board } = payload;
  setGameState({
    playerIndex: idx,
    currentPlayerTurn: turn,
    gameId: id,
    turnCount: board.flat().filter((cell) => cell !== null).length,
  });
  updateTurnDisplay();
}

function handleMoveApplied(payload) {
  const { turn, lastMove } = payload;
  const { col, row, player } = lastMove;

  setGameState({ currentPlayerTurn: turn });
  applyMoveToBoard(row, col, player);
  updateTurnDisplay();
}

function handleGameOver(payload) {
  console.log("🛑 Game Over:", payload);
  disableBoard();
}
