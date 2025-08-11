// gameLogic.js
function validateMove(game, playerIndex, column) {
  if (game.gameOver) return "Game is over";
  if (playerIndex !== game.currentPlayerTurn) return "Not your turn";
  if (column < 0 || column > 6 || isNaN(column)) return "Invalid column";
  if (game.board[5][column] !== null) return "Column is full";
  return true;
}

function applyMove(game, playerIndex, column) {
  for (let row = 0; row < 6; row++) {
    if (game.board[row][column] === null) {
      game.board[row][column] = playerIndex;
      return { row, col: column };
    }
  }
  return {};
}

function checkGameOver(row, col, game, playerIndex) {
  if (checkForPlayerWon(row, col, game, playerIndex))
    return { over: true, reason: "win", winner: playerIndex };
  if (checkForDraw(game)) return { over: true, reason: "draw" };
  return { over: false };
}

function checkForPlayerWon(row, col, game, playerIndex) {
  if (
    checkVerticalGameOver(row, col, game, playerIndex) ||
    checkHorizontalGameOver(row, col, game, playerIndex) ||
    checkDiagonalUpGameOver(row, col, game, playerIndex) ||
    checkDiagonalDownGameOver(row, col, game, playerIndex)
  ) {
    return true;
  }
  return false;
}

function checkVerticalGameOver(row, col, game, playerIndex) {
  if (row > 3) {
    if (
      game.board[row][col] === playerIndex &&
      game.board[row - 1][col] === playerIndex &&
      game.board[row - 2][col] === playerIndex &&
      game.board[row - 3][col] === playerIndex
    ) {
      return true;
    }
  }
  return false;
}

function checkHorizontalGameOver(row, col, game, playerIndex) {
  let horizontalCounter = 1;
  if (col > 0) {
    for (i = col - 1; i >= 0; i--) {
      if (game.board[row][i] === playerIndex) {
        horizontalCounter++;
        if (horizontalCounter >= 4) {
          return true;
        }
      } else {
        break;
      }
    }
  }
  if (col < 6) {
    for (i = col + 1; i <= 6; i++) {
      if (game.board[row][i] === playerIndex) {
        horizontalCounter++;
        if (horizontalCounter >= 4) {
          return true;
        }
      } else {
        break;
      }
    }
  }
  if (horizontalCounter >= 4) {
    return true;
  }
  return false;
}

function checkDiagonalDownGameOver(row, col, game, playerIndex) {
  let count = 0;
  let r = row;
  let c = col;

  while (r < 5 && c > 0) {
    r++;
    c--;
  }

  while (r >= 0 && c <= 6) {
    if (game.board[r][c] === playerIndex) {
      count++;
      if (count >= 4) return true;
    } else {
      count = 0;
    }
    r--;
    c++;
  }

  return false;
}

function checkDiagonalUpGameOver(row, col, game, playerIndex) {
  let count = 0;
  let r = row;
  let c = col;

  while (r > 0 && c > 0) {
    r--;
    c--;
  }

  while (r <= 5 && c <= 6) {
    if (game.board[r][c] === playerIndex) {
      count++;
      if (count >= 4) return true;
    } else {
      count = 0;
    }
    r++;
    c++;
  }
  return false;
}

function checkForDraw(game) {
  const board = game.board;

  for (const row of board) {
    for (const cell of row) {
      if (cell === null) {
        return false;
      }
    }
  }
  return true;
}

module.exports = {
  validateMove,
  applyMove,
  checkGameOver,
};
