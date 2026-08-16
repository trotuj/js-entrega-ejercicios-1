let clics = 0;

const boton = document.getElementById("contar");
const contador = document.getElementById("contador");

boton.addEventListener("click", function () {
    clics = clics + 1;
    contador.textContent = "Clics: " + clics;
});
