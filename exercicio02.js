const readline = require('readline-sync');

const usuario = readline.question('Nome: ');
const senha = readline.question('Senha: ');

const usuarioValido = "admin"
const senhaValida = "1234"

if (usuario === usuarioValido && senha === senhaValida) {
    console.log(`[SISTEMA] Acesso liberado! Bem-vindo ao painel.`)
} else {
    console.log(`Acesso Negado!`)
}