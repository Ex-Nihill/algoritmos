let a :number[] = [];
let calc =0;

console.log("digite 5 numeros diferente");
a.push(5);
a.push(4);
a.push(16);
a.push(532);
a.push(94);

for(let i :number = 0; i < a.length; i++){
if(a[i] % 2 == 1){
calc = calc + a[i];
}
}

console.log(calc);