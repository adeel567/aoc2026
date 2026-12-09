import { readFileSync } from "node:fs";

export function readList<T>(convert: (value: string) => T): T[] {
    return readFileSync("input.txt")
        .toString()
        .trim()
        .split("\n")
        .map(convert);
}