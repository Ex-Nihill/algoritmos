let num : number;

console.log("Menu");
console.log("/ Codigo - Opção /");
console.log("/   1    - Incluir /");
console.log("/   2    - Alterar /");
console.log("/   3    - Excluir /");
console.log("/   4    - Pesquisar /");
console.log("/   5    - Sair /");

num = 0;

switch(num){
case 1 :
console.log( "vc vai incluir um arquivo");
break;
case 2 :
console.log( "vc vai alterar um arquivo");
break;
case 3 :
console.log( "vc vai excluir um arquivo");
break;
case 4 :
console.log( "vc vai pesqisar um arquivo");
break;
case 5 :
console.log( "vc vai sair do arquivo");
break;

default:
    console.log("Para de ser mongol");
    break;
}
