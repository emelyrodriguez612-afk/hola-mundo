const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const anioActual = 2026;

rl.question("Ingrese su nombre: ", function(nombre) {
  rl.question("Ingrese su año de nacimiento: ", function(anioNacimiento) {
    
    let edad = anioActual - parseInt(anioNacimiento);

    console.log("Hola " + nombre + ", tu edad es: " + edad + " años de edad.");
    
    rl.close();
  });
}); 