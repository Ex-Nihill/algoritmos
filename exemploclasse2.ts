class Coisa{
nome: string;
preco: number;

constructor(nome:string, preco: number){

this.nome= nome;
this.preco= preco;

}

desconto(): number{

    return this.preco*0.5

}

show(): void{

console.log(`${this.nome} custa ${this.preco}`);
console.log(`com descontos fica ${this.desconto()}`);
}
}

let produto = new Coisa("carro", 60000);
produto.show();