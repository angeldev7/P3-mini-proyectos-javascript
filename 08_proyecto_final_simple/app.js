document.addEventListener("DOMContentLoaded", iniciarAplicacion);

function iniciarAplicacion() {
    cargarImagenPerro();
    
    document.getElementById("btnOtraImagen").addEventListener("click", cargarImagenPerro);
    document.getElementById("btnPromedio").addEventListener("click", calcularPromedioLuis);
    document.getElementById("btnDato").addEventListener("click", mostrarDatoCurioso);
}

async function cargarImagenPerro() {
    const estado = document.getElementById("estadoImagen");
    const imagen = document.getElementById("imagenPerro");
    estado.textContent = "Cargando imagen de perro...";
    
    try {
        const respuesta = await fetch("https://dog.ceo/api/breeds/image/random");
        if (!respuesta.ok) throw new Error(`Error HTTP: ${respuesta.status}`);
        const datos = await respuesta.json();
        imagen.src = datos.message;
        estado.textContent = "Imagen cargada con éxito.";
    } catch (error) {
        estado.textContent = "Error al cargar imagen: " + error.message;
    }
}

async function calcularPromedioLuis() {
    const resultado = document.getElementById("resultadoPromedio");
    resultado.textContent = "Cargando datos académicos...";

    try {
        const respuesta = await fetch("data/academico.json");
        if (!respuesta.ok) throw new Error(`Error HTTP: ${respuesta.status}`);
        const datos = await respuesta.json();
        
        const luis = datos.institucion.estudiantes.find(e => e.nombre === "Luis Mora");
        if (luis) {
            const notas = luis.materias[0].notas;
            const suma = notas.reduce((acc, n) => acc + n, 0);
            const promedio = (suma / notas.length).toFixed(2);
            resultado.innerHTML = `<strong>Estudiante:</strong> ${luis.nombre}<br><strong>Promedio:</strong> ${promedio}`;
        } else {
            resultado.textContent = "Estudiante no encontrado.";
        }
    } catch (error) {
        resultado.textContent = "Error al cargar datos: " + error.message;
    }
}

async function mostrarDatoCurioso() {
    const resultado = document.getElementById("resultadoDato");
    resultado.textContent = "Cargando curiosidad...";

    try {
        const respuesta = await fetch("https://catfact.ninja/fact");
        if (!respuesta.ok) throw new Error(`Error HTTP: ${respuesta.status}`);
        const datos = await respuesta.json();
        resultado.textContent = datos.fact;
    } catch (error) {
        resultado.textContent = "Error al cargar dato: " + error.message;
    }
}