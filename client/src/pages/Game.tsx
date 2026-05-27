import { useState } from "react";
import { GameBoard } from "../components/GameBoard";
import { createBoard } from "../lib/gameLogic";
import type { Cell } from "../lib/gameLogic";

export default function Game() {
  const [board, setBoard] = useState<Cell[]>(createBoard());
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <div className="p-8">
      <GameBoard
        board={board}
        currentPlayer="capy"
        winningCells={[]}
        hoveredColumn={hovered}
        onColumnClick={(col) => {
          const b = [...board];
          b[5 * 7 + col] = "capy";
          setBoard(b);
        }}
        onColumnHover={setHovered}
        disabled={false}
      />
    </div>
  );
}
