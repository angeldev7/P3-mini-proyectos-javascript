document.addEventListener("DOMContentLoaded", () => {
    alert("¡La página se ha cargado correctamente!");
    const resultado = document.getElementById("resultado");
    if (resultado) {
        resultado.textContent = "Mensaje cargado automáticamente al iniciar la página.";
    }
});
