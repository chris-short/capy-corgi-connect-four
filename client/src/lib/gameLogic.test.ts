import { describe, it, expect } from "vitest";
import {
  createBoard,
  findLandingRow,
  checkWin,
  isBoardFull,
  ROWS,
  COLS,
} from "./gameLogic";

describe("createBoard", () => {
  it("returns a 42-cell array of nulls", () => {
    const board = createBoard();
    expect(board).toHaveLength(ROWS * COLS);
    expect(board.every((c) => c === null)).toBe(true);
  });
});

describe("findLandingRow", () => {
  it("returns the bottom row for an empty column", () => {
    const board = createBoard();
    expect(findLandingRow(board, 0)).toBe(ROWS - 1);
  });

  it("returns the row above an existing piece", () => {
    const board = createBoard();
    board[(ROWS - 1) * COLS + 0] = "capy";
    expect(findLandingRow(board, 0)).toBe(ROWS - 2);
  });

  it("returns null for a full column", () => {
    const board = createBoard();
    for (let r = 0; r < ROWS; r++) board[r * COLS + 0] = "capy";
    expect(findLandingRow(board, 0)).toBeNull();
  });
});

describe("checkWin", () => {
  it("detects a horizontal win", () => {
    const board = createBoard();
    const row = ROWS - 1;
    board[row * COLS + 0] = "capy";
    board[row * COLS + 1] = "capy";
    board[row * COLS + 2] = "capy";
    board[row * COLS + 3] = "capy";
    const result = checkWin(board, row, 3, "capy");
    expect(result).not.toBeNull();
    expect(result!.length).toBeGreaterThanOrEqual(4);
  });

  it("detects a vertical win", () => {
    const board = createBoard();
    const col = 3;
    for (let r = ROWS - 4; r < ROWS; r++) board[r * COLS + col] = "corgi";
    const result = checkWin(board, ROWS - 1, col, "corgi");
    expect(result).not.toBeNull();
    expect(result!.length).toBeGreaterThanOrEqual(4);
  });

  it("detects a diagonal win going up-right (rows 5,4,3,2 cols 0,1,2,3)", () => {
    const board = createBoard();
    board[5 * COLS + 0] = "capy";
    board[4 * COLS + 1] = "capy";
    board[3 * COLS + 2] = "capy";
    board[2 * COLS + 3] = "capy";
    const result = checkWin(board, 5, 0, "capy");
    expect(result).not.toBeNull();
  });

  it("detects a diagonal win going down-right (rows 0,1,2,3 cols 0,1,2,3)", () => {
    const board = createBoard();
    board[0 * COLS + 0] = "corgi";
    board[1 * COLS + 1] = "corgi";
    board[2 * COLS + 2] = "corgi";
    board[3 * COLS + 3] = "corgi";
    const result = checkWin(board, 3, 3, "corgi");
    expect(result).not.toBeNull();
  });

  it("returns null when fewer than 4 in a line", () => {
    const board = createBoard();
    board[(ROWS - 1) * COLS + 0] = "capy";
    board[(ROWS - 1) * COLS + 1] = "capy";
    board[(ROWS - 1) * COLS + 2] = "capy";
    expect(checkWin(board, ROWS - 1, 2, "capy")).toBeNull();
  });

  it("does not count opponent pieces in the line", () => {
    const board = createBoard();
    const row = ROWS - 1;
    board[row * COLS + 0] = "capy";
    board[row * COLS + 1] = "capy";
    board[row * COLS + 2] = "corgi";
    board[row * COLS + 3] = "capy";
    expect(checkWin(board, row, 3, "capy")).toBeNull();
  });
});

describe("isBoardFull", () => {
  it("returns false for an empty board", () => {
    expect(isBoardFull(createBoard())).toBe(false);
  });

  it("returns false for a partially filled board", () => {
    const board = createBoard();
    board[0] = "capy";
    expect(isBoardFull(board)).toBe(false);
  });

  it("returns true when all cells are filled", () => {
    const board = createBoard().map((_, i) =>
      i % 2 === 0 ? ("capy" as const) : ("corgi" as const)
    );
    expect(isBoardFull(board)).toBe(true);
  });
});
