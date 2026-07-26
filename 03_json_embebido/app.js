const estudiante = {
    nombre: "Ana Torres",
    carrera: "Ingeniería en Tecnologías de la Información",
    semestre: 4
};

const btnMostrar = document.getElementById("btnMostrar");
const resultado = document.getElementById("resultado");

btnMostrar.addEventListener("click", () => {
    resultado.innerHTML = `
        <strong>Nombre:</strong> ${estudiante.nombre}<br>
        <strong>Carrera:</strong> ${estudiante.carrera}<br>
        <strong>Semestre:</strong> ${estudiante.semestre}°
    `;
});
