class COISA {
nome: string;
idade: number;

constructor(nome: string, idade: number){

    this.nome = nome;
    this.idade= idade;
}

apresentar(): void{

console.log(`olá, o nome da coisa é ${this.nome} e tem ${this.idade} anos`);

}
}

let pessoa1 = new COISA ("Miguel", 21);
pessoa1.apresentar();