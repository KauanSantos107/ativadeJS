const readline = require('readline-sync');

const limiteVia = readline.question("Digite o limite da via (km/h): ")
const velocityVeiculo = readline.question("Digite a velocidade medida (km/h): ")
const limiteVia20 = limiteVia * 1.20

if (velocityVeiculo <= limiteVia) {
    console.log(`Velocidade do veículo dentro do limite.`)
} else if (velocityVeiculo > limiteVia && velocityVeiculo <= limiteVia20) {
    console.log(`Infração Leve: Multa de R$ 130`)
} else if (velocityVeiculo > limiteVia20){
    console.log(`Infração Grave: Multa de R$ 300 + Pontos na CNH`)
}


