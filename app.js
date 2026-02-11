// IMPORTACIONES
// VARIABLES Y CONSTANTES
const parrafo = document.querySelector('p');
const porClass = document.querySelector('.parrafo');
const nodoElemento = document.querySelectorAll(`p`)
const documento = document.querySelector(`#documento`);
const curso = document.createElement(`p`);
const body = document.querySelector(`body`);
const formulario = document.querySelector(`form`);
const nombre = document.querySelector(`#nombre`)
const tareas = document.querySelector(`#tareas`)
// EVENTOS
console.log(document);
console.log(parrafo);

parrafo.textContent = 'Jaider Andres';

console.log(porClass);

porClass.textContent = 'Esparza Arenas';

console.log(nodoElemento);

for (nodo of nodoElemento){
    console.log(nodo);
}

documento.textContent = "12345679899";
console.log(documento);

curso.textContent = "ADSO - 2994281";

body.appendChild(curso);

documento.addEventListener(`click`, () => {
    body.classList.toggle(`bg`)
})

formulario.addEventListener('submit', (event) => {
    event.preventDefault();
    if (nombre.value == ""){
        nombre.classList.add(`error`)
    }
    else {
        nombre.classList.remove(`error`)
        let tarea = document.createElement(`p`);
        tarea.textContent = nombre.value;
        tareas.appendChild(tarea)
    }
})






