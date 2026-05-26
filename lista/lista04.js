/* 
Crie um programa que leia três números inteiros e exiba o maior deles, sem utilizar
funções prontas como Math.max().
 */

const prompt = require('prompt-sync')()

let primeiroNumero = prompt('Insira o primeiro número: ')
let segundoNumero = prompt('Insira o segundo número: ')
let terceiroNumero = prompt('Insira o terceiro número: ')

if (primeiroNumero > segundoNumero && primeiroNumero > terceiroNumero) {
    console.log(primeiroNumero)
} else if (segundoNumero > primeiroNumero && segundoNumero > terceiroNumero) {
    console.log(segundoNumero)
} else {
    console.log(terceiroNumero)
}