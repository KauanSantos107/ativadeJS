const readline = require('readline-sync');

const saldoDisponivel = Number(readline.question("Digite seu saldo disponível: "))
const valorPix = Number(readline.question("Digite o valor do Pix: "))


if (valorPix <= 0) {
    console.log("Erro: Valor inválido para transferência")
} if (valorPix > saldoDisponivel) {
    console.log("Erro: Saldo insuficiente")
} else{
    const restante = saldoDisponivel - valorPix;
    console.log(`Pix realizado! Saldo restante: R$ ${restante}`)
}
