// Ejercicio 2. Usa la función prompt para que pida al usuario un número y 
// verifique si es par o impar. Muestra el resultado en consola.

let num = window.prompt("introduce un número para saber si es par o impar", );

if (num%2 == 0) {
    console.log(`El número ${num} es par`);
} else {
    console.log(`El número ${num} es impar`);
}