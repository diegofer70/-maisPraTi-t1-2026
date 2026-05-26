/* 
Uma pizzaria cobra por tamanho e tipo de borda. Faça um programa que leia o
tamanho da pizza (P, M ou G) e o tipo de borda (tradicional ou recheada) usando
switch case. Os preços base são: P = R$ 25,00, M = R$ 35,00, G = R$ 45,00. A borda
recheada acrescenta R$ 8,00 em qualquer tamanho. Exiba o valor total do pedido.
*/

const prompt = require('prompt-sync')()

let tamanho = prompt('Insira o tamanho da pizza (P, M ou G): ')
let borda = prompt('Insira o tipo de borda (tradicional ou recheada): ')

switch (tamanho) {
    case 'P':
        if (borda == 'tradicional') {
            console.log(25)
        } else {
            console.log(33)
        }
        break
    case 'M':
        if (borda == 'tradicional') {
            console.log(35)
        } else {
            console.log(43)
        }
        break
    case 'G':
        if (borda == 'tradicional') {
            console.log(45)
        } else {
            console.log(53)
        }
        break
}