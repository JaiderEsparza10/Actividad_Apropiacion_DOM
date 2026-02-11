// DECLARAMOS LAS VARIABLES O LAS CONSTANTES QUE VAMOS A UTILIZAR
const formulario = document.querySelector(`form`);
const nombre = document.querySelector(`#nombre`)
const cuerpo = document.querySelector(`#cuerpo`)
const tareas = document.querySelector(`#tareas`)
// Luego agregamos un evento el cual sera submit.
// Seguido crearemos una función flecha cuyo argumento sera evento
formulario.addEventListener(`submit`, (event) => {
    // Utilizamos la función preventDefault para evitar el reincio de pagina
    event.preventDefault();
    // Ahora creamos una condición para corroborar que almenos 1 de los valores
    // Utilizamos .trim() para eliminar los espacios en blanco
    if (nombre.value.trim() == "" || cuerpo.value.trim() == ""){
        // Ahora en caso de que esa función se cumpla se realizaran
        // las siguientes lineas de codigo
        nombre.classList.add(`error`)
        cuerpo.classList.add(`error`)
        alert(`Debes llenar los valores`)
    }
    // En caso de que no se cumpla
    else {
        // Eliminaremos las acciones que se realizaron
        nombre.classList.remove(`error`)
        cuerpo.classList.remove(`error`)
        // Luego crearemos 2 variables y les asignaremos el elemento creado `h1` y `p`
        let nombreUsuario = document.createElement(`h1`);
        let cuerpoUsuario = document.createElement(`p`);
        // Luego agregaremos textos a los valores ingresados por el usuario
        nombreUsuario.textContent = nombre.value;
        cuerpoUsuario.textContent = cuerpo.value;
        // Por ultimo, al formulario creado vacio, le agregaremos el valor que se almacena
        // en las variables creadas anteriormente
        tareas.appendChild(nombreUsuario);
        tareas.appendChild(cuerpoUsuario);
        // Realizamos un reset al formulario
        formulario.reset();
    }

})
