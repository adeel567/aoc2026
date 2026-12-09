import { readList } from "../shared";

function multX(display: string, x: number): string {
    return String(Number(display) * x);
}

function divX(display: string, x: number): string {
    return String(Math.floor(Number(display) / x));
}

function bksp(display: string): string {
    return display.length <= 1 ? '0' : display.slice(0, -1);
}

function x2y(display: string, x: number, y: number): string {
    return display.replaceAll(String(x), String(y));
}

function appendx(display: string, x: number): string {
    return display === '0' ? String(x) : display + x;
}

function toOct(display: string): string {
    return Number(display).toString(8);
}

function doOp(display: string, op: string): string {
    let out = "";

    switch (op) {
        case "[*2]":
            out = multX(display,2);
            break;
        case "[*9]":
            out = multX(display,9);
            break;
        case "[*8]":
            out = multX(display,8);
            break;
        case "[*7]":
            out = multX(display,7);
            break;
        case "[bksp]":
            out = bksp(display);
            break;
        case "[0->1]":
            out = x2y(display,0,1);
            break;
        case "[1->9]":
            out = x2y(display,1,9);
            break;
        case "[oct]":
            out = toOct(display);
            break;
        case "[/2]":
            out = divX(display, 2);
            break;
        case "[8]":
            out = appendx(display, 8);
            break;
        case "[9]":
            out = appendx(display, 9);
            break;
    }
    return out.length > 4 ? display : out;
}

function runCommands(ops: string[]): number {
    return parseInt(ops.reduce((acc, op) => {return doOp(acc, op)}, "0"));
}

function generate(items: string[], n: number): string[][] {
    if (n === 0) return [[]];

    const results: string[][] = [];

    for (const item of items) {
        for (const combination of generate(items, n - 1)) {
            results.push([item, ...combination]);
        }
    }

    return results;
}

const input = readList(String)[0].split(' ');

//pt1
const generated = [...generate(input, 1), ...generate(input, 2), ...generate(input, 3)];
console.log(Array.from(new Set(generated.map(runCommands))).reduce((acc, x) => {return acc +x}));


//pt2 - graph search.

const visited = new Set<string>;
const toVisit = Array<string>();

toVisit.push("0");

while (toVisit.length>0) {
    const curr = toVisit.pop();
    if (curr === undefined) break;
    if (visited.has(curr)) continue;
    visited.add(curr);

    input.forEach((op) => {
        const nxt = doOp(curr,op);
        if (!(visited.has(nxt))) {
            toVisit.push(nxt);
        };
    })
}

console.log("///")
console.log(visited.size)
console.log(Array.from(visited.values()).map(Number).reduce((acc, x) => {return acc+x}));
