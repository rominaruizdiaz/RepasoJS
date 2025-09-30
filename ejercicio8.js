//Ejercicio 8. Pide una palabra con prompt. Crea una función que reciba esa palabra y 
// devuelva la misma palabra al revés. Para ello debes utilizar las siguientes funciones:
// split(''): este método divide la cadena de texto en un array de caracteres individuales. 
// Si no se le pasa ningún argumento o se le pasa una cadena vacía (''), la cadena se divide 
// entre cada letra. 
// .reverse(): este método invierte el orden de los elementos en un array. El primer 
// elemento se convierte en el último, el segundo en el penúltimo, y así sucesivamente. 
// .join(''): este método une todos los elementos de un array en una sola cadena de texto. 
// El argumento que se le pasa es el separador que se usará entre los elementos. Si se le 
// pasa una cadena vacía (''), los elementos se unen sin ningún carácter de separación.

let palabra = window.prompt("Escribe una palabra: ",);

function invertirPalabra(palabra) {
    let palabraInversa = palabra.split('').reverse().join('');
    console.log(palabraInversa);
}

invertirPalabra(palabra);