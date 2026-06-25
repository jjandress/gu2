alert("Calculo de sueldo con aumento por antigüedad")

let sueldo_op = parseInt(prompt("Ingrese sueldo del operario"));
let años_op = prompt("Ingrese años de servicio")

ops_a = sueldo_op < 500 && años_op >= 10
ops_b = sueldo_op < 500 && años_op < 10
ops_c = sueldo_op >= 500

if (ops_a) {
    sueldofinal = sueldo_op + sueldo_op*.2;
} else if (ops_b) {
    sueldofinal = sueldo_op + sueldo_op*.05;
} else {
    sueldofinal = sueldo_op;
}

document.write("El sueldo final del operario contando los años de servicios es : " + sueldofinal);