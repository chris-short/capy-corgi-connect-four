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
      <div className="bg-slate-700 rounded-3xl p-3 shadow-2xl">
        <div
          className="grid grid-cols-7 gap-2"
          role="grid"
          aria-label="Connect Four board"
          onMouseLeave={() => onColumnHover(null)}
        >
          {Array.from({ length: COLS }, (_, col) => {
            const full = isColumnFull(col);
            const canDrop = !disabled && !full;
            return (
              <button
                key={col}
                aria-label={`Drop in column ${col + 1}`}
                aria-disabled={!canDrop || undefined}
                disabled={!canDrop}
                onClick={() => onColumnClick(col)}
                onMouseEnter={() => onColumnHover(col)}
                className="flex flex-col items-stretch gap-2 rounded-xl transition-colors hover:bg-white/10 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400"
              >
                {/* Drop indicator */}
                <div className="h-8 flex items-center justify-center">
                  {hoveredColumn === col && canDrop && (
                    <div className="flex flex-col items-center gap-0.5">
                      <div className="w-6 h-6 opacity-60">
                        <GamePiece player={currentPlayer} animate={false} />
                      </div>
                      <ChevronDown className="w-3 h-3 text-slate-400" aria-hidden="true" />
                    </div>
                  )}
                </div>
                {/* Column cells */}
                {Array.from({ length: ROWS }, (_, row) => {
                  const i = row * COLS + col;
                  return (
                    <GameCell
                      key={`${row}-${col}-${board[i] ?? "e"}`}
                      cell={board[i]}
                      isWinning={winningCells.includes(i)}
                      row={row}
                      col={col}
                    />
                  );
                })}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
