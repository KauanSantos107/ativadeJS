const readline = require('readline-sync');

const dia = readline.question("Digite o dia da semana: ")

switch (dia) {
    case "Segunda":
    case "Terca":
    case "Quarta":
    case "Quinta":
    case "Sexta":
        console.log(`Dia informado: ${dia} = Dia da semana!`)
        break
    case "Sabado":
    case "Domingo":
        console.log(`Dia informado: ${dia} = Final de semana!`)
        break  
    
    default:
        console.log("Dia Inválido")
} 