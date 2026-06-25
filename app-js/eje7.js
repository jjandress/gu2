alert("7° Cálculo del importe de una compra. Nota: El precio debe ingresarse como un número entero (sin decimales).")

let arts = parseInt(prompt("Ingrese precio del artículo"));
let cant = parseInt(prompt("¿Cuantas unidades compra el cliente?"));

total = arts * cant

document.write("El importe a pagar por el cliente es: " + total);