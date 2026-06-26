let num1: number;
let elev: number;
let cont: number;
let calc: number;


cont =1;
calc = 1;
console.log("diga o numero de base");
num1 = 3;
console.log("diga o numero expoente");
elev = 5;


do{
    calc = calc * num1;
cont++;
console.log(calc);

}while(cont <= elev);

console.log(`${num1}^${elev}=${calc}`);
