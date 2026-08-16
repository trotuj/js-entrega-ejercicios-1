const numero1 = document.getElementById("numero1");
const numero2 = document.getElementById("numero2");
const resultado = document.getElementById("resultado");
const error = document.getElementById("error");

function obtenerNumeros() {
    if (numero1.value === "" || numero2.value === "") {
        error.textContent = "Debes introducir los dos números.";
        return null;
    }

    error.textContent = "";

    return {
        primero: Number(numero1.value),
        segundo: Number(numero2.value)
    };
}

document.getElementById("sumar").addEventListener("click", function () {
    const numeros = obtenerNumeros();

    if (numeros !== null) {
        resultado.textContent = "Resultado: " + (numeros.primero + numeros.segundo);
    }
});

document.getElementById("restar").addEventListener("click", function () {
    const numeros = obtenerNumeros();

    if (numeros !== null) {
        resultado.textContent = "Resultado: " + (numeros.primero - numeros.segundo);
    }
});

document.getElementById("multiplicar").addEventListener("click", function () {
    const numeros = obtenerNumeros();

    if (numeros !== null) {
        resultado.textContent = "Resultado: " + (numeros.primero * numeros.segundo);
    }
});

document.getElementById("dividir").addEventListener("click", function () {
    const numeros = obtenerNumeros();

    if (numeros !== null) {
        if (numeros.segundo === 0) {
            error.textContent = "No se puede dividir entre cero.";
        } else {
            error.textContent = "";
            resultado.textContent = "Resultado: " + (numeros.primero / numeros.segundo);
        }
    }
});
