"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function calcularEdad(fechaNacimiento) {
    var hoy = new Date();
    var edad = hoy.getFullYear() - fechaNacimiento.getFullYear();
    var mes = hoy.getMonth() - fechaNacimiento.getMonth();
    if (mes < 0 || (mes === 0 && hoy.getDate() < fechaNacimiento.getDate())) {
        edad--;
    }
    return "".concat(edad, " a\u00F1os");
}
console.log(calcularEdad(new Date(2002, 1, 15))); // Ejemplo de uso
