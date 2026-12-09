
import { readList } from "../shared";

const data = readList(Number);

const freq: Map<number,number> = new Map();

data.forEach((x) => {
    freq.set(x, (freq.get(x) ?? 0) + 1)
});

const l = Array.from(freq.entries());
const sorted = l.sort((x,y) => y[1] - x[1]).map((x) => x[0]);

//pt1
const answer = sorted.slice(0,3).reduce((prev, x) => prev*x)
console.log(answer)

// pt2
const answer2 = sorted.slice(-3).reduce((prev, x) => prev*x)
console.log(answer2)