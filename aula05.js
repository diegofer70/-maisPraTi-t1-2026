// enquanto meu numero nao for 10, somente um a ele.

// let meuNumero = 0

// while(meuNumero < 10) {
//     console.log(meuNumero = meuNumero + 1);
// }

// let contador = 0

// while(contador <= 5) {
//     console.log(`O número é: ${contador}`);
//     contador++
    
// }

/*
    Somem os números de 1 até 10
*/

// let contador = 0
// let soma = 0

// while(contador <= 10) {
//     soma = soma + contador
//     contador++
// }

// console.log(soma);


/* Solicitem ao usuário um número e mostrem a tabuada deste número

Exemplo:

Informe um número: 10

1 x 10 = 10
2 x número = x

*/

// const prompt = require('prompt-sync')

// let valor = number(prompt('Informe um número'))

// solicite ao usuario que digite um valor , quando ele 0. some todos os valores digitados por ele

let valor = 0;
let soma = 0;

while (valor !== 0) {
    valor = parseFloat(prompt('Informe um número: '));
    if (valor !==0) {
        soma += valor;
    }
}

console.log("A soma dos valores é:", soma);

