// Ejercicio 10. Pide un array de números con prompt. Crea una función que reciba un array 
// de números y devuelva la suma de los pares. Para pedir al usuario un array puedes utilizar 
// lo siguiente:

let input = prompt("introduce numeros separados por comas: ",);
let array_num = input.split(',');
let suma = 0;

if (array_num.some(isNaN)) {
    alert("Error: Debes ingresar solo numeros separados por comas.");
}

function sumarPares(array) {
    array.forEach(element => {
        if (parseInt(element)%2 == 0) {
                suma = suma + parseInt(element);
            }
    });
    console.log("La suma de los pares es: " + suma);
}

sumarPares(array_num);
