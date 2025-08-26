const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Ingresa un número: ", (input) => {
    let num = parseFloat(input);
    console.log(`Cuadrado: ${num * num}`);
    console.log(`Raíz cuadrada: ${Math.sqrt(num)}`);
    rl.close();
});