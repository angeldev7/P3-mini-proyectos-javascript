const botonGato = document.getElementById("btnCargar");
const resultado = document.getElementById("resultado");

botonGato.addEventListener("click", curiosidadGato);

async function curiosidadGato() {
    resultado.textContent = "Cargando...";
    try {
        const respuesta = await fetch("https://catfact.ninja/fact");
        if (!respuesta.ok) {
            throw new Error(`Error HTTP: ${respuesta.status}`);
        }
        const datos = await respuesta.json();
        resultado.textContent = datos.fact;
    } catch (error) {
        resultado.textContent = "Error al cargar la curiosidad: " + error.message;
    }
}
