import { readFileSync } from "node:fs";

const grid = readFileSync("inputs/day03.txt", { encoding: "utf-8" })
  .split("\n")
  .filter(Boolean);

const gridWidth = grid[0].length;
const gridHeight = grid.length;

function getSquareCount(maxRotation: number) {
  let squareCount = 0;
  const maxSquareSize = Math.min(gridWidth, gridHeight);

  for (let squareSize = 2; squareSize <= maxSquareSize; squareSize++) {
    for (let row = 0; row + squareSize <= gridHeight; row++) {
      for (let col = 0; col + squareSize <= gridWidth; col++) {
        for (
          let rotation = 0;
          rotation <= Math.min(squareSize - 2, maxRotation);
          rotation++
        ) {
          if (
            grid[row][col + rotation] === "#" &&
            grid[row + rotation][col + squareSize - 1] === "#" &&
            grid[row + squareSize - 1 - rotation][col] === "#" &&
            grid[row + squareSize - 1][col + squareSize - 1 - rotation] === "#"
          ) {
            squareCount++;
          }
        }
      }
    }
  }

  return squareCount;
}

function part1() {
  return getSquareCount(0);
}

function part2() {
  return getSquareCount(Infinity);
}

console.table({ part1: part1(), part2: part2() });
