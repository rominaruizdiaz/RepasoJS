// Ejercicio 9. Simula un sistema que le pida al usuario una contraseña hasta que la adivine. 
// Crea una función y utiliza la estructura do-while. 

let contrasena = "hola"; 
let respuesta = "";
function adivinarContraseña(){
    do {
        respuesta = window.prompt("Introduce la contraseña: ", "");

    } while (contrasena != respuesta);
}

adivinarContraseña();