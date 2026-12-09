import { readList } from "../shared";

const program = readList(String)[0].split('')

const wp = 'roygbv'.split('');

let i = 0;

for (const p of program) {
    let pos = i%6;

    if (wp[pos] == p) {
        i+=6;
        continue;
    }
    while (wp[pos] !== p) {
        i+=1;
        pos = i%6; 
    }
};

console.log(i);
