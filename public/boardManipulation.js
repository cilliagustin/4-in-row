import { playerIndex } from "./gameState.js";

const cols = document.querySelectorAll("[data-col]");

export function initBoardListeners(onColumnClick) {
  cols.forEach((col) => {
    col.addEventListener("click", (e) => {
      const colIndex = e.target.getAttribute("data-col");
      onColumnClick(colIndex);
    });
  });
}

export function applyMoveToBoard(row, col, movePlayerIndex) {
  const cell = cols[col].querySelectorAll("[data-row]")[row];
  cell.classList.add("filled");
  cell.setAttribute("data-player-index", movePlayerIndex);
}

export function disableBoard() {
  cols.forEach((col) => {
    col.style.pointerEvents = "none";
  });
}