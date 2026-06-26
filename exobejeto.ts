let pessoa: {nome : string; idade: number; ativo: boolean} = {
    nome: "",
    idade: 0,
    ativo: false
}
let ver: string;

console.log("Digite o nome do usuario");
pessoa.nome = "Miguel";
console.log("Digite a idade do usuario");
pessoa.idade = 21;
console.log("Este usuario ainda é ativo? \n(y/n)");
ver = "v";

if(ver == "y"){

pessoa.ativo= true;

}else if(ver == "n"){

pessoa.ativo = false

}else{

console.log(`${ver} não está no padrão estabelecido, responda y ou n`);
}

if(pessoa.ativo){

console.log(`Nome: ${pessoa.nome} \nIdade: ${pessoa.idade} \nPessoa em atividade. `)

}else{

console.log(`Nome: ${pessoa.nome} \nIdade: ${pessoa.idade} \nPessoa desligada do programa. `)

} 