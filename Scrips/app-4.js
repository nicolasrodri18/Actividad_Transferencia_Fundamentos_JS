// Solicitamos al usuario los kilometros recorridos y los litros consumidos
let kilometros = prompt("ingresa los kilometros recorridos: ");
let litros = prompt("ingresa los litros de gasolina consumidos: ");
// Calculamos el consumo de gasolina por kilometro
let consumo = litros / kilometros;
// Mostramos el resultado
alert("Los litro consumidos por el vehículo son: " + consumo + " l/km");