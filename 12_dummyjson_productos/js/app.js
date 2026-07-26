const boton = document.getElementById("btnCargarProductos");
const estado = document.getElementById("estadoCarga");
const contenedor = document.getElementById("contenedorProductos");

if (boton) {
    boton.addEventListener("click", cargarProductos);
}

async function cargarProductos() {
    estado.textContent = "Cargando productos desde la API DummyJSON...";
    contenedor.innerHTML = "";

    try {
        const respuesta = await fetch("https://dummyjson.com/products?limit=12");
        if (!respuesta.ok) {
            throw new Error(`Error HTTP: ${respuesta.status}`);
        }
        const datos = await respuesta.json();
        const productos = datos.products || [];

        estado.textContent = `Se cargaron ${productos.length} productos exitosamente.`;

        contenedor.innerHTML = productos.map(p => `
            <div class="col-md-6 col-lg-4 col-xl-3">
                <div class="card h-100 shadow-sm">
                    <img src="${p.thumbnail}" class="card-img-top p-3" alt="${p.title}" style="height: 180px; object-fit: contain;">
                    <div class="card-body d-flex flex-column">
                        <span class="badge bg-secondary mb-2 align-self-start">${p.category}</span>
                        <h5 class="card-title h6 fw-bold">${p.title}</h5>
                        <p class="card-text text-muted small flex-grow-1">${p.description}</p>
                        <div class="d-flex justify-content-between align-items-center mt-2">
                            <span class="fs-5 fw-bold text-success">$${p.price.toFixed(2)}</span>
                            <button class="btn btn-sm btn-outline-primary" onclick="alert('Producto: ${p.title}')">Ver detalles</button>
                        </div>
                    </div>
                </div>
            </div>
        `).join("");
    } catch (error) {
        estado.textContent = "Error al cargar productos: " + error.message;
        contenedor.innerHTML = `
            <div class="col-12">
                <div class="alert alert-danger text-center">No se pudieron obtener los productos de la API.</div>
            </div>`;
    }
}
