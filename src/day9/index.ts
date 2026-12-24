
import { readList } from "../utils";


const connectors: Record<string, string[]> = {
    '|': ['U', 'D'],
    '-': ['L', 'R'],
    'F': ['D', 'R'],
    '7': ['D', 'L'],
    'L': ['U', 'R'],
    'J': ['U', 'L'],
};

const shapes: Record<string, string> = {
    'D,R': 'F',
    'D,L': '7',
    'R,U': 'L',
    'L,U': 'J',
    'L,R': '-',
    'D,U': '|',
};

const opposite: Record<string, string> = {
    U: 'D',
    D: 'U',
    L: 'R',
    R: 'L',
};

const neighbours: Record<string, [number,number]> = {
    'U': [-1, 0],
    'D': [+1, 0],
    'L': [0, -1],
    'R': [0, +1],
}

function runAlgo(d: string[][], part2: boolean = false): string[][] {
    let madeChange = true;

    while (madeChange) {
        madeChange = false;

        for (let i = 0; i < d.length; i++) {
            for (let j = 0; j < d[i].length; j++) {

                if (d[i][j] !== '.') continue;

                let required: string[] = [];
                let optional: string[] = [];

                for (const [dir, [ni, nj]] of Object.entries(neighbours)) {
                    const neighbour = d?.[i + ni]?.[j + nj];

                    if (neighbour === undefined || neighbour === '#') continue;

                    if (neighbour === '.') {
                        optional.push(dir);
                    } else if (connectors[neighbour]?.includes(opposite[dir])) {
                        required.push(dir);
                    }
                }

                let connections: string[] | undefined;

                // I did NOT come up with the idea for this myself, FML.
                // Had to be explained via a Reddit post, otherwisw was trying backtracking.
                if (part2) {
                    if (required.length == 1) {
                        const outgoingDirection = required[0];
                        const [di, dj] = neighbours[outgoingDirection];
                        let ii = i + di;
                        let jj = j + dj;
                        let current = d[ii][jj];
                        let inDir = opposite[outgoingDirection];

                        while (current !== '.') {
                            const remainingDir = connectors[current].find(x => x !== inDir)!;
                            const [di, dj] = neighbours[remainingDir];
                            ii += di;
                            jj += dj;
                            current = d[ii][jj];
                            inDir = opposite[remainingDir];
                        };


                        optional = optional.filter(dir => {
                            const [di, dj] = neighbours[dir];
                            return (!(i + di === ii && j + dj === jj));
                        });
                    }
                }

                if (required.length === 2) {
                    connections = required;
                } else if (required.length + optional.length === 2) {
                    connections = [...required, ...optional];
                }

                if (connections) {
                    const key = connections.sort().join(',');
                    const shape = shapes[key];

                    if (shape) {
                        d[i][j] = shape;
                        madeChange = true;
                    }
                }
            }
        }
    }
    return d;
}

const printTimes: Record<string, number> = {
    '|': 2,
    '-': 3,
    'F': 5,
    '7': 7,
    'L': 11,
    'J': 13,
};


function calcTotal(d: string[][]): number {
    let total = 0;

    for (let i = 0; i < d.length; i++) {
        for (let j = 0; j < d[i].length; j++) {
            const baseTime = printTimes[d[i][j]];

            if (baseTime !== undefined) {
                const positionFactor = 1 + i + j * 1000;
                total += baseTime * positionFactor;
            }
        }
    }
    return total;
}

// console.log(d.map(row => row.join('')).join('\n'));

let data = readList(String).map(x => x.split(''));
const pt1 = runAlgo(data,false);
console.log(calcTotal(pt1));

data = readList(String).map(x => x.split(''));
const pt2 = runAlgo(data,true);
console.log(calcTotal(pt2));
