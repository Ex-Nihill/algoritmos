let pessoa : {nome: string; idade: number}[]= [

    {nome:" ",idade: 0 },
    {nome:" ",idade: 0 },
    {nome:" ",idade: 0 },
    {nome:" ",idade: 0 },

];

console.log("Digite o nome do 1º usuario");
pessoa[0].nome = "Miguel";
console.log("Digite a idade do 1º usuario");
pessoa[0].idade = 21;

console.log();

console.log("Digite o nome do 2º usuario");
pessoa[1].nome = "Juliana";
console.log("Digite a idade do 2º usuario");
pessoa[1].idade = 18;

console.log();

console.log("Digite o nome do 3º usuario");
pessoa[2].nome = "Miguel";
console.log("Digite a idade do 3º usuario");
pessoa[2].idade = 19;

console.log();

console.log("Digite o nome do 4º usuario");
pessoa[3].nome = "sargento";
console.log("Digite a idade do 4º usuario");
pessoa[3].idade = 18;

console.log(pessoa);