const cells = document.querySelectorAll('.cell');
const status = document.getElementById('status');
let board = ['', '', '', '', '', '', '', '', ''];
let currentPlayer = 'X';
let gameActive = true;

const winningCombinations = [
    [0,1,2],[3,4,5],[6,7,8], // rows
    [0,3,6],[1,4,7],[2,5,8], // columns
    [0,4,8],[2,4,6]          // diagonals
];

function checkWinner() {
    for (let combo of winningCombinations) {
        const [a,b,c] = combo;
        if (board[a] && board[a] === board[b] && board[a] === board[c]) {
            status.textContent = `Player ${board[a]} Wins!`;
            status.classList.add('winner');
            gameActive = false;
            setTimeout(() => alert(`Player ${board[a]} Wins!`), 100);
            return true;
        }
    }
    if (!board.includes('')) {
        status.textContent = "It's a Draw!";
        gameActive = false;
        setTimeout(() => alert("It's a Draw!"), 100);
        return true;
    }
    return false;
}

function handleCellClick(e) {
    const index = e.target.getAttribute('data-index');
    if (board[index] !== '' || !gameActive) return;
    board[index] = currentPlayer;
    e.target.textContent = currentPlayer;
    if (!checkWinner()) {
        currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
        status.textContent = `Player ${currentPlayer}'s turn`;
    }
}

function resetGame() {
    board = ['', '', '', '', '', '', '', '', ''];
    cells.forEach(cell => cell.textContent = '');
    currentPlayer = 'X';
    gameActive = true;
    status.textContent = `Player ${currentPlayer}'s turn`;
    status.classList.remove('winner');
}

cells.forEach(cell => cell.addEventListener('click', handleCellClick));
