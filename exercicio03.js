const readline = require('readline-sync');

const usuario = readline.question('Nome de perfil: ');

if (usuario != "") {
    console.log(`Sucesso! Bem vindo, ${usuario}`)
} else{
    console.log(`Nome não informado! O preenchimento do campo é obrigatório.`)
}