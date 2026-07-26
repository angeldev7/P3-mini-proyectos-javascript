const boton = document.getElementById("btnCargar");
const resultado = document.getElementById("resultado");

if (boton) {
    boton.addEventListener("click", cargarJsonLocal);
}

async function cargarJsonLocal() {
    resultado.textContent = "Cargando archivo JSON local...";
    try {
        const respuesta = await fetch("data/academico.json");
        if (!respuesta.ok) {
            throw new Error(`Error HTTP: ${respuesta.status}`);
        }
        const datos = await respuesta.json();
        const institucion = datos.institucion.nombre;
        const estudiantes = datos.institucion.estudiantes;

        resultado.innerHTML = `
            <h2>${institucion}</h2>
            <p><strong>Total estudiantes:</strong> ${estudiantes.length}</p>
            <p><strong>Primer estudiante:</strong> ${estudiantes[0].nombre}</p>
        `;
    } catch (error) {
        resultado.textContent = "Error al cargar el archivo JSON local: " + error.message;
    }
}
