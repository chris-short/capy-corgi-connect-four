import { useState } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { RotateCcw } from "lucide-react";
import { Logo } from "../components/Logo";
import { GameBoard } from "../components/GameBoard";
import { PlayerCard } from "../components/PlayerCard";
import {
  createBoard,
  findLandingRow,
  checkWin,
  isBoardFull,
  COLS,
} from "../lib/gameLogic";
import type { Player, Cell } from "../lib/gameLogic";

export default function Game() {
  const [board, setBoard] = useState<Cell[]>(createBoard());
  const [currentPlayer, setCurrentPlayer] = useState<Player>("capy");
  const [startingPlayer, setStartingPlayer] = useState<Player>("capy");
  const [winner, setWinner] = useState<Player | "draw" | null>(null);
  const [winningCells, setWinningCells] = useState<number[]>([]);
  const [hoveredColumn, setHoveredColumn] = useState<number | null>(null);

  const dropPiece = (col: number) => {
    if (winner) return;

    const landingRow = findLandingRow(board, col);
    if (landingRow === null) return;

    const newBoard = [...board];
    newBoard[landingRow * COLS + col] = currentPlayer;
    setBoard(newBoard);

    const winCells = checkWin(newBoard, landingRow, col, currentPlayer);
    if (winCells) {
      setWinner(currentPlayer);
      setWinningCells(winCells);
      if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        confetti({
          particleCount: 120,
          spread: 70,
          origin: { y: 0.6 },
          colors:
            currentPlayer === "capy"
              ? ["#ef4444", "#f97316", "#dc2626"]
              : ["#3b82f6", "#60a5fa", "#eab308"],
        });
      }
      return;
    }

    if (isBoardFull(newBoard)) {
      setWinner("draw");
      return;
    }

    setCurrentPlayer(currentPlayer === "capy" ? "corgi" : "capy");
  };

  const resetGame = () => {
    const nextStarter: Player = startingPlayer === "capy" ? "corgi" : "capy";
    setBoard(createBoard());
    setCurrentPlayer(nextStarter);
    setStartingPlayer(nextStarter);
    setWinner(null);
    setWinningCells([]);
    setHoveredColumn(null);
  };

  const statusMessage = winner
    ? winner === "draw"
      ? "It's a tie!"
      : `${winner === "capy" ? "Capybara" : "Corgi"} wins!`
    : `${currentPlayer === "capy" ? "Capybara" : "Corgi"}'s turn`;

  const gameHasStarted = board.some((cell) => cell !== null);

  return (
    <div className="min-h-screen flex flex-col items-center p-4">
      <div aria-live="polite" aria-atomic="true" className="sr-only">
        {statusMessage}
      </div>

      <header className="w-full max-w-2xl flex justify-center items-center mb-6 pt-4">
        <Logo />
      </header>

      <main className="flex flex-col items-center w-full gap-6">
        <div className="flex justify-between w-full max-w-lg gap-4">
          <PlayerCard
            player="capy"
            isActive={currentPlayer === "capy" && !winner}
            isWinner={winner === "capy"}
          />
          <PlayerCard
            player="corgi"
            isActive={currentPlayer === "corgi" && !winner}
            isWinner={winner === "corgi"}
          />
        </div>

        <GameBoard
          board={board}
          currentPlayer={currentPlayer}
          winningCells={winningCells}
          hoveredColumn={hoveredColumn}
          onColumnClick={dropPiece}
          onColumnHover={setHoveredColumn}
          disabled={!!winner}
        />

        {winner && (
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-center space-y-4"
          >
            <h2 className="text-4xl font-chewy text-slate-800">
              {winner === "draw"
                ? "It's a Tie!"
                : `${winner === "capy" ? "Capybara" : "Corgi"} Wins!`}
            </h2>
            <button
              onClick={resetGame}
              className="inline-flex items-center gap-2 px-8 py-3 text-lg font-bold rounded-full bg-orange-500 text-white shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 focus-visible:ring-offset-2"
            >
              <RotateCcw className="h-5 w-5" aria-hidden="true" />
              Play Again
            </button>
          </motion.div>
        )}

        {!winner && gameHasStarted && (
          <button
            onClick={resetGame}
            className="px-6 py-2 rounded-full border-2 border-slate-300 text-slate-500 hover:text-slate-700 hover:border-slate-400 transition-all font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 focus-visible:ring-offset-2"
          >
            Reset Board
          </button>
        )}
      </main>
    </div>
  );
}
