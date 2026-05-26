/* 
Crie um programa de caixa eletrônico simplificado. O usuário informa o valor que
deseja sacar (múltiplo de 10). O programa deve calcular e exibir a menor
quantidade possível de cédulas de R$ 100, R$ 50, R$ 20 e R$ 10 necessárias para
compor o saque.
*/

const prompt = require('prompt-sync')()

let valor = prompt('Insira o valor que deseja sacar: ')

if (valor % 10 != 0) {
    console.log('O valor deve ser multiplo de 10')
} else {
    let cedula100 = Math.floor(valor / 100)
    let cedula50 = Math.floor((valor - cedula100 * 100) / 50)
    let cedula20 = Math.floor((valor - cedula100 * 100 - cedula50 * 50) / 20)
    let cedula10 = Math.floor((valor - cedula100 * 100 - cedula50 * 50 - cedula20 * 20) / 10)

    console.log(`Sera entregue ${cedula100} cedula(s) de R$ 100,00, ${cedula50} cedula(s) de R$ 50,00, ${cedula20} cedula(s) de R$ 20,00 e ${cedula10} cedula(s) de R$ 10,00`)
}