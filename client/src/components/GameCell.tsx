import { cn } from "../lib/utils";
import { GamePiece } from "./GamePiece";
import type { Cell } from "../lib/gameLogic";

interface GameCellProps {
  cell: Cell;
  isWinning: boolean;
  row: number;
  col: number;
}

export function GameCell({ cell, isWinning, row, col }: GameCellProps) {
  const cellLabel =
    cell === "capy" ? "Capybara" : cell === "corgi" ? "Corgi" : "empty";
  const ariaLabel = `Row ${row + 1}, Column ${col + 1}, ${cellLabel}${
    isWinning ? ", winning" : ""
  }`;

  return (
    <div
      aria-label={ariaLabel}
      role="gridcell"
      className={cn(
        "rounded-full aspect-square flex items-center justify-center overflow-hidden transition-all duration-200",
        !cell && "bg-slate-800",
        cell === "capy" && !isWinning && "bg-white ring-4 ring-red-500 p-0.5",
        cell === "corgi" && !isWinning && "bg-white ring-4 ring-blue-500 p-0.5",
        isWinning && "bg-white ring-4 ring-green-400 scale-110 p-0.5"
      )}
    >
      {cell && <GamePiece player={cell} />}
    </div>
  );
}
