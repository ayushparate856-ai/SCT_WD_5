
const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");

const twoPlayerBtn = document.getElementById("twoPlayerBtn");
const computerBtn = document.getElementById("computerBtn");

const restartBtn = document.getElementById("restartBtn");
const newGameBtn = document.getElementById("newGameBtn");

const scoreXText = document.getElementById("scoreX");
const scoreOText = document.getElementById("scoreO");
const scoreDrawText = document.getElementById("scoreDraw");
const playerOLabel = document.getElementById("playerOLabel");

let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let gameActive = true;
let computerMode = false;

let scores = {
    X: 0,
    O: 0,
    draw: 0
};

const winningConditions = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

// Handle player clicks
cells.forEach(cell => {
    cell.addEventListener("click", () => {
        const index = Number(cell.dataset.index);

        if (!gameActive || board[index] !== "") return;
        if (computerMode && currentPlayer === "O") return;

        makeMove(index, currentPlayer);

        if (!gameActive) return;

        if (computerMode) {
            currentPlayer = "O";
            statusText.textContent = "Computer is thinking...";
            setTimeout(computerMove, 500);
        } else {
            currentPlayer = currentPlayer === "X" ? "O" : "X";
            statusText.textContent = `Player ${currentPlayer}'s Turn`;
        }
    });
});

// Make a move
function makeMove(index, player) {
    board[index] = player;

    cells[index].textContent = player;
    cells[index].classList.add(player.toLowerCase());
    cells[index].disabled = true;

    checkWinner();
}

// Check winning conditions
function checkWinner() {
    let winningCombo = null;

    for (const condition of winningConditions) {
        const [a, b, c] = condition;

        if (
            board[a] &&
            board[a] === board[b] &&
            board[a] === board[c]
        ) {
            winningCombo = condition;
            break;
        }
    }

    if (winningCombo) {
        winningCombo.forEach(index => {
            cells[index].classList.add("winner");
        });

        gameActive = false;
        scores[currentPlayer]++;

        updateScores();

        const winnerName =
            computerMode && currentPlayer === "O"
                ? "Computer"
                : `Player ${currentPlayer}`;

        statusText.textContent = `${winnerName} Wins! 🎉`;
        return;
    }

    if (board.every(cell => cell !== "")) {
        gameActive = false;
        scores.draw++;
        updateScores();
        statusText.textContent = "It's a Draw! 🤝";
    }
}

// Computer move: win, block, or choose a free cell
function computerMove() {
    if (!gameActive) return;

    let move = findBestMove("O");

    if (move === null) {
        move = findBestMove("X");
    }

    if (move === null) {
        const available = board
            .map((value, index) => value === "" ? index : null)
            .filter(index => index !== null);

        move = available[Math.floor(Math.random() * available.length)];
    }

    makeMove(move, "O");

    if (gameActive) {
        currentPlayer = "X";
        statusText.textContent = "Your Turn (X)";
    }
}

// Find a winning or blocking move
function findBestMove(player) {
    for (const condition of winningConditions) {
        const emptyCells = condition.filter(index => board[index] === "");
        const playerCells = condition.filter(index => board[index] === player);

        if (emptyCells.length === 1 && playerCells.length === 2) {
            return emptyCells[0];
        }
    }

    return null;
}

// Update scores
function updateScores() {
    scoreXText.textContent = scores.X;
    scoreOText.textContent = scores.O;
    scoreDrawText.textContent = scores.draw;
}

// Reset current round
function restartRound() {
    board = ["", "", "", "", "", "", "", "", ""];
    currentPlayer = "X";
    gameActive = true;

    cells.forEach(cell => {
        cell.textContent = "";
        cell.disabled = false;
        cell.className = "cell";
    });

    statusText.textContent = computerMode
        ? "Your Turn (X)"
        : "Player X's Turn";
}

// Reset all scores
function resetScores() {
    scores = { X: 0, O: 0, draw: 0 };
    updateScores();
    restartRound();
}

// Switch to two-player mode
twoPlayerBtn.addEventListener("click", () => {
    computerMode = false;

    twoPlayerBtn.classList.add("active");
    computerBtn.classList.remove("active");

    playerOLabel.textContent = "Player O";

    restartRound();
});

// Switch to computer mode
computerBtn.addEventListener("click", () => {
    computerMode = true;

    computerBtn.classList.add("active");
    twoPlayerBtn.classList.remove("active");

    playerOLabel.textContent = "Computer";

    restartRound();
});

restartBtn.addEventListener("click", restartRound);
newGameBtn.addEventListener("click", resetScores);
