
/* ==========================================
   CARGAR Y MOSTRAR PRODUCTOS
=============================================
*/// Primero solicitamos los productos a la API
cargarProductos()

    .then(function () {

        // Cuando llegan los productos, mostramos el catálogo
        mostrarProductos();

    })

    .catch(function (error) {

        console.error("Error al cargar los productos:", error);

        const grilla = document.getElementById("grilla-productos");

        if (grilla) {
            grilla.innerHTML = `
                <p class="error-productos">
                    No se pudieron cargar los productos.
                    Intentá nuevamente más tarde.
                </p>
            `;
        }

    });


/* ==========================================
   MOSTRAR PRODUCTOS EN LA TIENDA
========================================== */

function mostrarProductos() {

    const grilla = document.getElementById("grilla-productos");

    if (!grilla) {
        console.error("No se encontró la grilla de productos.");
        return;
    }

    grilla.innerHTML = "";

    for (let i = 0; i < productos.length; i++) {

        const producto = productos[i];

        grilla.innerHTML += `

            <article class="card">

                <img
                    src="${producto.imagen}"
                    alt="${producto.nombre}"
                    loading="lazy"
                >

                <div class="card-info">

                    <span class="categoria">
                        ${producto.categoria}
                    </span>

                    <h3>${producto.nombre}</h3>

                    <p>${producto.descripcion}</p>

                    <span class="precio">
                        ${formatearPrecio(producto.precio)}
                    </span>

                    <button
                        type="button"
                        onclick="agregarProducto(${producto.id})">

                        <i class="fa-solid fa-cart-plus"></i>
                        Agregar al carrito

                    </button>

                </div>

            </article>

        `;
    }
}