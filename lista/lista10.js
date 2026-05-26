/* 
Um estacionamento cobra por faixas de tempo. Faça um programa que leia
quantas horas um veículo ficou estacionado e, usando switch case com
intervalos, calcule o valor a pagar conforme a tabela: 1a hora = R$ 8,00; 2a hora =
R$ 6,00; 3a hora = R$ 4,00; acima de 3 horas = R$ 4,00 pelas primeiras 3 horas mais
R$ 2,00 por hora adicional. Exiba o tempo total e o valor cobrado.
*/

const prompt = require('prompt-sync')()

let horas = prompt('Insira o tempo que o veículo ficou estacionado: ')

switch (horas) {
    case 1:
        console.log(8)
        break
    case 2:
        console.log(6)
        break
    case 3:
        console.log(4)
        break
    default:
        console.log(4 + (horas - 3) * 2)
        break
}