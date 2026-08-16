const campoTarea = document.getElementById("nueva-tarea");
const botonAgregar = document.getElementById("agregar");
const botonLimpiar = document.getElementById("limpiar");
const listaTareas = document.getElementById("lista-tareas");

let tareas = [];

const tareasGuardadas = localStorage.getItem("tareas");

if (tareasGuardadas !== null) {
    tareas = JSON.parse(tareasGuardadas);
}

function guardarTareas() {
    localStorage.setItem("tareas", JSON.stringify(tareas));
}

function mostrarTareas() {
    listaTareas.innerHTML = "";

    for (let i = 0; i < tareas.length; i++) {
        const elemento = document.createElement("li");
        const checkbox = document.createElement("input");
        const texto = document.createElement("span");

        checkbox.type = "checkbox";
        checkbox.checked = tareas[i].completada;
        texto.textContent = " " + tareas[i].texto;

        checkbox.addEventListener("change", function () {
            tareas[i].completada = checkbox.checked;
            guardarTareas();
        });

        elemento.appendChild(checkbox);
        elemento.appendChild(texto);
        listaTareas.appendChild(elemento);
    }
}

botonAgregar.addEventListener("click", function () {
    const textoTarea = campoTarea.value.trim();

    if (textoTarea === "") {
        alert("Escribe una tarea antes de agregarla.");
        return;
    }

    tareas.push({
        texto: textoTarea,
        completada: false
    });

    guardarTareas();
    mostrarTareas();
    campoTarea.value = "";
});

botonLimpiar.addEventListener("click", function () {
    const tareasPendientes = [];

    for (let i = 0; i < tareas.length; i++) {
        if (tareas[i].completada === false) {
            tareasPendientes.push(tareas[i]);
        }
    }

    tareas = tareasPendientes;
    guardarTareas();
    mostrarTareas();
});

mostrarTareas();
