let a :number[] = [];
let b : number[] = []

console.log("digite 5 numeros diferente");
a.push(5);
a.push(4);
a.push(16);
a.push(532);
a.push(94);

for(let i :number = 0; i < a.length; i++){

b[i] = a[i] * a[i];

console.log(`${a[i]}^2 = ${b[i]} `);

}