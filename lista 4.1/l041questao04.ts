let num : number;

console.log("manda um numero aí");
num = 5;

if( num %4 == 0 && num %5 == 0){

console.log(`O numero ${num} é divisivel por 4 e 5`);

}else if(num %4 == 0){

console.log(`O numero ${num} é divisivel por 4 e não por 5 `);

}else if(num %5 == 0){

console.log(`O numero ${num} é divisivel por 5 e não por 4 `);

}else {

console.log(`O numero ${num} não é divisivel por 4 e 5`);

}
