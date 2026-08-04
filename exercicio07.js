const readline = require('readline-sync');

const nota = readline.question('Informe sua nota: ');


if (nota < 0 || nota > 100) {
    console.log(`Nota Inválida`);
} else if (nota >= 90 && nota <= 100) {
    console.log(`Conceito A`);
} else if (nota >= 80 && nota <= 89) {
    console.log(`Conceito B`)
} else if (nota >= 70 && nota <=79){
    console.log(`Conceito C`)
} else if (nota >= 60 && nota <= 69){
    console.log(`Conceito D`)
} else if (nota < 60){
    console.log(`Conceito F`)
}
