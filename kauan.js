const readline = require('readline-sync');

const nomeAluno = readline.question('Nome: ');


if (nomeAluno === "Kauan") {
    console.log(`Estudante: ${nomeAluno}, lindo`);
}  else if (nomeAluno === "Gabriel") {
    console.log(`Estudante: ${nomeAluno}, é ok`);
} else {
    console.log(`Estudante: ${nomeAluno}, é estranho`)
}