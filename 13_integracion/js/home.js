const API_PAISES = "https://restcountries.com/v3.1/all";
const API_CLIMA = "https://api.open-meteo.com/v1/forecast";

const nombreSesion = document.getElementById("nombreSesion");
const btnCerrarSesion = document.getElementById("btnCerrarSesion");

const kpiPaises = document.getElementById("kpiPaises");
const kpiUltimoPais = document.getElementById("kpiUltimoPais");
const kpiCiudad = document.getElementById("kpiCiudad");
const kpiTemperatura = document.getElementById("kpiTemperatura");

const selectPais = document.getElementById("selectPais");
const btnGuardarPais = document.getElementById("btnGuardarPais");
const resultadoPais = document.getElementById("resultadoPais");

const selectCiudad = document.getElementById("selectCiudad");
const btnConsultarClima = document.getElementById("btnConsultarClima");
const resultadoClima = document.getElementById("resultadoClima");

const campoMensaje = document.getElementById("campoMensaje");
const estadoMensaje = document.getElementById("estadoMensaje");

const btnSweet = document.getElementById("btnSweet");
const btnToast = document.getElementById("btnToast");

const btnActualizarGrafico = document.getElementById("btnActualizarGrafico");
const datosSession = document.getElementById("datosSession");
const datosLocal = document.getElementById("datosLocal");
const btnGuardarLocal = document.getElementById("btnGuardarLocal");
const btnLimpiarLocal = document.getElementById("btnLimpiarLocal");
const btnVerStorage = document.getElementById("btnVerStorage");

let paises = [];
let temporizador;
let graficoPractica;

document.addEventListener("DOMContentLoaded", iniciarPagina);

function iniciarPagina() {
  const usuario = sessionStorage.getItem("usuarioActivo") || "Sin sesión";
  if (nombreSesion) nombreSesion.textContent = usuario;

  cargarPaises();
  crearGrafico();
  actualizarStorageEnPantalla();
  actualizarKpis();
}

if (btnCerrarSesion) {
  btnCerrarSesion.addEventListener("click", function() {
    sessionStorage.removeItem("usuarioActivo");
    window.location.href = "index.html";
  });
}

if (btnGuardarPais) {
  btnGuardarPais.addEventListener("click", function() {
    mostrarPaisSeleccionado();
  });
}

if (btnConsultarClima) {
  btnConsultarClima.addEventListener("click", function() {
    consultarClima();
  });
}

if (campoMensaje) {
  campoMensaje.addEventListener("input", function() {
    if (estadoMensaje) estadoMensaje.textContent = "Escribiendo...";
    clearTimeout(temporizador);
    temporizador = setTimeout(() => {
      if (estadoMensaje) estadoMensaje.textContent = "";
    }, 1000);
  });
}

if (btnSweet) {
  btnSweet.addEventListener("click", function() {
    if (typeof Swal === "function") {
      Swal.fire({
        title: "¿Confirmar acción?",
        text: "Esta es una prueba de SweetAlert2.",
        icon: "question",
        showCancelButton: true,
        confirmButtonText: "Sí, confirmar",
        cancelButtonText: "Cancelar"
      }).then((result) => {
        if (result.isConfirmed) {
          mostrarToast("¡Acción confirmada!");
        }
      });
    } else {
        alert("Confirmación aprobada.");
    }
  });
}

if (btnToast) {
  btnToast.addEventListener("click", function() {
    mostrarToast("¡Notificación de prueba ejecutada con éxito!");
  });
}

if (btnActualizarGrafico) {
  btnActualizarGrafico.addEventListener("click", function() {
    actualizarGraficoAleatorio();
  });
}

if (btnGuardarLocal) {
  btnGuardarLocal.addEventListener("click", function() {
    localStorage.setItem("datoPrueba", "Guardado el " + new Date().toLocaleTimeString());
    actualizarStorageEnPantalla();
    mostrarToast("Dato de prueba guardado en localStorage.");
  });
}

if (btnLimpiarLocal) {
  btnLimpiarLocal.addEventListener("click", function() {
    localStorage.clear();
    actualizarStorageEnPantalla();
    actualizarKpis();
    mostrarToast("localStorage borrado completamente.");
  });
}

if (btnVerStorage) {
  btnVerStorage.addEventListener("click", function() {
    actualizarStorageEnPantalla();
    actualizarKpis();
  });
}

async function cargarPaises() {
  if (!selectPais) return;
  selectPais.innerHTML = `<option value="">Cargando países...</option>`;

  try {
    let res = await fetch("https://restcountries.com/v3.1/all");
    if (!res.ok) throw new Error("Fallback required");
    let data = await res.json();
    
    paises = data.map(p => ({
      nombre: p.name.common,
      flag: p.flag || "🏳️",
      capital: p.capital ? p.capital[0] : "N/A",
      region: p.region,
      poblacion: p.population
    })).sort((a, b) => a.nombre.localeCompare(b.nombre));

  } catch (error) {
    paises = [
      { nombre: "Ecuador", flag: "🇪🇨", capital: "Quito", region: "Americas", poblacion: 17500000 },
      { nombre: "Colombia", flag: "🇨🇴", capital: "Bogotá", region: "Americas", poblacion: 50000000 },
      { nombre: "Perú", flag: "🇵🇪", capital: "Lima", region: "Americas", poblacion: 33000000 },
      { nombre: "España", flag: "🇪🇸", capital: "Madrid", region: "Europe", poblacion: 47000000 },
      { nombre: "Argentina", flag: "🇦🇷", capital: "Buenos Aires", region: "Americas", poblacion: 45000000 }
    ];
  }

  selectPais.innerHTML = `<option value="">Seleccione un país...</option>` +
    paises.map(p => `<option value="${p.nombre}">${p.flag} ${p.nombre}</option>`).join("");
}

function mostrarPaisSeleccionado() {
  if (!selectPais || !resultadoPais) return;
  const nombreSeleccionado = selectPais.value;
  if (!nombreSeleccionado) {
    mostrarToast("Por favor seleccione un país.");
    return;
  }

  const p = paises.find(item => item.nombre === nombreSeleccionado);
  if (!p) return;

  let totalConsultas = parseInt(localStorage.getItem("totalConsultasPaises") || "0") + 1;
  localStorage.setItem("totalConsultasPaises", totalConsultas.toString());
  localStorage.setItem("ultimoPais", p.nombre);

  resultadoPais.innerHTML = `
    <div class="card p-3 shadow-sm border-start border-primary border-4">
      <h3 class="h5 mb-2">${p.flag} ${p.nombre}</h3>
      <p class="mb-1"><strong>Capital:</strong> ${p.capital}</p>
      <p class="mb-1"><strong>Región:</strong> ${p.region}</p>
      <p class="mb-0"><strong>Población:</strong> ${p.poblacion.toLocaleString()}</p>
    </div>
  `;

  actualizarKpis();
  mostrarToast(`Nacionalidad ${p.nombre} guardada.`);
}

async function consultarClima() {
  if (!selectCiudad || !resultadoClima) return;
  const val = selectCiudad.value;
  if (!val) return;

  const [lat, lon, ciudadNombre] = val.split(",");
  resultadoClima.innerHTML = `<p class="text-primary">Consultando clima para ${ciudadNombre}...</p>`;

  try {
    const url = `${API_CLIMA}?latitude=${lat}&longitude=${lon}&current_weather=true`;
    const res = await fetch(url);
    if (!res.ok) throw new Error("Error al consultar API de clima");
    const data = await res.json();
    const temp = data.current_weather.temperature;
    const viento = data.current_weather.windspeed;

    localStorage.setItem("ultimaCiudad", ciudadNombre);
    localStorage.setItem("ultimaTemp", `${temp} °C`);

    resultadoClima.innerHTML = `
      <div class="card p-3 shadow-sm border-start border-info border-4">
        <h3 class="h5 mb-2">Clima actual en ${ciudadNombre}</h3>
        <p class="mb-1"><strong>Temperatura:</strong> ${temp} °C</p>
        <p class="mb-0"><strong>Velocidad del viento:</strong> ${viento} km/h</p>
      </div>
    `;

    actualizarKpis();
    mostrarToast(`Clima en ${ciudadNombre}: ${temp} °C`);
  } catch (error) {
    resultadoClima.innerHTML = `<p class="text-danger">No se pudo consultar el clima: ${error.message}</p>`;
  }
}

function crearGrafico() {
  const ctx = document.getElementById("graficoPractica");
  if (!ctx || typeof Chart !== "function") return;

  graficoPractica = new Chart(ctx, {
    type: "bar",
    data: {
      labels: ["Enero", "Febrero", "Marzo", "Abril", "Mayo"],
      datasets: [{
        label: "Evaluaciones / Entregas",
        data: [12, 19, 15, 22, 28],
        backgroundColor: "rgba(13, 110, 253, 0.6)",
        borderColor: "rgba(13, 110, 253, 1)",
        borderWidth: 1
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false
    }
  });
}

function actualizarGraficoAleatorio() {
  if (!graficoPractica) return;
  const nuevosDatos = Array.from({ length: 5 }, () => Math.floor(Math.random() * 30) + 5);
  graficoPractica.data.datasets[0].data = nuevosDatos;
  graficoPractica.update();
  mostrarToast("Gráfico actualizado con valores aleatorios.");
}

function actualizarStorageEnPantalla() {
  if (datosSession) {
    const usuarioSession = sessionStorage.getItem("usuarioActivo") || "Sin datos guardados";
    datosSession.innerHTML = `<strong>sessionStorage:</strong><br>usuarioActivo: ${usuarioSession}`;
  }

  if (datosLocal) {
    const items = [];
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      items.push(`${key}: ${localStorage.getItem(key)}`);
    }
    datosLocal.innerHTML = `<strong>localStorage (${items.length} items):</strong><br>` + 
      (items.length > 0 ? items.join("<br>") : "Vacío");
  }
}

function actualizarKpis() {
  if (kpiPaises) kpiPaises.textContent = localStorage.getItem("totalConsultasPaises") || "0";
  if (kpiUltimoPais) kpiUltimoPais.textContent = localStorage.getItem("ultimoPais") || "-";
  if (kpiCiudad) kpiCiudad.textContent = localStorage.getItem("ultimaCiudad") || "-";
  if (kpiTemperatura) kpiTemperatura.textContent = localStorage.getItem("ultimaTemp") || "-";
}

function mostrarToast(mensaje) {
  if (typeof Toastify === "function") {
    Toastify({
      text: mensaje,
      duration: 2500,
      gravity: "top",
      position: "right",
      style: { background: "#0d6efd" }
    }).showToast();
  } else {
    console.log(mensaje);
  }
}
