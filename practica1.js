// Pide un dato al usuario
let nombre = prompt("¿Cómo te llamas?");

// Verifica si el usuario escribió algo y lo saluda
if (nombre) {
    console.log(`¡Hola, ${nombre}! Bienvenido a JavaScript.`);
    alert(`¡Hola, ${nombre}!`);
} else {
    console.log("Hola, desconocido.");
}