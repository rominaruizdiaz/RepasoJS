// Ejercicio 3. Usa la función prompt para que pida al usuario dos números. 
// Después, muestra en la consola todos los números pares que están entre esos 
// dos valores (incluyendo los límites si también son pares).

let num1 = window.prompt("introduce el primer número", );
let num2 = window.prompt("introduce el segundo número", );

do {
    if (num1 < num2 ) {

        if (num1%2 == 0) {
            console.log(num1 + " es par");
        }
        num1++
    } else {
        if (num1%2 == 0) {
            console.log(num1 + " es par");
        }
        num1--
    }
} while (num1 != num2);