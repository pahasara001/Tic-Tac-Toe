import { AI, HUMAN, createBoard, getGameState, makeMove } from "./game.js";
import { getAIMove } from "./ai.js";

const $ = (selector) => document.querySelector(selector);
const cells = [...document.querySelectorAll(".cell")];
let aiTimer = null;

const state = {
  board: createBoard(),
  mode: "ai",
  difficulty: "medium",
  currentPlayer: HUMAN,
  scores: { X: 0, O: 0, draws: 0 },
  round: 1,
  locked: false
};

const statusText = $("#status-text");
const statusBanner = $("#status");
const difficultyGroup = $("#difficulty-group");

function announce(message, tone = "neutral") {
  statusText.textContent = message;
  statusBanner.dataset.tone = tone;
}

function render() {
  const result = getGameState(state.board);
  cells.forEach((cell, index) => {
    const value = state.board[index];
    cell.textContent = value ?? "";
    cell.classList.toggle("is-x", value === HUMAN);
    cell.classList.toggle("is-o", value === AI);
    cell.classList.toggle("is-winning", Boolean(result.line?.includes(index)));
    cell.disabled = Boolean(value) || result.status !== "playing" || state.locked;
    cell.setAttribute("aria-label", value ? `Cell ${index + 1}: ${value}` : `Empty cell ${index + 1}`);
  });
  $("#score-x").textContent = state.scores.X;
  $("#score-o").textContent = state.scores.O;
  $("#score-draw").textContent = state.scores.draws;
  $("#round-label").textContent = `ROUND ${String(state.round).padStart(2, "0")}`;
  $("#score-x-label").textContent = state.mode === "ai" ? "YOU" : "PLAYER 1";
  $("#score-o-label").textContent = state.mode === "ai" ? "AI" : "PLAYER 2";
  $("#mode-ai").classList.toggle("is-active", state.mode === "ai");
  $("#mode-local").classList.toggle("is-active", state.mode === "local");
  $("#mode-ai").setAttribute("aria-pressed", String(state.mode === "ai"));
  $("#mode-local").setAttribute("aria-pressed", String(state.mode === "local"));
  difficultyGroup.hidden = state.mode !== "ai";
}

function finishRound() {
  const result = getGameState(state.board);
  if (result.status === "playing") return false;
  state.locked = false;
  if (result.status === "draw") {
    state.scores.draws += 1;
    announce("It's a draw. Well played.", "draw");
  } else {
    state.scores[result.winner] += 1;
    const message = state.mode === "ai"
      ? (result.winner === HUMAN ? "You win. Excellent strategy." : "The AI takes this round.")
      : `Player ${result.winner === HUMAN ? "1" : "2"} wins the round.`;
    announce(message, result.winner === HUMAN ? "win" : "loss");
  }
  render();
  return true;
}

function play(index) {
  if (state.locked || getGameState(state.board).status !== "playing") return;
  const player = state.currentPlayer;
  const next = makeMove(state.board, index, player);
  if (!next) return;
  state.board = next;
  if (finishRound()) return;
  if (state.mode === "local") {
    state.currentPlayer = player === HUMAN ? AI : HUMAN;
    announce(`Player ${state.currentPlayer === HUMAN ? "1" : "2"}'s turn`);
    render();
    return;
  }
  state.locked = true;
  announce("AI is thinking…");
  render();
  aiTimer = window.setTimeout(() => {
    aiTimer = null;
    if (state.mode !== "ai" || getGameState(state.board).status !== "playing") return;
    const move = getAIMove(state.board, state.difficulty);
    if (move !== null) state.board = makeMove(state.board, move, AI);
    state.locked = false;
    if (!finishRound()) announce("Your turn — make a move");
    render();
  }, 360);
}

function newRound() {
  if (aiTimer !== null) {
    window.clearTimeout(aiTimer);
    aiTimer = null;
  }
  state.board = createBoard();
  state.currentPlayer = HUMAN;
  state.locked = false;
  state.round += 1;
  announce(state.mode === "ai" ? "Your turn — make a move" : "Player 1's turn");
  render();
}

cells.forEach((cell) => cell.addEventListener("click", () => play(Number(cell.dataset.index))));
$("#new-game").addEventListener("click", newRound);
$("#mode-ai").addEventListener("click", () => {
  state.mode = "ai";
  state.currentPlayer = HUMAN;
  newRound();
});
$("#mode-local").addEventListener("click", () => {
  state.mode = "local";
  state.currentPlayer = HUMAN;
  newRound();
});
$("#difficulty").addEventListener("change", (event) => {
  state.difficulty = event.target.value;
});
$("#reset-score").addEventListener("click", () => {
  state.scores = { X: 0, O: 0, draws: 0 };
  state.round = 0;
  newRound();
});

document.addEventListener("keydown", (event) => {
  if (event.altKey || event.ctrlKey || event.metaKey || event.target instanceof HTMLInputElement || event.target instanceof HTMLSelectElement) return;
  if (/^[1-9]$/.test(event.key)) play(Number(event.key) - 1);
  if (event.key.toLowerCase() === "r") newRound();
});

render();
