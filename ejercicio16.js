// Ejercicio 16. Crea un objeto llamado persona que tenga las siguientes propiedades: 
// • nombre (string) 
// • edad (número) 
// • profesion (string) 
// Agrega un método llamado presentarse que muestre por consola un mensaje
// como: "Hola, mi nombre es [nombre], tengo [edad] años y soy [profesion].
// Crea una instancia del objeto persona y llama al método presentarse. 
// Use this para acceder a las propiedades del objeto:

let persona = {
    nombre: "Valentina",
    edad: 12,
    profesion: "Desarrolladora",
    presentarse: function(){
        console.log("Hola mi nombre es " + this.nombre + ", tengo " + this.edad + " años y soy " + this.profesion);
    }
}

persona.presentarse();