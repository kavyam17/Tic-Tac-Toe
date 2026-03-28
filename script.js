let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let gameOver = false;
let mode = null;

const statusText = document.getElementById("status");
const cells = document.querySelectorAll(".cell");

const winPatterns = [
  [0,1,2],[3,4,5],[6,7,8],
  [0,3,6],[1,4,7],[2,5,8],
  [0,4,8],[2,4,6]
];

function setMode(selectedMode) {
  mode = selectedMode;
  resetGame();
  currentPlayer = "X";
  if(mode === "pvp"){
      statusText.className = "status";
      statusText.innerText = `Player ${currentPlayer}'s turn`;
  } else {
      statusText.className = "status";
      statusText.innerText = "Your turn (X)";
  }
}

function makeMove(index) {
  if (board[index] !== "" || gameOver || !mode) return;

  board[index] = currentPlayer;
  cells[index].innerText = currentPlayer;

  // Check winner
  if (checkWinner(currentPlayer)) {
    if (mode === "ai" && currentPlayer === "O") {
      statusText.className = "status lose";
      statusText.innerText = "Computer Wins 🤖";
    } else if(mode === "ai" && currentPlayer === "X"){
      statusText.className = "status win";
      statusText.innerText = "You Win 🎉";
    } else {
      statusText.className = "status win";
      statusText.innerText = `Player ${currentPlayer} Wins 🎉`;
    }
    gameOver = true;
    return;
  }

  // Check draw
  if (!board.includes("")) {
    statusText.className = "status draw";
    statusText.innerText = "It's a Draw 🤝";
    gameOver = true;
    return;
  }

  // Switch turn
  if (mode === "pvp") {
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    statusText.className = "status";
    statusText.innerText = `Player ${currentPlayer}'s turn`;
  } else if (mode === "ai") {
    currentPlayer = "O";
    statusText.className = "status";
    statusText.innerText = "Computer is thinking...";
    setTimeout(computerMove, 300);
  }
}

function computerMove() {
  if(gameOver) return;

  let bestScore = -Infinity;
  let move;

  for (let i = 0; i < board.length; i++) {
    if (board[i] === "") {
      board[i] = "O";
      let score = minimax(board, 0, false);
      board[i] = "";
      if(score > bestScore){
        bestScore = score;
        move = i;
      }
    }
  }

  board[move] = "O";
  cells[move].innerText = "O";

  if(checkWinner("O")){
    statusText.className = "status lose";
    statusText.innerText = "Computer Wins 🤖";
    gameOver = true;
  } else if(!board.includes("")){
    statusText.className = "status draw";
    statusText.innerText = "It's a Draw 🤝";
    gameOver = true;
  } else {
    currentPlayer = "X";
    statusText.className = "status";
    statusText.innerText = "Your turn (X)";
  }
}

function minimax(boardState, depth, isMaximizing){
  if(checkWinner("O")) return 10 - depth;
  if(checkWinner("X")) return depth - 10;
  if(!boardState.includes("")) return 0;

  if(isMaximizing){
    let bestScore = -Infinity;
    for(let i =0; i<boardState.length;i++){
      if(boardState[i] === ""){
        boardState[i] = "O";
        let score = minimax(boardState, depth+1, false);
        boardState[i] = "";
        bestScore = Math.max(score, bestScore);
      }
    }
    return bestScore;
  } else {
    let bestScore = Infinity;
    for(let i =0; i<boardState.length;i++){
      if(boardState[i] === ""){
        boardState[i] = "X";
        let score = minimax(boardState, depth+1, true);
        boardState[i] = "";
        bestScore = Math.min(score, bestScore);
      }
    }
    return bestScore;
  }
}

function checkWinner(player){
  return winPatterns.some(pattern =>
    pattern.every(index => board[index] === player)
  );
}

function resetGame(){
  board = ["", "", "", "", "", "", "", "", ""];
  currentPlayer = "X";
  gameOver = false;
  cells.forEach(cell => cell.innerText = "");
  if(mode){
    if(mode === "pvp"){
      statusText.className = "status";
      statusText.innerText = `Player ${currentPlayer}'s turn`;
    } else {
      statusText.className = "status";
      statusText.innerText = "Your turn (X)";
    }
  } else {
    statusText.className = "status";
    statusText.innerText = "";
  }
}
