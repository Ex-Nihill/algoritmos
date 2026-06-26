let a: number[][]= [
[1,2],
[4,5],
[7,8],
];
let soma :number = 0;

for(let i: number = 0; i < 3; i++){
for(let j: number = 0; j < 2; j++){
    soma += a[i][j];
}
console.log(a[i]);
}
console.log(soma);