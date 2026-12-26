export const EMPTY = null;
export const HUMAN = "X";
export const AI = "O";

export const WIN_LINES = Object.freeze([
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6]
].map((line) => Object.freeze(line)));

export function createBoard() {
  return Array(9).fill(EMPTY);
}

export function getWinner(board) {
  for (const line of WIN_LINES) {
    const [a, b, c] = line;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { player: board[a], line };
    }
  }
  return null;
}

export function getGameState(board) {
  const winner = getWinner(board);
  if (winner) return { status: "won", winner: winner.player, line: winner.line };
  if (board.every((cell) => cell !== EMPTY)) return { status: "draw", winner: null, line: null };
  return { status: "playing", winner: null, line: null };
}

export function getAvailableMoves(board) {
  return board.reduce((moves, cell, index) => {
    if (cell === EMPTY) moves.push(index);
    return moves;
  }, []);
}

export function makeMove(board, index, player) {
  if (!Array.isArray(board) || board.length !== 9) throw new TypeError("Board must contain exactly 9 cells.");
  if (player !== HUMAN && player !== AI) throw new TypeError("Player must be X or O.");
  if (!Number.isInteger(index) || index < 0 || index > 8) return null;
  if (getGameState(board).status !== "playing" || board[index] !== EMPTY) return null;
  const next = board.slice();
  next[index] = player;
  return next;
}
