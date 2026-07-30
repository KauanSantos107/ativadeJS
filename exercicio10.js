const readline = require('readline-sync');

const primeiroNum = readline.question("Digite o primeiro número: ")
const operacao = readline.question("Digite a operação (+, -, *, /): ")
const segundoNum = Number(readline.question("Digite o segundo número: "))



switch(operacao) {
    case "+":
        const adicao = primeiroNum + segundoNum
        console.log(`${primeiroNum} + ${segundoNum} = ${adicao}`)
        break
    case "-":
        const subtracao = primeiroNum - segundoNum
        console.log(`${primeiroNum} - ${segundoNum} = ${subtracao}`)
        break
    case "*":
        const multiplicacao = primeiroNum * segundoNum
        console.log(`${primeiroNum} x ${segundoNum} = ${multiplicacao}`)
        break
    case "/":
        if (segundoNum === 0) {
            console.log("[ERRO MATEMÁTICO] Impossível dividir por zero!")
        } else {
            const divisao = primeiroNum / segundoNum
            console.log(`${primeiroNum} / ${segundoNum} = ${divisao}`)
            break
        }
}


