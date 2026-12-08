// let board = [
//   ["x", "x", null],
//   [null, "o", "o"],
//   [null, null, null],
// ];

let board = ["x", "x", null, null, "o", "o", null, null, null];

// function is going to take two perameters
// Board , ( Player X or O)
function getNextState(board, player) {
  let state = [];

  // loop

  for (let i = 0; i < 9; i++) {
    if (board[i] === null) {
      const next = [...board];
      // adding that value of player to an area
      // that is null
      next[i] = player;

      state.push(next);
    }
  }

  // return something

  return state;
}

function bfs(startboard) {
  // Uses a Queue
  let queue = [startboard];
  let visited = new Set();
  let head = 0;

  while (head < queue.length) {
    // 0 + 1
    // head+=1, ++head, head++
    const board = queue[head++];

    const key = JSON.stringify(board);

    if (visited.has(key)) continue;

    visited.add(key);
    //console.log("bfs");
    //printBoard(board);

    // comeback here
    if (isGameOver(board)) continue;

    // player
    const player = getNextPlayer(board);

    // queue

    queue.push(...getNextState(board, player));
  }
  return visited.size;
}

function dfs(startboard) {
  // uses a Stack
  let stack = [startboard];
  let visited = new Set();

  while (stack.length > 0) {
    const board = stack.pop();

    const key = JSON.stringify(board);

    if (visited.has(key)) continue;

    visited.add(key);
    //console.log("DFS");
    //printBoard(board);

    if (isGameOver(board)) continue;

    // player
    const player = getNextPlayer(board);

    // stack

    stack.push(...getNextState(board, player));
  }
  return visited.size;
}

// x or O goes next.
function getNextPlayer(board) {
  const x = board.filter((c) => c === "x").length;

  const o = board.filter((c) => c === "o").length;

  return x === o ? "x" : "o";
}

function isGameOver(board) {
  // Horizontal , Vertical , Dia
  const wins = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  const winner = wins.some(
    ([a, b, c]) =>
      board[a] != null && board[a] === board[b] && board[b] === board[c],
  );

  return winner || board.every((c) => c !== null);
}

function printBoard(board) {
  for (let i = 0; i < 9; i += 3) {
    console.log(
      board
        .slice(i, i + 3)
        .map((c) => c ?? "-")
        .join(" | "),
    );
  }
  console.log("---------");
}

console.log("BFS visited:", bfs(board));
console.log("DFS visited:", dfs(board));

let emptyBoard = Array(9).fill(null);

console.log("Empty board BFS:", bfs(emptyBoard));
console.log("Empty board DFS:", dfs(emptyBoard));