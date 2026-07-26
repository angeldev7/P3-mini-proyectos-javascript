const btnMostrar = document.getElementById("btnMostrar");
const resultado = document.getElementById("resultado");

btnMostrar.addEventListener("click", () => {
    resultado.textContent = "¡Hola! Has hecho clic en el botón y modificaste el DOM.";
});
