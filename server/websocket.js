const { WebSocketServer } = require("ws");
const { createGame, activeGames, sendGameWon, sendGameDraw, sendMoveApplied } = require("./gameManager");
const { validateMove, applyMove, checkGameOver } = require("./gameLogic");

module.exports = function (server) {
  const wss = new WebSocketServer({ server });

  wss.on("connection", (socket) => {
    console.log("New WebSocket client connected");
    createGame(socket);

    socket.on("message", (message) => {
      try {
        const parsedMessage = JSON.parse(message.toString());

        if (parsedMessage.type === "ping") {
          console.log("📡 Ping received");
          return;
        }

        if (parsedMessage.type === "move") {
          console.log("Move received:", parsedMessage);

          const { gameId, playerIndex, column } = parsedMessage.payload;
          const game = activeGames.get(gameId);

          const result = validateMove(game, playerIndex, column);
          if (result !== true) {
            console.error("Invalid move:", result);
            return;
          }

          const { row, col } = applyMove(game, playerIndex, column);
          const outcome = checkGameOver(row, col, game, playerIndex);

          if (outcome.over && outcome.reason === "win") {
            game.gameOver = true;
            game.winner = playerIndex;
            sendGameWon(game);
          } else if (outcome.over && outcome.reason === "draw") {
            game.gameOver = true;
            sendGameDraw(game);
          } else {
            game.currentPlayerTurn = 1 - game.currentPlayerTurn;
            sendMoveApplied(game, gameId, row, col, playerIndex);
          }
        }

      } catch (error) {
        console.log("Invalid JSON received:", error.message);
        console.log("Raw buffer:", message.toString());
      }
    });

    socket.on("close", () => {
      console.log("closed");
    });
  });
};
