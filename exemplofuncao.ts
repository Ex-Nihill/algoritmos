let num: number= 20;
function test(): void{

    let num2: number= 8;
    let resut: number= num + num2;
    console.log(`dá ${resut}`);
}

function other(){

let num2:number= 45;
let result:number= num+ num2;
return result
}

let resOther: number = other();

function test2(x: number): void{

console.log(`Argumento: ${x}`);

}
test();
other();
test2(resOther);