let massa : number;
let numb : number;
let gravidade: number;

console.log("diga a sua massa");
 massa = 77.7;

 console.log("Menu");
console.log("/ Codigo - Opção /");
console.log("/   1    - Mercurio /");
console.log("/   2    - Venus /");
console.log("/   3    - Marte /");
console.log("/   4    - Jupiter /");
console.log("/   5    - Saturno /");
console.log("/   6    - Urano /");
numb = 3;

switch(numb){
case 1 :
    gravidade = massa * 0,37;
console.log( `seu peso em Mercurio é ${gravidade}`);
break;
case 2 :
 gravidade = massa * 0,88;
console.log( `seu peso em Venus é ${gravidade}`);
break;
case 3 :
 gravidade = massa * 0,38;
console.log( `seu peso em Marte é ${gravidade}`);
break;
case 4 :
 gravidade = massa * 2,64;
console.log( `seu peso em Jupiter é ${gravidade}`);
break;
case 5 :
 gravidade = massa * 1,15;
console.log( `seu peso em Saturno é ${gravidade}`);
break;
case 6 :
 gravidade = massa * 1,17;
console.log( `seu peso em Urano é ${gravidade}`);
break;

default:
    console.log("Para de ser mongol");
    break;
}