import { ChevronDown } from "lucide-react";
import { GameCell } from "./GameCell";
import { GamePiece } from "./GamePiece";
import { ROWS, COLS } from "../lib/gameLogic";
import type { Cell, Player } from "../lib/gameLogic";

interface GameBoardProps {
  board: Cell[];
  currentPlayer: Player;
  winningCells: number[];
  hoveredColumn: number | null;
  onColumnClick: (col: number) => void;
  onColumnHover: (col: number | null) => void;
  disabled: boolean;
}

export function GameBoard({
  board,
  currentPlayer,
  winningCells,
  hoveredColumn,
  onColumnClick,
  onColumnHover,
  disabled,
}: GameBoardProps) {
  const isColumnFull = (col: number) => board[0 * COLS + col] !== null;

  return (
    <div className="w-full max-w-lg mx-auto select-none">
      {/* Drop zone row -- px-3 matches the board frame's p-3 so columns align */}
      <div
        className="grid grid-cols-7 gap-2 px-3 mb-2"
        onMouseLeave={() => onColumnHover(null)}
      >
        {Array.from({ length: COLS }, (_, col) => (
          <button
            key={col}
            aria-label={`Drop in column ${col + 1}`}
            aria-disabled={disabled || isColumnFull(col) || undefined}
            disabled={disabled || isColumnFull(col)}
            onClick={() => onColumnClick(col)}
            onMouseEnter={() => onColumnHover(col)}
            className="h-14 flex flex-col items-center justify-center rounded-lg hover:bg-slate-200/60 transition-colors disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400"
          >
            {hoveredColumn === col && !disabled && !isColumnFull(col) && (
              <div className="flex flex-col items-center gap-0.5">
                <div className="w-7 h-7 opacity-50">
                  <GamePiece player={currentPlayer} animate={false} />
                </div>
                <ChevronDown
                  className="w-3 h-3 text-slate-500"
                  aria-hidden="true"
                />
              </div>
            )}
          </button>
        ))}
      </div>

      {/* Board frame */}
      <div className="bg-slate-700 rounded-3xl p-3 shadow-2xl">
        <div
          className="grid grid-cols-7 gap-2"
          role="grid"
          aria-label="Connect Four board"
        >
          {board.map((cell, i) => {
            const row = Math.floor(i / COLS);
            const col = i % COLS;
            return (
              <GameCell
                key={`${row}-${col}-${cell ?? "e"}`}
                cell={cell}
                isWinning={winningCells.includes(i)}
                row={row}
                col={col}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}
