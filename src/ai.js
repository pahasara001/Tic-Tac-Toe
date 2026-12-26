import { AI, HUMAN, getAvailableMoves, getGameState } from "./game.js";

function minimax(board, depth, isMaximizing, alpha, beta) {
  const state = getGameState(board);
  if (state.status === "won") {
    return state.winner === AI ? 10 - depth : depth - 10;
  }
  if (state.status === "draw") return 0;

  const moves = getAvailableMoves(board);
  if (isMaximizing) {
    let best = -Infinity;
    for (const move of moves) {
      board[move] = AI;
      best = Math.max(best, minimax(board, depth + 1, false, alpha, beta));
      board[move] = null;
      alpha = Math.max(alpha, best);
      if (beta <= alpha) break;
    }
    return best;
  }

  let best = Infinity;
  for (const move of moves) {
    board[move] = HUMAN;
    best = Math.min(best, minimax(board, depth + 1, true, alpha, beta));
    board[move] = null;
    beta = Math.min(beta, best);
    if (beta <= alpha) break;
  }
  return best;
}

export function getBestMove(board) {
  if (getGameState(board).status !== "playing") return null;
  const moves = getAvailableMoves(board);
  let bestScore = -Infinity;
  let bestMoves = [];
  for (const move of moves) {
    board[move] = AI;
    const score = minimax(board, 0, false, -Infinity, Infinity);
    board[move] = null;
    if (score > bestScore) {
      bestScore = score;
      bestMoves = [move];
    } else if (score === bestScore) {
      bestMoves.push(move);
    }
  }
  return bestMoves[Math.floor(Math.random() * bestMoves.length)];
}

export function getAIMove(board, difficulty = "hard", random = Math.random) {
  if (getGameState(board).status !== "playing") return null;
  const moves = getAvailableMoves(board);
  if (difficulty === "easy") {
    return moves[Math.floor(random() * moves.length)];
  }
  if (difficulty === "medium" && random() < 0.45) {
    return moves[Math.floor(random() * moves.length)];
  }
  return getBestMove(board);
}
