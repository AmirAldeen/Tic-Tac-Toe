import Player from "./components/Player";
import GameBoard from "./components/GameBoard";
import { useState } from "react";

const INITIAL_BOARD = [
  [null, null, null],
  [null, null, null],
  [null, null, null],
];

function getWinner(board) {
  // الصفوف
  for (let row = 0; row < 3; row++) {
    const a = board[row][0];
    if (a && a === board[row][1] && a === board[row][2]) return a;
  }
  // الأعمدة
  for (let col = 0; col < 3; col++) {
    const a = board[0][col];
    if (a && a === board[1][col] && a === board[2][col]) return a;
  }
  // القطر الرئيسي
  const d1 = board[0][0];
  if (d1 && d1 === board[1][1] && d1 === board[2][2]) return d1;
  // القطر الثانوي
  const d2 = board[0][2];
  if (d2 && d2 === board[1][1] && d2 === board[2][0]) return d2;
  return null;
}

function isBoardFull(board) {
  return board.every((row) => row.every((cell) => cell !== null));
}

function App() {
  const [gameBoard, setGameBoard] = useState(INITIAL_BOARD);
  const [activePlayer, setActivePlayer] = useState("X");

  const winner = getWinner(gameBoard);
  const isDraw = !winner && isBoardFull(gameBoard);
  const gameOver = !!winner || isDraw;

  function handleSelectSquare(rowIndex, colIndex) {
    if (gameBoard[rowIndex][colIndex] !== null || gameOver) return;

    setGameBoard((prev) => {
      const updated = prev.map((row, r) =>
        r === rowIndex
          ? row.map((cell, c) => (c === colIndex ? activePlayer : cell))
          : [...row]
      );
      return updated;
    });
    setActivePlayer((cur) => (cur === "X" ? "O" : "X"));
  }

  function handleRestart() {
    setGameBoard(INITIAL_BOARD);
    setActivePlayer("X");
  }

  return (
    <main>
      <div id="game-container">
        <ol id="players" className="highlight-player">
          <Player
            initialName="Player 1"
            symbol="X"
            isActive={activePlayer === "X" && !gameOver}
          />
          <Player
            initialName="Player 2"
            symbol="O"
            isActive={activePlayer === "O" && !gameOver}
          />
        </ol>
        <GameBoard
          gameBoard={gameBoard}
          onSelectSquare={handleSelectSquare}
          gameOver={gameOver}
        />
        {gameOver && (
          <div id="game-over">
            <h2>{winner ? `الفائز: ${winner}` : "تعادل!"}</h2>
            <p>{winner ? "تهانينا!" : "اللوحة ممتلئة بدون فائز."}</p>
            <button type="button" onClick={handleRestart}>
              العب مرة أخرى
            </button>
          </div>
        )}
      </div>
    </main>
  );
}

export default App;
