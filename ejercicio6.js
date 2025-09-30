//Ejercicio 6. Usa un bucle para mostrar en consola los números del 1 al 100, pero: 
// • Si el número es múltiplo de 3, muestra "Fizz". 
// • Si es múltiplo de 5, muestra "Buzz". 
// • Si es múltiplo de ambos, muestra "FizzBuzz". 
// • Si no, muestra el número.

for (let i = 0; i < 101; i++) {

    if (i%3 == 0 && i%5 == 0) {
        console.log(i + " FizzBuzz");
    } else if (i%5 == 0) {
        console.log(i + " Fizz");
    } else if (i%3 == 0) {
        console.log(i + " Buzz");
    }
}