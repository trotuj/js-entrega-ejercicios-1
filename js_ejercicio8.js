const campoTexto = document.getElementById("texto");
const contadorPalabras = document.getElementById("palabras");
const contadorCaracteres = document.getElementById("caracteres");

campoTexto.addEventListener("input", function () {
    const texto = campoTexto.value;

    const textoParaPalabras = texto.replaceAll("\n", " ");
    const partes = textoParaPalabras.split(" ");
    let palabras = 0;

    for (let i = 0; i < partes.length; i++) {
        if (partes[i].trim() !== "") {
            palabras = palabras + 1;
        }
    }

    const textoSinEspacios = texto.replaceAll(" ", "").replaceAll("\n", "");
    const caracteres = textoSinEspacios.length;

    contadorPalabras.textContent = "Palabras: " + palabras;
    contadorCaracteres.textContent = "Caracteres: " + caracteres;
});
