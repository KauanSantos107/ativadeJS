const readline = require('readline-sync');

const saldoDisponivel = readline.question("Digite seu saldo disponível: ")
const valorPix = readline.question("Digite o valor do Pix: ")


if (valorPix <= 0) {
    console.log("Erro: Valor inválido para transferência")
} else if (valorPix > saldoDisponivel) {
    console.log("Erro: Saldo insuficiente")
} else{
    const restante = saldoDisponivel - valorPix;
    console.log(`Pix realizado! Saldo restante: R$ ${restante}`)
}
