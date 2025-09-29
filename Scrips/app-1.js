// solicitamos los datos al usuario
let nomproducto = prompt("¿ingresa el nombre del producto?");
let precio = prompt("¿ingresa el precio del producto?");
let cantidad = prompt("¿ingresa la cantidad del producto?");
// realizamos el cálculo del total a pagar
let total = precio * cantidad;
// mostramos el resultado
alert("El total a pagar por " + cantidad + " unidades de " + nomproducto + " es: "+ total);