function createBoard(rows, cols) {
  return Array.from({ length: rows }, () => Array(cols).fill(null));
}

module.exports = {
  createBoard,
};