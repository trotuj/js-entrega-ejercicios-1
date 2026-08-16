const campoLongitud = document.getElementById("longitud");
const botonGenerar = document.getElementById("generar");
const resultado = document.getElementById("contrasena");
const error = document.getElementById("error");

const caracteres = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%&*";

botonGenerar.addEventListener("click", function () {
    const longitud = Number(campoLongitud.value);

    if (campoLongitud.value === "" || longitud < 4) {
        error.textContent = "La longitud debe ser mayor o igual a 4.";
        resultado.textContent = "";
        return;
    }

    error.textContent = "";

    let contrasena = "";

    for (let i = 0; i < longitud; i++) {
        const posicion = Math.floor(Math.random() * caracteres.length);
        contrasena = contrasena + caracteres[posicion];
    }

    resultado.textContent = "Contraseña: " + contrasena;
});
