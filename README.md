# Taller 2 — Mini Proyectos JavaScript

Este repositorio contiene los 13 mini proyectos desarrollados durante las clases y tutorías de Fundamentos Web. Cada carpeta es un ejercicio independiente que va sumando conceptos de JavaScript de manera progresiva: desde lo más básico como alerts y manipulación del DOM, hasta consumo de APIs externas, almacenamiento en el navegador y uso de librerías como Chart.js, SweetAlert2 y Toastify.

---

## Estructura del repositorio

```
P3 Taller2/
├── 01_alert_inicial/
├── 02_boton_y_dom/
├── 03_json_embebido/
├── 04_json_anidado_calculo/
├── 05_fetch_api_alert/
├── 06_api_imagen_automatica/
├── 07_fetch_json_local/
├── 08_proyecto_final_simple/
├── 09_eventos_basicos/
├── 10_eventos_dom_json/
├── 11_eventos_api_async/
├── 12_dummyjson_productos/
└── 13_integracion/
```

---

## Mini Proyectos

### 01 — Alert Inicial
El primero y más simple. Al cargar la página se dispara un `alert()` y luego se escribe un mensaje en el DOM usando `DOMContentLoaded`. Sirve para entender cuándo está listo el documento y cómo acceder a elementos por ID.

**Conceptos:** `DOMContentLoaded`, `getElementById`, `textContent`, `alert()`

---

### 02 — Botón y DOM
Un botón que al hacer clic modifica el texto de un párrafo. La base de toda interactividad en JavaScript: seleccionar un elemento, escuchar un evento y cambiar algo en la página.

**Conceptos:** `addEventListener("click")`, manipulación de `textContent`

---

### 03 — JSON Embebido
Un objeto JSON declarado directamente en el JS (simulando datos de un estudiante) que se muestra en pantalla al presionar un botón. Introduce el concepto de trabajar con objetos en JavaScript y mostrar sus propiedades usando template literals.

**Conceptos:** objetos JS como JSON embebido, template literals, `innerHTML`

---

### 04 — JSON Anidado + Cálculo
Datos más complejos: un JSON con institución, estudiantes, materias y notas. Al hacer clic, el código navega por el objeto anidado, extrae las notas de un estudiante y calcula el promedio usando `reduce()`.

**Conceptos:** JSON anidado, acceso a arrays con índices, `Array.reduce()`, `toFixed()`

---

### 05 — Fetch a API Externa (Cat Fact)
Primera llamada a una API real. Usa `fetch()` con `async/await` para consumir `catfact.ninja` y mostrar una curiosidad aleatoria sobre gatos. Incluye manejo de errores con `try/catch` y validación del status HTTP.

**Conceptos:** `fetch()`, `async/await`, `.json()`, manejo de errores, APIs REST

---

### 06 — Imagen Automática desde API
Al cargar la página se llama automáticamente a la Dog CEO API para mostrar una imagen aleatoria de perro. También hay un botón para cargar una nueva. Combina `DOMContentLoaded` con fetch asíncrono y actualización de `src` en una imagen del DOM.

**Conceptos:** consumo de API con imagen, `img.src`, fetch automático al cargar

---

### 07 — Fetch a JSON Local
En lugar de una API externa, se lee un archivo `data/academico.json` del mismo proyecto usando `fetch()`. Demuestra que la misma API de fetch sirve para archivos locales (cuando se ejecuta con un servidor como Live Server).

**Conceptos:** fetch a archivo local, estructura de archivos del proyecto, JSON externo

---

### 08 — Proyecto Final Simple
Integración de los primeros 7 ejercicios en una sola página. Tres secciones independientes: imagen aleatoria de perro, cálculo del promedio desde JSON local, y curiosidad de gato desde API. Cada una tiene su propio botón y función `async`. Es el primer proyecto más completo del taller.

**Conceptos:** organización de funciones, múltiples fetch en una misma app, `Array.find()`

---

### 09 — Eventos Básicos
Catálogo completo de eventos del DOM: clic, doble clic, `mouseover` y `mouseout`, evento `input` para escuchar texto en tiempo real, `change` en un `<select>`, `keydown` para detectar teclas y `submit` de formulario con `preventDefault()`.

**Conceptos:** tipos de eventos del DOM, `e.target`, `e.key`, `e.code`, `preventDefault()`

---

### 10 — Eventos + DOM + JSON
Una tabla de estudiantes manejada completamente con JavaScript. Se puede mostrar la lista, calcular promedios, filtrar por nombre en tiempo real, filtrar por carrera con un select y agregar nuevos estudiantes desde un formulario. Todo sin recargar la página.

**Conceptos:** render dinámico de tablas, filtrado en tiempo real, `Array.filter()`, `Array.map()`, `Array.push()`

---

### 11 — Eventos + API + Async
Combina múltiples eventos con varias APIs externas: Cat Fact, Dog CEO y JSONPlaceholder. Hay un selector que cambia qué API se consulta dinámicamente, un formulario que busca usuarios por ID en JSONPlaceholder y un detector de teclas. Todo manejado con `async/await`.

**Conceptos:** selector dinámico de APIs, múltiples fetch condicionales, consulta por ID, eventos de teclado

---

### 12 — DummyJSON Productos
Consume la API de `dummyjson.com` y renderiza 12 productos en tarjetas Bootstrap. Cada tarjeta muestra imagen, categoría, título, descripción, precio y un botón. Pone en práctica la generación masiva de HTML desde un array de datos de API.

**Conceptos:** `Array.map()` para generar HTML, API con datos reales, tarjetas Bootstrap dinámicas

---

### 13 — Proyecto de Integración Final
El más completo del taller. Tiene sistema de login con `sessionStorage`, página principal que carga países desde `restcountries.com`, consulta clima desde `open-meteo.com`, guarda datos en `localStorage`, muestra KPIs dinámicos, incluye un gráfico de barras con Chart.js, notificaciones con SweetAlert2 y Toastify, y eventos como el debounce en el campo de texto.

**Conceptos:** `sessionStorage`, `localStorage`, múltiples APIs, Chart.js, SweetAlert2, Toastify, debounce con `setTimeout`, login/logout, KPIs dinámicos

---

## Tecnologías utilizadas

- HTML5 + CSS3
- JavaScript ES6+ (arrow functions, async/await, template literals, destructuring)
- Bootstrap 5
- Chart.js
- SweetAlert2
- Toastify JS
- APIs: Cat Fact Ninja, Dog CEO, JSONPlaceholder, DummyJSON, REST Countries, Open-Meteo

---

## Cómo ejecutar los proyectos

Todos los proyectos se abren directamente en el navegador. Los que usan `fetch()` (proyectos 5 al 13) necesitan correr con un servidor local para evitar errores de CORS al leer archivos locales. Se recomienda usar la extensión **Live Server** de VS Code.

1. Abrir la carpeta del mini proyecto en VS Code.
2. Click derecho sobre `index.html` → **Open with Live Server**.
3. El proyecto carga en `http://127.0.0.1:5500`.

---

## Observaciones generales

- Los proyectos del 1 al 8 tienen una estructura simple: `index.html`, `style.css` y `app.js`.
- Los proyectos del 9 al 13 tienen carpetas separadas `css/` y `js/` por mayor organización.
- El proyecto 13 tiene dos páginas: `index.html` (login) y `home.html` (dashboard principal).
- Todos los proyectos fueron probados y funcionan sin errores en consola durante el flujo principal.
