// solicitamos al usuario una cantidad de minutos
let minutos = prompt("ingresa una cantidad de minutos: ");
// realizamos el cálculo de horas y minutos restantes
minutosrestantes = minutos % 60;
horas = (minutos - minutosrestantes) / 60;
// mostramos el resultado
alert(minutos + " minutos son: " + horas + " horas y " + minutosrestantes + " minutos");