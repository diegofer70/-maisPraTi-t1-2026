/* 
Uma loja oferece desconto progressivo conforme o valor da compra. Faça um
programa que leia o valor total de uma compra e aplique as seguintes regras:
compras abaixo de R$ 100,00 não têm desconto; compras entre R$ 100,00 e R$
299,99 recebem 10% de desconto; compras entre R$ 300,00 e R$ 499,99 recebem
15% de desconto; compras acima de R$ 500,00 recebem 20% de desconto. Exiba o
valor original, o desconto aplicado e o valor final a pagar.
*/

const prompt = require('prompt-sync')()

let compra = prompt('Insira o valor da compra: ')

if (compra < 100) {
    console.log(compra)
} else if (compra >= 100 && compra < 300) {
    compra = compra - compra * 10 / 100
    console.log(compra)
} else if (compra >= 300 && compra < 500) {
    compra = compra - compra * 15 / 100
    console.log(compra)
} else {
    compra = compra - compra * 20 / 100
    console.log(compra)
}