let segundosTotales = 0;
let intervalo = null;

const temporizador = document.getElementById("temporizador");

function actualizarTemporizador() {
    const horas = Math.floor(segundosTotales / 3600);
    const minutos = Math.floor((segundosTotales % 3600) / 60);
    const segundos = segundosTotales % 60;

    const horasTexto = String(horas).padStart(2, "0");
    const minutosTexto = String(minutos).padStart(2, "0");
    const segundosTexto = String(segundos).padStart(2, "0");

    temporizador.textContent = horasTexto + ":" + minutosTexto + ":" + segundosTexto;
}

document.getElementById("iniciar").addEventListener("click", function () {
    if (intervalo === null) {
        intervalo = setInterval(function () {
            segundosTotales = segundosTotales + 1;
            actualizarTemporizador();
        }, 1000);
    }
});

document.getElementById("pausar").addEventListener("click", function () {
    clearInterval(intervalo);
    intervalo = null;
});

document.getElementById("reiniciar").addEventListener("click", function () {
    clearInterval(intervalo);
    intervalo = null;
    segundosTotales = 0;
    actualizarTemporizador();
});
