let nombre = prompt ("ingrese su nombre ")
let edad = prompt ("ingrese su edad")

edad = Number(edad);
isNaN(edad)

if (isNaN(edad)) {
    console.error("por favor ingrese un numero");
}

else if (edad < 18) {
    alert("hola " + nombre  + " eres menor de edad. ¡Sigue aprendiendo y disfrutando del código");
}

else {
    alert("Hola " + nombre  + " eres mayor de edad. ¡Prepárate para grandes oportunidades en el mundo de la programación!");
}

 