/* 
Escreva um programa que pergunte o salário mensal de um funcionário e o
percentual de aumento concedido pela empresa. Caso o salário seja menor que
R$ 1.500,00, o percentual de aumento deve ser dobrado automaticamente. Exiba o
novo salário do funcionário.
*/

const prompt = require('prompt-sync')()

let salario = prompt('Insira o salário do funcionário: ')
let aumento = prompt('Insira o percentual de aumento: ')

if (salario < 1500) {
    salario = salario + salario * aumento / 100
    console.log(salario)
} else {
    salario = salario + salario * aumento / 100
    console.log(salario)
}