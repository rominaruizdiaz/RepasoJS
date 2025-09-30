// Ejercicio 4. Escriba un ciclo que haga siete llamadas a console.log para generar 
// el siguiente triángulo:

let almoadilla = "";

for (let i = 0; i < 8; i++) {
    console.log(almoadilla + "#")
    almoadilla = almoadilla + "#";
}