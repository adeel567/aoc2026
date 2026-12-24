import { readList } from "../utils";

const d = readList(String).map(x => x.split(''));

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

const step: Record<string, [number, number]> = {
    U: [-1, 0],
    D: [1, 0],
    L: [0, -1],
    R: [0, 1],
};

const openCount = d.flat().filter(c => c !== '#').length;

// Follow the wire leaving (i, j) until it reaches a free cell
function otherEnd(i: number, j: number, dir: string) {
    let from = opposite[dir];
    let length = 0;
    i += step[dir][0];
    j += step[dir][1];

    while (d[i][j] !== '.') {
        const out = connectors[d[i][j]].find(x => x !== from)!;
        i += step[out][0];
        j += step[out][1];
        from = opposite[out];
        length++;
    }

    return { i, j, length };
}

let madeChange = true;

while (madeChange) {
    madeChange = false;

    for (let i = 0; i < d.length; i++) {
        for (let j = 0; j < d[i].length; j++) {
            if (d[i][j] !== '.') continue;

            const required: string[] = [];
            const optional: string[] = [];

            for (const [dir, [di, dj]] of Object.entries(step)) {
                const neighbour = d[i + di]?.[j + dj];

                if (neighbour === undefined || neighbour === '#') continue;

                if (neighbour === '.') {
                    optional.push(dir);
                } else if (connectors[neighbour].includes(opposite[dir])) {
                    required.push(dir);
                }
            }

            // Don't join a path to its own other end too early
            if (required.length === 1) {
                const end = otherEnd(i, j, required[0]);

                if (end.length + 2 < openCount) {
                    const k = optional.findIndex(dir =>
                        i + step[dir][0] === end.i && j + step[dir][1] === end.j);
                    if (k !== -1) optional.splice(k, 1);
                }
            }

            let connections: string[] | undefined;

            if (required.length === 2) {
                connections = required;
            } else if (required.length + optional.length === 2) {
                connections = [...required, ...optional];
            }

            if (connections) {
                const shape = shapes[connections.sort().join(',')];

                if (shape) {
                    d[i][j] = shape;
                    madeChange = true;
                }
            }
        }
    }
}

const printTimes: Record<string, number> = {
    '|': 2,
    '-': 3,
    'F': 5,
    '7': 7,
    'L': 11,
    'J': 13,
};

let total = 0;

for (let i = 0; i < d.length; i++) {
    for (let j = 0; j < d[i].length; j++) {
        const baseTime = printTimes[d[i][j]];

        if (baseTime !== undefined) {
            total += baseTime * (1 + i + j * 1000);
        }
    }
}

console.log(d.map(row => row.join('')).join('\n'));
console.log();
console.log('unsolved:', d.flat().filter(c => c === '.').length);
console.log(total);