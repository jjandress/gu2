alert("3° Ingreso de usuario y correo electrónico")

let nombre1 = prompt("Ingrese su nombre");
let correo1 = prompt("Ingrese su email");

nombre1 = nombre1.charAt(0).toUpperCase() + nombre1.slice(1).toLowerCase();

document.write("Nombre: " + nombre1 + "<br>");
document.write("Email: " + correo1 + "<br>");