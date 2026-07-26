let estudiantes = [
    { nombre: "Ana Torres", carrera: "Tecnologías de la Información", notas: [18, 17, 19] },
    { nombre: "Luis Mora", carrera: "Software", notas: [14, 13, 15] },
    { nombre: "María Zambrano", carrera: "Sistemas", notas: [16, 18, 17] }
];

document.addEventListener("DOMContentLoaded", () => {
    const btnMostrar = document.getElementById("btnMostrar");
    const btnPromedios = document.getElementById("btnPromedios");
    const btnLimpiar = document.getElementById("btnLimpiar");
    const buscador = document.getElementById("buscador");
    const filtroCarrera = document.getElementById("filtroCarrera");
    const formEstudiante = document.getElementById("formEstudiante");
    const cuerpoTabla = document.getElementById("cuerpoTabla");
    const mensaje = document.getElementById("mensaje");

    function calcularPromedio(notas) {
        if (!notas || notas.length === 0) return 0;
        const suma = notas.reduce((acc, n) => acc + n, 0);
        return (suma / notas.length).toFixed(2);
    }

    function renderizarTabla(lista, mostrarPromedios = true) {
        if (!cuerpoTabla) return;

        if (lista.length === 0) {
            cuerpoTabla.innerHTML = `<tr><td colspan="5" class="text-center text-muted">No se encontraron estudiantes.</td></tr>`;
            return;
        }

        cuerpoTabla.innerHTML = lista.map((est, idx) => `
            <tr>
                <td>${idx + 1}</td>
                <td>${est.nombre}</td>
                <td>${est.carrera}</td>
                <td>[${est.notas.join(", ")}]</td>
                <td>${mostrarPromedios ? calcularPromedio(est.notas) : "-"}</td>
            </tr>
        `).join("");
    }

    function obtenerFiltrados() {
        const query = buscador ? buscador.value.trim().toLowerCase() : "";
        const carrera = filtroCarrera ? filtroCarrera.value : "";

        return estudiantes.filter(est => {
            const coincideNombre = est.nombre.toLowerCase().includes(query);
            const coincideCarrera = carrera === "" || est.carrera === carrera;
            return coincideNombre && coincideCarrera;
        });
    }

    if (btnMostrar) {
        btnMostrar.addEventListener("click", () => {
            renderizarTabla(estudiantes, false);
            mensaje.textContent = `Mostrando ${estudiantes.length} estudiantes.`;
            mensaje.className = "alert alert-primary mt-3";
        });
    }

    if (btnPromedios) {
        btnPromedios.addEventListener("click", () => {
            renderizarTabla(estudiantes, true);
            mensaje.textContent = "Promedios calculados exitosamente.";
            mensaje.className = "alert alert-success mt-3";
        });
    }

    if (btnLimpiar) {
        btnLimpiar.addEventListener("click", () => {
            cuerpoTabla.innerHTML = "";
            mensaje.textContent = "La tabla ha sido limpiada.";
            mensaje.className = "alert alert-secondary mt-3";
        });
    }

    if (buscador) {
        buscador.addEventListener("input", () => {
            const filtrados = obtenerFiltrados();
            renderizarTabla(filtrados, true);
            mensaje.textContent = `Filtrados: ${filtrados.length} estudiante(s).`;
            mensaje.className = "alert alert-info mt-3";
        });
    }

    if (filtroCarrera) {
        filtroCarrera.addEventListener("change", () => {
            const filtrados = obtenerFiltrados();
            renderizarTabla(filtrados, true);
            mensaje.textContent = `Filtrados por carrera: ${filtrados.length} estudiante(s).`;
            mensaje.className = "alert alert-info mt-3";
        });
    }

    if (formEstudiante) {
        formEstudiante.addEventListener("submit", (e) => {
            e.preventDefault();
            const nombreVal = document.getElementById("nuevoNombre").value.trim();
            const carreraVal = document.getElementById("nuevaCarrera").value;
            const notaVal = parseFloat(document.getElementById("nuevaNota").value);

            if (!nombreVal || !carreraVal || isNaN(notaVal)) {
                mensaje.textContent = "Por favor complete todos los campos correctamente.";
                mensaje.className = "alert alert-danger mt-3";
                return;
            }

            const nuevo = {
                nombre: nombreVal,
                carrera: carreraVal,
                notas: [notaVal]
            };

            estudiantes.push(nuevo);
            renderizarTabla(obtenerFiltrados(), true);
            mensaje.textContent = `Estudiante "${nombreVal}" agregado correctamente.`;
            mensaje.className = "alert alert-success mt-3";

            formEstudiante.reset();
        });
    }
});
