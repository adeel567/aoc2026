import { readList } from "../shared";

const data = readList(String);

function runAlgo(row: string): number {
    const r = row.split('');

    for (let size = 1; size <= r.length; size++) {
        const lookup: Record<number, string> = {};
        let found = true;
        for (let i = 0; i < r.length; i++) {
            const mi = i % size;
            const char = r[i];

            if (char === '?') {
                continue;
            }

            if (!(mi in lookup)) {
                lookup[mi] = char;
            }
            else if (lookup[mi] != char) {
                found = false;
                break;
            }
        }
        if (found) {
            return size;
        }
    }
    return r.length
}


console.log(data.map(runAlgo).reduce((s,x) => {return s+x}));
console.log(runAlgo(data.join('')));
