const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const restartButton = document.getElementById("restart");
const scoreX = document.getElementById("score-x");
const scoreO = document.getElementById("score-o");
const scoreDraw = document.getElementById("score-draw");

let board = Array(9).fill("");
let currentPlayer = "X";
let gameActive = true;
let scores = {
    X: 0,
    O: 0,
    draw: 0
};

const winningCombinations = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

function getWinningCombination() {
    return winningCombinations.find(combination =>
        combination.every(index => board[index] === currentPlayer)
    );
}

function updateScoreboard() {
    scoreX.textContent = scores.X;
    scoreO.textContent = scores.O;
    scoreDraw.textContent = scores.draw;
}

function handleCellClick(event) {
    const cell = event.currentTarget;
    const index = Number(cell.dataset.index);

    if (board[index] !== "" || !gameActive) {
        return;
    }

    board[index] = currentPlayer;
    cell.textContent = currentPlayer;
    cell.classList.add(currentPlayer.toLowerCase());

    const winningCombination = getWinningCombination();

    if (winningCombination) {
        statusText.textContent = `Player ${currentPlayer} wins!`;
        gameActive = false;

        scores[currentPlayer]++;
        updateScoreboard();

        winningCombination.forEach(index => {
            cells[index].classList.add("winner");
        });

        return;
    }

    if (board.every(cell => cell !== "")) {
        statusText.textContent = "It's a draw!";
        gameActive = false;

        scores.draw++;
        updateScoreboard();

        return;
    }

    currentPlayer = currentPlayer === "X" ? "O" : "X";

    statusText.textContent = `Player ${currentPlayer}'s turn`;
}

cells.forEach(cell => {
    cell.addEventListener("click", handleCellClick);
});

function restartGame() {
    board = Array(9).fill("");
    currentPlayer = "X";
    gameActive = true;

    cells.forEach(cell => {
        cell.textContent = "";
        cell.classList.remove("x", "o", "winner");
    });

    statusText.textContent = "Player X's turn";
}

restartButton.addEventListener("click", restartGame);

const resetScoreButton = document.getElementById("reset-score");

function resetScores() {
    scores = {
        X: 0,
        O: 0,
        draw: 0
    };

    updateScoreboard();
    restartGame();
}

resetScoreButton.addEventListener("click", resetScores);
