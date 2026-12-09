import { readList } from "../utils";

const input = readList(String);

function addEdge(a: number, b: number) {
    if (!data.has(a)) data.set(a, new Set());
    if (!data.has(b)) data.set(b, new Set());

    data.get(a)!.add(b);
    data.get(b)!.add(a);
}

// Create map of all nodes to their neighbouring nodes.
const data = new Map<number,Set<number>>();
for (const row of input) {
    const [key, values] = row.split("-");
    
    for (const value of values.split(",").map(Number)) {
        addEdge(Number(key), value);
    }
}


// Get rid of nodes that have the fewest neighbours, update the neighbour's also.
function popMins() {
    let minV = Infinity;
    for (const itm of data) {
        const y = itm[1].size;

        if (y < minV) {
            minV = y;
        }
    }

    let minKs = new Set<number>();
    for (const itm of data) {
        const x = Number(itm[0]);
        const y = itm[1].size;

        if (y === minV) {
            minKs.add(x);
        }
    }

    for (const key of minKs) {
        data.delete(key);
    }
    for (const k of data.keys()) {
        const x = Number(k);
        data.set(x, data.get(x)!.difference(minKs) )
    }
}

while (data.size > 1) {
    popMins();
};
console.log(data);
