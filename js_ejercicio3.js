const campoTexto = document.getElementById("texto");
const botonAgregar = document.getElementById("agregar");
const lista = document.getElementById("lista");

botonAgregar.addEventListener("click", function () {
    const texto = campoTexto.value.trim();

    if (texto === "") {
        alert("Escribe un texto antes de agregarlo.");
        return;
    }

    const elemento = document.createElement("li");
    const textoElemento = document.createElement("span");
    const botonEliminar = document.createElement("button");

    textoElemento.textContent = texto + " ";
    botonEliminar.textContent = "Eliminar";

    botonEliminar.addEventListener("click", function () {
        elemento.remove();
    });

    elemento.appendChild(textoElemento);
    elemento.appendChild(botonEliminar);
    lista.appendChild(elemento);

    campoTexto.value = "";
});
