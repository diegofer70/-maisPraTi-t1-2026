/* 
Crie um programa que leia o número do mês (1 a 12) e, usando switch case, exiba
o nome do mês correspondente e quantos dias ele possui. Para fevereiro,
pergunte ao usuário se o ano é bissexto e ajuste a quantidade de dias para 29
caso seja.
*/

const prompt = require('prompt-sync')()

let mes = prompt('Insira o número do mês: ')

switch (mes) {
    case '1':
        console.log('Janeiro')
        console.log('31 dias')
        break
    case '2':
        let ano = prompt('Insira o ano: ')
        if (ano % 4 == 0) {
            console.log('Fevereiro')
            console.log('29 dias')
        } else {
            console.log('Fevereiro')
            console.log('28 dias')
        }
        break
    case '3':
        console.log('Março')
        console.log('31 dias')
        break
    case '4':
        console.log('Abril')
        console.log('30 dias')
        break
    case '5':
        console.log('Maio')
        console.log('31 dias')
        break
    case '6':
        console.log('Junho')
        console.log('30 dias')
        break
    case '7':
        console.log('Julho')
        console.log('31 dias')
        break
    case '8':
        console.log('Agosto')
        console.log('31 dias')
        break
    case '9':
        console.log('Setembro')
        console.log('30 dias')
        break
    case '10':
        console.log('Outubro')
        console.log('31 dias')
        break
    case '11':
        console.log('Novembro')
        console.log('30 dias')
        break
    case '12':
        console.log('Dezembro')
        console.log('31 dias')
        break
}