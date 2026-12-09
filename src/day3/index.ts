import { readList } from "../shared";

const input = (readList(String).map((x) => {return x.split('')}));

const lookup = [];
const seen = [];

for (let i = 0; i < input.length; i++) {
    const itm = [];
    for (let j = 0; j < input[i].length; j++) {
        const h = input[i][j];
        if (h === '#') {
            itm.push(j);
        }
    }
    lookup.push(itm);
}

let found = 0;

for (let i = 0; i < lookup.length; i++) {
    for (let j = 0; j < lookup[i].length - 1; j++) {
        for (let k = j+1; k < lookup[i].length; k++) {
            const l1 = lookup[i][j];
            const l2 = lookup[i][k];
            const di = i+l2-l1;

            if (di < input.length) {
                const c = input[di][l1] === '#'
                const d = input[di][l2] === '#'
                if (c && d) {
                    found += 1;
                }
            }
        };
    };
};
console.log(found);

//pt2

const exists = (x: number, y: number) =>
    lookup[y]?.includes(x) ?? false;

for (let i = 0; i < lookup.length; i++) {
    for (let j = 0; j < lookup[i].length; j++) {
        for (let k = i; k < lookup.length; k++) {
            for (let l = 0; l < lookup[k].length; l++) {
                const p1 = { x: lookup[i][j], y: i };
                const p2 = { x: lookup[k][l], y: k };

                if (p2.x <= p1.x) continue;

                const dx = p2.x - p1.x;
                const dy = p2.y - p1.y;

                const p3 = { x: p1.x - dy, y: p1.y + dx };
                const p4 = { x: p2.x - dy, y: p2.y + dx };

                if (exists(p3.x, p3.y) && exists(p4.x, p4.y)) {
                    found++;
                }            
            }
        }
    }
}

console.log(found);