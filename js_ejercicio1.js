const boton = document.getElementById("cambiar-color");

boton.addEventListener("click", function () {
    const rojo = Math.floor(Math.random() * 256);
    const verde = Math.floor(Math.random() * 256);
    const azul = Math.floor(Math.random() * 256);

    document.body.style.backgroundColor = "rgb(" + rojo + ", " + verde + ", " + azul + ")";
});
