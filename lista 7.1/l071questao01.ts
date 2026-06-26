let pessoas: string[] = [];
let profissoes: string[] = [];


console.log("digite o nome dos 5 profissionais");
pessoas.push("Tariq");
pessoas.push("Breno");
pessoas.push("Alexandre");
pessoas.push("Ilya");
pessoas.push("Danilo");

console.log("digite a profissão dos 5");
profissoes.push("Barista");
profissoes.push("Zoologista");
profissoes.push("Musico");
profissoes.push("Anfitrião");
profissoes.push("Ferreiro");

for(let i: number = 0; i < pessoas.length; i++){

console.log(`${pessoas[i]} é ${profissoes[i]}`);

}
