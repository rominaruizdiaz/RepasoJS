// Ejercicio 1. Usa la función prompt para que pida al usuario dos números y muestre la suma 
// en consola.
let num1 = window.prompt("introduce el primer número", "0");
let num2 = window.prompt("introduce el segundo número", );
let sum = parseInt(num1) + parseInt(num2);

console.log(`resultado: ${sum}`);

window.alert(`resultado: ${sum}`);


document.getElementById("resultado").innerText = sum;