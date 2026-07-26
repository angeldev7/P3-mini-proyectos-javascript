const formLogin = document.getElementById("formLogin");
const nombreUsuario = document.getElementById("nombreUsuario");
const claveUsuario = document.getElementById("claveUsuario");
const estadoEscritura = document.getElementById("estadoEscritura");
const btnCodigo = document.getElementById("btnCodigo");
const resultadoCodigo = document.getElementById("resultadoCodigo");

let temporizador;

if (nombreUsuario) {
  nombreUsuario.addEventListener("input", function() {
    if (estadoEscritura) {
      estadoEscritura.textContent = "Escribiendo...";
    }
    clearTimeout(temporizador);
    temporizador = setTimeout(() => {
      if (estadoEscritura) {
        estadoEscritura.textContent = "";
      }
    }, 1000);
  });
}

if (btnCodigo) {
  btnCodigo.addEventListener("click", function() {
    const numeroAleatorio = Math.floor(1000 + Math.random() * 9000);
    if (resultadoCodigo) {
      resultadoCodigo.textContent = `Código de prueba: ${numeroAleatorio}`;
    }
  });
}

if (formLogin) {
  formLogin.addEventListener("submit", function(event) {
    event.preventDefault();
    
    const nombre = nombreUsuario ? nombreUsuario.value.trim() : "";
    const clave = claveUsuario ? claveUsuario.value.trim() : "";

    if (nombre === "" || clave === "") {
      if (typeof Toastify === "function") {
        Toastify({
          text: "Por favor llene todos los campos.",
          duration: 3000,
          style: { background: "#dc3545" }
        }).showToast();
      } else {
        alert("Por favor llene todos los campos.");
      }
      return;
    }

    sessionStorage.setItem("usuarioActivo", nombre);
    localStorage.setItem("ultimoUsuario", nombre);

    if (typeof Toastify === "function") {
      Toastify({
        text: `¡Bienvenido ${nombre}! Redirigiendo...`,
        duration: 2000,
        style: { background: "#198754" }
      }).showToast();
    }

    setTimeout(() => {
      window.location.href = "home.html";
    }, 1000);
  });
}
