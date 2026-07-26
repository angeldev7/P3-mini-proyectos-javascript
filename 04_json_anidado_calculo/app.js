const datos = {
  institucion: {
    nombre: "Universidad de práctica",
    estudiantes: [
      {
        nombre: "Ana Torres",
        materias: [
          {
            nombre: "Aplicaciones Web",
            notas: [18, 17, 19]
          }
        ]
      },
      {
        nombre: "Luis Mora",
        materias: [
          {
            nombre: "Aplicaciones Web",
            notas: [14, 13, 15]
          }
        ]
      }
    ]
  }
};

const btnCalcular = document.getElementById("btnCalcular");
const resultado = document.getElementById("resultado");

btnCalcular.addEventListener("click", () => {
    const luis = datos.institucion.estudiantes[1];
    const notas = luis.materias[0].notas;
    const suma = notas.reduce((acc, n) => acc + n, 0);
    const promedio = (suma / notas.length).toFixed(2);

    resultado.innerHTML = `
        <strong>Estudiante:</strong> ${luis.nombre}<br>
        <strong>Materia:</strong> ${luis.materias[0].nombre}<br>
        <strong>Notas:</strong> [${notas.join(", ")}]<br>
        <strong>Promedio:</strong> ${promedio}
    `;
});
