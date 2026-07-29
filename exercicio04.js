const readline = require('readline-sync');

console.log("=== MENU BANCO ===")
console.log("1 - Ver Saldo")
console.log("2- Fazer Depósito")
console.log("3- Falar com o Atentende")

const opcao = readline.question("Digite a opção desejada: ")

switch (opcao) {
    case "1":
        console.log(`Redirecionando para área de visualização de saldos`);
        break
    case "2":
        console.log(`Redirecionando para a área de depósitos`)
        break
    case "3":
        console.log(`Chamando o atendente para o atendimento`)
        break
}