export type Player = "capy" | "corgi";
export type Cell = Player | null;

export const ROWS = 6;
export const COLS = 7;

export function createBoard(): Cell[] {
  return Array(ROWS * COLS).fill(null);
}

export function findLandingRow(board: Cell[], col: number): number | null {
  if (col < 0 || col >= COLS) return null;
  for (let row = ROWS - 1; row >= 0; row--) {
    if (board[row * COLS + col] === null) return row;
  }
  return null;
}

export function checkWin(
  board: Cell[],
  row: number,
  col: number,
  player: Player
): number[] | null {
  const directions: [number, number][] = [
    [0, 1],
    [1, 0],
    [1, 1],
    [1, -1],
  ];

  for (const [dr, dc] of directions) {
    const cells: number[] = [row * COLS + col];

    // 3 steps each way covers all possible 4-in-a-row runs on a 6x7 board
    for (const sign of [1, -1] as const) {
      for (let i = 1; i < 4; i++) {
        const r = row + sign * dr * i;
        const c = col + sign * dc * i;
        if (
          r >= 0 &&
          r < ROWS &&
          c >= 0 &&
          c < COLS &&
          board[r * COLS + c] === player
        ) {
          cells.push(r * COLS + c);
        } else {
          break;
        }
      }
    }

    if (cells.length >= 4) return cells;
  }

  return null;
}

export function isBoardFull(board: Cell[]): boolean {
  return board.every((cell) => cell !== null);
}
