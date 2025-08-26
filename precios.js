let precios = [30, 52, 35, 1, 12, -3];
let masBarato = Math.min(...precios);
let masCaro = Math.max(...precios);

console.log(`Lista de precios: ${precios.join(", ")}`);
console.log(`Más barato: ${masBarato}`);
console.log(`Más caro: ${masCaro}`);