document.addEventListener("DOMContentLoaded", () => {
    const mensajeInicio = document.getElementById("mensajeInicio");
    if (mensajeInicio) {
        mensajeInicio.textContent = "Aplicación iniciada correctamente y lista para consultar APIs.";
        mensajeInicio.className = "alert alert-success";
    }

    const btnGato = document.getElementById("btnGato");
    const resultadoGato = document.getElementById("resultadoGato");
    if (btnGato) {
        btnGato.addEventListener("click", cargarCatFact);
    }

    async function cargarCatFact() {
        if (!resultadoGato) return;
        resultadoGato.textContent = "Cargando curiosidad de gato...";
        try {
            const res = await fetch("https://catfact.ninja/fact");
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            const data = await res.json();
            resultadoGato.textContent = data.fact;
        } catch (error) {
            resultadoGato.textContent = "Error: " + error.message;
        }
    }

    const btnPerro = document.getElementById("btnPerro");
    const imagenPerro = document.getElementById("imagenPerro");
    if (btnPerro) {
        btnPerro.addEventListener("click", cargarDogImage);
    }

    async function cargarDogImage() {
        if (!imagenPerro) return;
        try {
            const res = await fetch("https://dog.ceo/api/breeds/image/random");
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            const data = await res.json();
            imagenPerro.src = data.message;
        } catch (error) {
            console.error("Error al cargar imagen de perro:", error);
        }
    }

    const selectorApi = document.getElementById("selectorApi");
    const resultadoSelector = document.getElementById("resultadoSelector");
    if (selectorApi) {
        selectorApi.addEventListener("change", async (e) => {
            const opcion = e.target.value;
            if (!opcion) {
                resultadoSelector.textContent = "Seleccione una opción.";
                resultadoSelector.className = "alert alert-warning mt-3";
                return;
            }

            resultadoSelector.textContent = "Consultando API seleccionada...";
            resultadoSelector.className = "alert alert-info mt-3";

            try {
                if (opcion === "gato") {
                    const res = await fetch("https://catfact.ninja/fact");
                    const data = await res.json();
                    resultadoSelector.textContent = `[Cat Fact] ${data.fact}`;
                } else if (opcion === "perro") {
                    const res = await fetch("https://dog.ceo/api/breeds/image/random");
                    const data = await res.json();
                    resultadoSelector.innerHTML = `[Dog Image] <br><img src="${data.message}" class="img-fluid rounded mt-2" style="max-height: 200px;">`;
                }
            } catch (error) {
                resultadoSelector.textContent = "Error al consultar la API: " + error.message;
                resultadoSelector.className = "alert alert-danger mt-3";
            }
        });
    }

    const formBuscarUsuario = document.getElementById("formBuscarUsuario");
    const idUsuario = document.getElementById("idUsuario");
    const resultadoUsuario = document.getElementById("resultadoUsuario");
    const nombreUsuario = document.getElementById("nombreUsuario");
    const correoUsuario = document.getElementById("correoUsuario");
    const ciudadUsuario = document.getElementById("ciudadUsuario");

    if (formBuscarUsuario) {
        formBuscarUsuario.addEventListener("submit", async (e) => {
            e.preventDefault();
            const id = idUsuario ? idUsuario.value.trim() : "";
            if (!id || id < 1 || id > 10) {
                alert("Ingrese un ID de usuario válido entre 1 y 10.");
                return;
            }

            try {
                const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
                if (!res.ok) throw new Error(`Usuario con ID ${id} no encontrado.`);
                const user = await res.json();

                if (nombreUsuario) nombreUsuario.textContent = user.name;
                if (correoUsuario) correoUsuario.textContent = `Correo: ${user.email}`;
                if (ciudadUsuario) ciudadUsuario.textContent = `Ciudad: ${user.address ? user.address.city : "Sin ciudad"}`;

                if (resultadoUsuario) resultadoUsuario.classList.remove("d-none");
            } catch (error) {
                alert("Error: " + error.message);
                if (resultadoUsuario) resultadoUsuario.classList.add("d-none");
            }
        });
    }

    const textoPrueba = document.getElementById("textoPrueba");
    const estadoEscritura = document.getElementById("estadoEscritura");
    if (textoPrueba) {
        textoPrueba.addEventListener("keydown", (e) => {
            if (estadoEscritura) {
                estadoEscritura.textContent = `Tecla pulsada: "${e.key}" | Código: ${e.code}`;
            }
        });
    }
});
