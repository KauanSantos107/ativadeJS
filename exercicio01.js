const readline = require('readline-sync');

const idade = readline.question('Idade: ');
const idadeConvertida = Number(idade)

if (idade < 12) {
    console.log(`Criança`);
} else if (idade > 12 && idade < 17) {
    console.log(`Adolescente`);
} else if (idade >= 18 && idade < 60) {
    console.log(`Adulto`)
} else if (idade >= 60){
    console.log(`Idoso`)
}
