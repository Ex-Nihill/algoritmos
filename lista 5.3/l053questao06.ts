let elev: number;
let base: number;
let conta: number = 1;

console.log("diga o numero de base");
base = 7;
console.log("diga o numero expoente");
elev = 8;


for(let i =1; i<= elev; i++){
conta = conta * base;

}
console.log(`${base}^${elev}=${conta}`);