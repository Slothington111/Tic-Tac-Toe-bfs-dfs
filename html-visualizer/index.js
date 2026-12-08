import { bfs, dfs } from "./search.js";
let xWins = 0;
let oWins = 0;
let draws = 0;

let count = 0;
let board = [
  ["", "", ""],
  ["", "", ""],
  ["", "", ""],
];

class GameState {
  constructor() {
    this.count = 0;
    this.board = [
      ["", "", ""],
      ["", "", ""],
      ["", "", ""],
    ];
    this.whichPlayer = "X";
  }
  reset() {
    this.count = 0;
    this.board = [
      ["", "", ""],
      ["", "", ""],
      ["", "", ""],
    ];
    this.whichPlayer = "X";
  }
  makeMove(row, col) {
    if (this.board[row][col] === "") {
      this.board[row][col] = this.whichPlayer;
      this.count++;
      this.whichPlayer = this.whichPlayer === "X" ? "O" : "X";
    }
  }
  checkWinner() {
    const b = this.board;
    for (let i = 0; i < 3; i++) {
      if (b[i][0] && b[i][0] === b[i][1] && b[i][1] === b[i][2]) return b[i][0];
      if (b[0][i] && b[0][i] === b[1][i] && b[1][i] === b[2][i]) return b[0][i];
    }
    if (b[0][0] && b[0][0] === b[1][1] && b[1][1] === b[2][2]) return b[0][0];
    if (b[0][2] && b[0][2] === b[1][1] && b[1][1] === b[2][0]) return b[0][2];
    return null;
  }
  getCurrentPlayer() {
    return this.whichPlayer;
  }
  getBoard() {
    return this.board;
  }
  getCount() {
    return this.count;
  }
}

const startButton = document.getElementsByClassName("strbtn")[0];

let data = {};

function startmyGame() {
  return new GameState();
}

startButton.addEventListener("click", function (e) {
  e.stopPropagation();
  console.log("Start button clicked", e);

  if (!(data instanceof GameState)) {
    data = new GameState();
    status.textContent = "Turn: X";
  }
  console.log("Game state initialized", data);

  //
});

const htmlboard = document.getElementsByClassName("board")[0];
const status = document.querySelector("#status");
console.log("Script loaded");
htmlboard.addEventListener("click", function f(e) {
  if (!(data instanceof GameState)) {
    return;
  }
  if (data.checkWinner() || data.getCount() === 9) {
    return;
  }
  console.log(e);
  //e.target.innerHTML = "X";
  if (e.target.innerHTML === "") {
    let row = +e.target.className.split("")[0];
    let col = +e.target.className.split("")[1];
    console.log(data);
    e.target.innerHTML = data.getCurrentPlayer();
    data.makeMove(row, col);
  }
  let winner = data.checkWinner();
  if (winner) {
  status.textContent = winner + " wins!";
  highlightWinner();

  if (winner === "X") {
    xWins++;
  } else {
    oWins++;
  }

} else if (data.getCount() === 9) {
  status.textContent = "Draw!";
  draws++;
} else {
  status.textContent = "Turn: " + data.getCurrentPlayer();
}

document.querySelector("#xScore").textContent = xWins;
document.querySelector("#oScore").textContent = oWins;
document.querySelector("#drawScore").textContent = draws;

  let row = +e.target.className.split("")[0];
  let col = +e.target.className.split("")[1];
  console.log("Current count: ", row === 0, col === 1);
});

// click to restart
const restartButton = document.querySelector(".restart");
restartButton.addEventListener("click", function () {
  if (!(data instanceof GameState)) {
    data = new GameState();
  }
  data.reset();
  status.textContent = "Turn: X";
  for (let square of htmlboard.querySelectorAll("td")) {
    square.innerHTML = "";
    square.style.backgroundColor = "";
  }
  searchResult.textContent = "";
});

// click to start

// between swap AI && a Live player
function toSearchBoard(board2D) {
  return board2D.flat().map(function (cell) {
    if (cell === "") {
      return null;
    } else {
      return cell.toLowerCase();
    }
  });
}
const bfsBtn = document.querySelector("#bfsBtn");
const dfsBtn = document.querySelector("#dfsBtn");
const searchResult = document.querySelector("#searchResult");

bfsBtn.addEventListener("click", function () {
  if (!(data instanceof GameState)) {
    return;
  }

  let searchBoard = toSearchBoard(data.getBoard());
  let visited = bfs(searchBoard);
  searchResult.textContent = "BFS visited " + visited + " states";
});

dfsBtn.addEventListener("click", function () {
  if (!(data instanceof GameState)) {
    return;
  }

  let searchBoard = toSearchBoard(data.getBoard());
  let visited = dfs(searchBoard);
  searchResult.textContent = "DFS visited " + visited + " states";

  const resetScores = document.querySelector("#resetScores");
  resetScores.addEventListener("click", function () {
  xWins = 0;
  oWins = 0;
  draws = 0;

  document.querySelector("#xScore").textContent = xWins;
  document.querySelector("#oScore").textContent = oWins;
  document.querySelector("#drawScore").textContent = draws;
});
});
function highlightWinner() {
  let b = data.getBoard();

  let winningLines = [
    [[0, 0], [0, 1], [0, 2]],
    [[1, 0], [1, 1], [1, 2]],
    [[2, 0], [2, 1], [2, 2]],
    [[0, 0], [1, 0], [2, 0]],
    [[0, 1], [1, 1], [2, 1]],
    [[0, 2], [1, 2], [2, 2]],
    [[0, 0], [1, 1], [2, 2]],
    [[0, 2], [1, 1], [2, 0]]
  ];

  for (let line of winningLines) {
    let [a, c, d] = line;

    if (
      b[a[0]][a[1]] !== "" &&
      b[a[0]][a[1]] === b[c[0]][c[1]] &&
      b[c[0]][c[1]] === b[d[0]][d[1]]
    ) {
      for (let [row, col] of line) {
        document.querySelector(
          '[class="' + row + col + '"]'
        ).style.backgroundColor = "lightgreen";
      }
    }
  }
}