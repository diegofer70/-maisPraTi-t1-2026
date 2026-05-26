/* 
Faça um programa que funcione como uma calculadora básica. Leia dois
números e uma operação desejada (+, -, *, /). Usando switch case, realize a
operação correspondente e exiba o resultado. Trate o caso de divisão por zero e
de operação inválida.
*/

const prompt = require('prompt-sync')()

let primeiroNumero = prompt('Insira o primeiro número: ')
let segundoNumero = prompt('Insira o segundo número: ')
let operacao = prompt('Insira a operação desejada: ')

switch (operacao) {
    case '+':
        console.log(primeiroNumero + segundoNumero)
        break
    case '-':
        console.log(primeiroNumero - segundoNumero)
        break
    case '*':
        console.log(primeiroNumero * segundoNumero)
        break
    case '/':
        if (segundoNumero == 0) {
            console.log('Divisão por zero')
        } else {
            console.log(primeiroNumero / segundoNumero)
        }
        break
    default:
        console.log('Operação inválida')
        break
}