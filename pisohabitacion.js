const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Ingresa el número de la habitación (ejemplo: 25): ", (input) => {
    let hab = parseInt(input);
    let piso = Math.ceil(hab / 10);
    console.log(`La habitación ${hab} está en el piso ${piso}`);
    rl.close();
});
