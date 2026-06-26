class Carro{
marca: string;
modelo: string;
ano: number;

constructor(marca:string, modelo: string, ano:number){

this.marca= marca;
this.modelo= modelo;
this.ano= ano;

}

show(): void{

console.log(` O carro ${this.modelo} da marca ${this.marca} do ano ${this.ano}`);

}
}

let produto = new Carro("chevrolet","impala",1967 );
let produto2 = new Carro("Dodge","Charger R/T",1970 );

produto.show();
produto2.show();