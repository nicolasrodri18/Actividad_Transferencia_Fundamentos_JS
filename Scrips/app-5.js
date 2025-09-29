// Solicitamos al usuario la distancia y la velocidad
let distancia = prompt("ingresa la distancia en kilometros: ");
let velocidad = prompt("ingresa la velocidad en km/h: ");
// Calculamos el tiempo del viaje
let tiempo = distancia / velocidad;
// Mostramos el resultado
alert("El tiempo estimado del viaje es: " + tiempo + " horas");