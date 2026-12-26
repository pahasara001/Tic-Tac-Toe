import test from "node:test";
import assert from "node:assert/strict";
import { AI, HUMAN, createBoard, getAvailableMoves, getGameState, getWinner, makeMove } from "../src/game.js";
import { getAIMove, getBestMove } from "../src/ai.js";

test("creates a fresh empty board", () => {
  assert.deepEqual(createBoard(), Array(9).fill(null));
});

test("detects all row, column, and diagonal win lines", () => {
  const lines = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
  for (const line of lines) {
    const board = createBoard();
    line.forEach((index) => { board[index] = HUMAN; });
    assert.equal(getWinner(board).player, HUMAN);
    assert.equal(getGameState(board).status, "won");
  }
});

test("recognizes a draw", () => {
  const board = ["X","O","X","X","O","O","O","X","X"];
  assert.equal(getGameState(board).status, "draw");
});

test("returns all empty positions", () => {
  assert.deepEqual(getAvailableMoves(["X",null,"O",null,"X",null,"O",null,"X"]), [1,3,5,7]);
});

test("makes immutable legal moves", () => {
  const board = createBoard();
  const next = makeMove(board, 4, HUMAN);
  assert.equal(board[4], null);
  assert.equal(next[4], HUMAN);
  assert.notEqual(next, board);
});

test("rejects occupied, invalid, and post-game moves", () => {
  const board = ["X",null,null,null,null,null,null,null,null];
  assert.equal(makeMove(board, 0, AI), null);
  assert.equal(makeMove(board, -1, AI), null);
  assert.equal(makeMove(board, 9, AI), null);
  assert.equal(makeMove(board, 1, "Z"), null);
  assert.equal(makeMove(["X","X","X","O","O",null,null,null,null], 5, AI), null);
});

test("throws when board shape is invalid", () => {
  assert.throws(() => makeMove([], 0, HUMAN), TypeError);
});

test("hard AI takes an immediate winning move", () => {
  const board = ["O","O",null,"X","X",null,null,null,null];
  assert.equal(getBestMove(board), 2);
});

test("hard AI blocks an immediate human win", () => {
  const board = ["X","X",null,"O",null,null,null,null,null];
  assert.equal(getBestMove(board), 2);
});

test("hard AI never loses against every possible human game", () => {
  function explore(board, turn) {
    const state = getGameState(board);
    if (state.status === "won") return state.winner !== HUMAN;
    if (state.status === "draw") return true;
    if (turn === AI) {
      const move = getBestMove(board);
      const next = makeMove(board, move, AI);
      return explore(next, HUMAN);
    }
    return getAvailableMoves(board).every((move) => explore(makeMove(board, move, HUMAN), AI));
  }
  assert.equal(explore(createBoard(), HUMAN), true);
});

test("AI returns null for completed games", () => {
  assert.equal(getBestMove(["X","X","X","O","O",null,null,null,null]), null);
});

test("difficulty selector returns a legal move", () => {
  const board = createBoard();
  for (const level of ["easy","medium","hard"]) {
    const move = getAIMove(board, level, () => 0);
    assert.ok(getAvailableMoves(board).includes(move));
  }
});
