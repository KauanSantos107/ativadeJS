const readline = require('readline-sync');

const ano = readline.question("Em qual ano deseja saber se é bissexto?: ")

if ((ano % 4 === 0 && ano % 100 !== 0) || (ano % 400 === 0)) {
    console.log("Ano Bissexto")
} else {
    console.log("Não é ano bissexto")
}