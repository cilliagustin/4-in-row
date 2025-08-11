// gameManager.js
const { createBoard } = require("./helpers");

const activeGames = new Map();
let waitingPlayer = null;

function createGame(socket) {
  if (!waitingPlayer) {
    waitingPlayer = socket;
    socket.send("waiting for another");
  } else {
    const players = [waitingPlayer, socket];
    const board = createBoard(6, 7);
    const gameId = Date.now();

    activeGames.set(gameId, {
      players,
      board,
      currentPlayerTurn: 0,
      gameOver: false,
      winner: null,
    });

    players.forEach((playerSocket, index) => {
      playerSocket.send(
        JSON.stringify({
          type: "start",
          payload: {
            playerIndex: index,
            board,
            turn: 0,
            gameId,
          },
        })
      );
    });

    waitingPlayer = null;
  }
}

function sendGameWon(game) {
  const players = game.players;

  players.forEach((playerSocket) => {
    playerSocket.send(
      JSON.stringify({
        type: "gameOver",
        payload: {
          winner: game.winner,
          board: game.board,
          reason: "win",
        },
      })
    );
  });
}

function sendGameDraw(game) {
  const players = game.players;

  players.forEach((playerSocket) => {
    playerSocket.send(
      JSON.stringify({
        type: "gameOver",
        payload: {
          reason: "draw",
        },
      })
    );
  });
}

function sendMoveApplied(game, gameId, row, col, playerIndex) {
  const players = game.players;

  players.forEach((playerSocket) => {
    playerSocket.send(
      JSON.stringify({
        type: "moveApplied",
        payload: {
          board: game.board,
          turn: game.currentPlayerTurn,
          gameId: gameId,
          lastMove:{
            row:row,
            col:col,
            player: playerIndex
          }
        },
      })
    );
  });
}

module.exports = {
  activeGames,
  createGame,
  sendGameWon,
  sendGameDraw,
  sendMoveApplied,
};
