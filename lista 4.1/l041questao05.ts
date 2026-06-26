let num1: number;
let num2: number;
let num3: number;
let num4: number;
let media: number;

console.log("digite a 1º nota");
num1 = 6;
console.log("digite a 2º nota");
num2 = 3;
console.log("digite a 3º nota");
num3 = 4;
console.log("digite a 4º nota");
num4 = 6;

media = (num1 + num2 + num3 + num4) / 4;

if(media >= 5){

console.log(`Sua media é: ${media}, você passou`);

} else{

console.log(`Sua media é: ${media}, você não passou`);

}