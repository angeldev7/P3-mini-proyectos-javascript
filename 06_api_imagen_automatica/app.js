document.addEventListener("DOMContentLoaded", imagenAleatoria);

const boton = document.getElementById("btnRecargar");
const estado = document.getElementById("estado");
const imagen = document.getElementById("imagenPerro");

if (boton) {
    boton.addEventListener("click", imagenAleatoria);
}

async function imagenAleatoria() {
    estado.textContent = "Cargando imagen de perro...";
    try {
        const respuesta = await fetch("https://dog.ceo/api/breeds/image/random");
        if (!respuesta.ok) {
            throw new Error(`Error HTTP: ${respuesta.status}`);
        }
        const datos = await respuesta.json();
        imagen.src = datos.message;
        estado.textContent = "Imagen cargada con éxito.";
    } catch (error) {
        estado.textContent = "Error al cargar la imagen: " + error.message;
    }
}