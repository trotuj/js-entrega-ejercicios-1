const campoBusqueda = document.getElementById("busqueda");
const elementos = document.querySelectorAll("#lista li");

campoBusqueda.addEventListener("input", function () {
    const textoBuscado = campoBusqueda.value.toLowerCase();

    for (let i = 0; i < elementos.length; i++) {
        const textoElemento = elementos[i].textContent.toLowerCase();

        if (textoElemento.includes(textoBuscado)) {
            elementos[i].style.display = "list-item";
        } else {
            elementos[i].style.display = "none";
        }
    }
});
