export {};

function calcularEdad(fechaNacimiento: Date): string {
    const hoy: Date = new Date();
    let edad: number = hoy.getFullYear() - fechaNacimiento.getFullYear();
    const mes: number = hoy.getMonth() - fechaNacimiento.getMonth();

    if (mes < 0 || (mes === 0 && hoy.getDate() < fechaNacimiento.getDate())) {
        edad--;
    }
    return `${edad} años`;
}

console.log(calcularEdad(new Date(2002, 1, 15))); // Ejemplo de uso