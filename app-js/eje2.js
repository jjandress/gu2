alert("2° Variables: nombre y sueldo")

let minombre = prompt("¿Cuál es tú nombre?");
let misueldo = parseInt(prompt("¿Cuál es tú salario?"));

minombre = minombre.charAt(0).toUpperCase() + minombre.slice(1).toLowerCase();

document.write("Nombre: " + minombre + "<br>");
document.write("Sueldo: " + misueldo + "<br>");