
// ==========================================
// OBTENER CARRITO
// ==========================================

function obtenerCarrito() {
    const carritoGuardado = localStorage.getItem("carrito");

    if (carritoGuardado === null) {
        return [];
    }

    try {
        const carrito = JSON.parse(carritoGuardado);
        if (!Array.isArray(carrito)) {
            return [];
        }
        return carrito;

    } catch (error) {
        console.error("Error al recuperar el carrito:", error);
        return [];
    }
}


// ==========================================
// GUARDAR CARRITO
// ==========================================

function guardarCarrito(carrito) {
    try {
      localStorage.setItem("carrito", JSON.stringify(carrito));
      actualizarContador();
    } catch (error) {
            console.error("Error al guardar el carrito:", error);

            if (typeof Swal !== "undefined") {
                Swal.fire({
                    icon: "error",
                    title: "Error",
                    text: "No se pudo guardar el carrito."
                });
            }
     }
}
// ==========================================
// AGREGAR PRODUCTO
// ==========================================

function agregarProducto(id) {
    const carrito = obtenerCarrito();

    // Buscamos el producto en el array
    const producto = productos.find(function (p) {
        return p.id === id;
    });

    // Verificamos que exista
    if (!producto) {
        console.error("Producto no encontrado:", id);
        return;
    }

    // Buscamos si ya está en el carrito
    const itemEnCarrito = carrito.find(function (item) {
        return item.id === id;
    });

    if (itemEnCarrito) {
        itemEnCarrito.cantidad++;
    } else {
        carrito.push({
            id: producto.id,
            nombre: producto.nombre,
            precio: producto.precio,
            cantidad: 1
        });
    }

    guardarCarrito(carrito);

    // Alerta de producto agregado
    if (typeof Swal !== "undefined") {
        Swal.fire({
            toast: true,
            position: "top-end",
            icon: "success",
            title: "Agregaste: " + producto.nombre,
            showConfirmButton: false,
            timer: 1500
        });
    }
}

// ==========================================
// ELIMINAR PRODUCTO
// ==========================================

function eliminarProducto(id) {
    const carrito = obtenerCarrito();

    const carritoNuevo = carrito.filter(function (item) {
        return item.id !== id;
    });

    guardarCarrito(carritoNuevo);
}

// ==========================================
// VACIAR CARRITO
// ==========================================

function vaciarCarrito() {
    guardarCarrito([]);
}

// ==========================================
// CALCULAR TOTAL
// ==========================================

function calcularTotal() {
    const carrito = obtenerCarrito();
    let total = 0;

    for (let i = 0; i < carrito.length; i++) {
        total += carrito[i].precio * carrito[i].cantidad;
    }

    return total;
}

// ==========================================
// CONTAR PRODUCTOS
// ==========================================

function contarProductos() {
    const carrito = obtenerCarrito();
    let cantidad = 0;

    for (let i = 0; i < carrito.length; i++) {
        cantidad += carrito[i].cantidad;
    }

    return cantidad;
}

// ==========================================
// ACTUALIZAR CONTADOR DEL HEADER
// ==========================================

function actualizarContador() {
    const contador = document.getElementById("contador-carrito");

    // Verificamos que exista el elemento
    if (contador) {
        contador.textContent = contarProductos();
    }
}

// ==========================================
// FORMATEAR PRECIOS
// ==========================================

function formatearPrecio(numero) {
    return numero.toLocaleString("es-AR", {
        style: "currency",
        currency: "ARS",
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}

// ==========================================
// INICIALIZAR CONTADOR
// ==========================================

actualizarContador();
