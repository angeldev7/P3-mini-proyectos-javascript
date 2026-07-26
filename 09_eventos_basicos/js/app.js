document.addEventListener("DOMContentLoaded", () => {
    const mensajeInicio = document.getElementById("mensajeInicio");
    if (mensajeInicio) {
        mensajeInicio.textContent = "¡JavaScript se ha ejecutado correctamente al cargar la página!";
        mensajeInicio.className = "alert alert-success";
    }

    const btnClick = document.getElementById("btnClick");
    const btnDobleClick = document.getElementById("btnDobleClick");
    const resultadoClick = document.getElementById("resultadoClick");

    if (btnClick) {
        btnClick.addEventListener("click", () => {
            resultadoClick.textContent = "Has realizado un clic sencillo en el botón.";
            resultadoClick.className = "mt-3 fw-bold text-primary";
        });
    }

    if (btnDobleClick) {
        btnDobleClick.addEventListener("dblclick", () => {
            resultadoClick.textContent = "Has realizado un doble clic en el botón.";
            resultadoClick.className = "mt-3 fw-bold text-warning";
        });
    }

    const tarjetaMouse = document.getElementById("tarjetaMouse");
    if (tarjetaMouse) {
        tarjetaMouse.addEventListener("mouseover", () => {
            tarjetaMouse.textContent = "El mouse está sobre la caja.";
            tarjetaMouse.style.backgroundColor = "#d1e7dd";
            tarjetaMouse.style.color = "#0f5132";
        });

        tarjetaMouse.addEventListener("mouseout", () => {
            tarjetaMouse.textContent = "Pase el mouse sobre esta caja.";
            tarjetaMouse.style.backgroundColor = "";
            tarjetaMouse.style.color = "";
        });
    }

    const nombreInput = document.getElementById("nombre");
    const textoEscrito = document.getElementById("textoEscrito");
    if (nombreInput) {
        nombreInput.addEventListener("input", (e) => {
            textoEscrito.textContent = e.target.value || "Nada todavía";
        });
    }

    const carreraSelect = document.getElementById("carrera");
    const carreraSeleccionada = document.getElementById("carreraSeleccionada");
    if (carreraSelect) {
        carreraSelect.addEventListener("change", (e) => {
            carreraSeleccionada.textContent = e.target.value || "Ninguna";
        });
    }

    const buscadorInput = document.getElementById("buscador");
    const teclaPresionada = document.getElementById("teclaPresionada");
    if (buscadorInput) {
        buscadorInput.addEventListener("keydown", (e) => {
            teclaPresionada.textContent = `Tecla: ${e.key} (Código: ${e.code})`;
            if (e.key === "Enter") {
                alert(`Buscando: ${buscadorInput.value}`);
            }
        });
    }

    const formularioDemo = document.getElementById("formularioDemo");
    const correoInput = document.getElementById("correo");
    const resultadoFormulario = document.getElementById("resultadoFormulario");

    if (formularioDemo) {
        formularioDemo.addEventListener("submit", (e) => {
            e.preventDefault();
            const email = correoInput.value.trim();
            if (email) {
                resultadoFormulario.textContent = `Formulario enviado con el correo: ${email}`;
                resultadoFormulario.className = "mt-2 fw-bold text-success";
            } else {
                resultadoFormulario.textContent = "Por favor ingrese un correo válido.";
                resultadoFormulario.className = "mt-2 fw-bold text-danger";
            }
        });
    }
});
