import { readFileSync } from "node:fs";

const pattern = "roygbv";

const moves = readFileSync("inputs/day02.txt", { encoding: "utf-8" })
  .split("")
  .filter((m) => pattern.indexOf(m) >= 0);

function part1() {
  let pos = 0;

  for (const move of moves) {
    const pp =
      pattern.slice(pos % pattern.length) +
      pattern.slice(0, pos % pattern.length);
    const moveLength = pp.indexOf(move) || pattern.length;
    pos += moveLength;
  }

  return pos;
}

function part2() {
  const counts = new Map<string, number>();
  for (const move of moves) {
    counts.set(move, (counts.get(move) ?? 0) + 1);
  }

  const order = pattern[0] + pattern.slice(1).split("").reverse().join("");
  let distance = 1;
  for (const move of order) {
    distance -= 1;
    distance += (counts.get(move) ?? 0) * pattern.length;
  }

  return distance;
}

console.table({ part1: part1(), part2: part2() });
