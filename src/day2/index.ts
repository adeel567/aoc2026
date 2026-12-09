import { readList } from "../shared";

function runAlgo(program: string[]) {
    const wp = 'roygbv'.split('');

    let i = 0;
    for (const p of program) {
        let pos = i % 6;

        if (wp[pos] == p) {
            i += 6;
            continue;
        }
        while (wp[pos] !== p) {
            i += 1;
            pos = i % 6;
        }
    };
    return i;
}

// pt1
const program = readList(String)[0].split('')
console.log(runAlgo(program));

// p2
const wp2 = 'rvbgyo'
const newProgram = program.sort((x,y) => {
    const a = wp2.indexOf(x);
    const b = wp2.indexOf(y);
    return a-b;
});

console.log(runAlgo(newProgram));
