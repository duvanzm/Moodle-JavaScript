//  Selección del DOM

// getElementById
const inputNota = document.getElementById("notaInput");
const listaNotas = document.getElementById("listaNotas");

// querySelector
const btnAgregar = document.querySelector("#btnAgregar");

// Verificación en consola
console.log("Input:", inputNota);
console.log("Botón:", btnAgregar);
console.log("Lista:", listaNotas);

//  Estado en memoria

// Arreglo de notas
let notas = [];

// Cargar notas desde Local Storage

document.addEventListener("DOMContentLoaded", () => {
  const notasGuardadas = localStorage.getItem("notas");

  if (notasGuardadas) {
    notas = JSON.parse(notasGuardadas);

    notas.forEach((nota) => {
      renderizarNota(nota);
    });

    console.log(`Notas cargadas: ${notas.length}`);
  }
});

//  Agregar nota

btnAgregar.addEventListener("click", () => {
  const textoNota = inputNota.value.trim();

  // Validación
  if (textoNota === "") {
    alert("La nota no puede estar vacía");
    return;
  }

  // Guardar en memoria
  notas.push(textoNota);
  guardarNotas();

  // Renderizar en DOM
  renderizarNota(textoNota);

  // Limpiar y enfocar input
  inputNota.value = "";
  inputNota.focus();

  console.log("Nota agregada:", textoNota);
});

// Función para renderizar una nota

function renderizarNota(texto) {
  // Crear li
  const li = document.createElement("li");
  li.textContent = texto + " ";

  // Clases Bootstrap para el li
  li.classList.add(
    "list-group-item",
    "d-flex",
    "justify-content-between",
    "align-items-center",
  );

  // Crear botón eliminar
  const btnEliminar = document.createElement("button");
  btnEliminar.textContent = "Eliminar";

  // Clases Bootstrap para el botón
  btnEliminar.classList.add("btn", "btn-sm", "btn-danger");

  //  4 - Eliminar nota
  btnEliminar.addEventListener("click", () => {
    listaNotas.removeChild(li);

    // Eliminar del arreglo
    notas = notas.filter((nota) => nota !== texto);
    guardarNotas();

    console.log("Nota eliminada:", texto);
  });

  // Insertar botón dentro del li
  li.appendChild(btnEliminar);

  // Insertar li dentro del ul
  listaNotas.appendChild(li);
}

// Guardar en Local Storage

function guardarNotas() {
  localStorage.setItem("notas", JSON.stringify(notas));
  console.log("Notas guardadas:", notas);
}
