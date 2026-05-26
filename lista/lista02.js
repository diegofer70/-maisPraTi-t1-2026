/* 
Crie um programa que pergunte o ano de nascimento de uma pessoa e calcule
sua idade. Com base na idade, exiba se ela é criança (até 12 anos), adolescente
(de 13 a 17 anos), adulta (de 18 a 59 anos) ou idosa (60 anos ou mais).
*/

const prompt = require('prompt-sync')()

let anoNascimento = prompt('Insira o ano de nascimento: ')

let idade = 2022 - anoNascimento

if (idade <= 12) {
    console.log('Criança')
} else if (idade <= 17) {
    console.log('Adolescente')
} else if (idade <= 59) {
    console.log('Adulto')
} else {
    console.log('Idoso')
}