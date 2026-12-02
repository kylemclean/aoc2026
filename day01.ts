import { readFileSync } from "node:fs";

const ids = readFileSync("inputs/day01.txt", { encoding: "utf-8" })
  .split("\n")
  .filter(Boolean)
  .map(Number);

const idCounts = new Map<number, number>();
for (const id of ids) {
  idCounts.set(id, (idCounts.get(id) ?? 0) + 1);
}

const sortedEntries = [...idCounts].sort(
  ([, countA], [, countB]) => countB - countA,
);

function part1() {
  const topEntries = sortedEntries.slice(0, 3);
  return topEntries.map(([id]) => id).reduce((acc, x) => acc * x, 1);
}

function part2() {
  const bottomEntries = sortedEntries.slice(sortedEntries.length - 3);
  return bottomEntries.map(([id]) => id).reduce((acc, x) => acc * x, 1);
}

console.table({ part1: part1(), part2: part2() });
