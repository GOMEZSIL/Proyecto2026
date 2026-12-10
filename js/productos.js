

/* ==========================================
   SPEED SPORT
   PRODUCTOS DESDE FAKE STORE API
   HOMBRE Y MUJER
========================================== */

const URL_API = "https://fakestoreapi.com/products";

let productos = [];


const categoriasEnEspanol = {
    "men's clothing": "Hombre",
    "women's clothing": "Mujer"
};




function generarDescripcion(producto) {

    if (producto.category === "men's clothing") {

        return "Descubrí nuestra colección de indumentaria para hombre. Prendas cómodas, versátiles y modernas para acompañarte en tus actividades diarias.";

    }

    if (producto.category === "women's clothing") {

        return "Descubrí nuestra colección de indumentaria para mujer. Diseños modernos, cómodos y versátiles para acompañarte en cada actividad.";

    }

    return "Descubrí los productos de Speed Sport.";

}

function traducirNombre(nombre) {

    const traducciones = {

        "Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops":
        "Mochila deportiva Fjallraven",

        "Mens Casual Premium Slim Fit T-Shirts":
        "Remera casual de hombre",

        "Mens Cotton Jacket":
        "Campera de algodón para hombre",

        "Mens Casual Slim Fit":
        "Conjunto casual de hombre",

        "John Hardy Women's Legends Gold & Silver Dragon Bracelet":
        "Pulsera dorada y plateada de mujer",

        "Solid Gold Petite Micropavé":
        "Anillo dorado de mujer",

        "White Gold Plated Princess":
        "Anillo blanco de mujer",

        "Pierced Owl Rose Gold Plated Stainless Steel Double":
        "Aros de acero color oro rosa",

        "WD 2TB Elements Portable External Hard Drive - USB 3.0":
        "Disco externo portátil",

        "SanDisk SSD PLUS 1TB Internal SSD - SATA III 6 Gb/s":
        "Disco SSD interno",

        "Silicon Power 256GB SSD 3D NAND A55 SLC Cache Performance Boost":
        "Disco SSD Silicon Power",

        "WD 4TB Gaming Drive Works with Playstation 4 Portable External Hard Drive":
        "Disco externo para videojuegos",

        "Acer SB220Q bi 21.5 inches Full HD (1920 x 1080) IPS Ultra-Thin":
        "Monitor Acer Full HD",

        "Samsung 49-Inch CHG90 144Hz Curved Gaming Monitor":
        "Monitor Samsung curvo"

    };

    return traducciones[nombre] || nombre;

}


// ==========================================
// ADAPTAR PRODUCTOS DE LA API
// ==========================================

function adaptarProducto(productoApi) {

    return {

        id: productoApi.id,

        nombre: traducirNombre(productoApi.title),

        categoria: categoriasEnEspanol[productoApi.category],

        descripcion: generarDescripcion(productoApi),

        precio: productoApi.price,

        imagen: productoApi.image

    };

}


// ==========================================
// CARGAR PRODUCTOS DE LA API
// SOLO HOMBRE Y MUJER
// ==========================================

function cargarProductos() {

    return fetch(URL_API)

        .then(function (respuesta) {

            if (!respuesta.ok) {

                throw new Error("Error al consultar la API: " + respuesta.status);

            }

            return respuesta.json();

        })

        .then(function (datos) {

            if (!Array.isArray(datos)) {

                throw new Error("La API no devolvió una lista de productos.");

            }

            // Filtramos solamente ropa de hombre y mujer

            const productosFiltrados = datos.filter(function (producto) {

                return producto.category === "men's clothing" ||
                       producto.category === "women's clothing";

            });

            // Adaptamos los productos al formato de la página

            productos = productosFiltrados.map(adaptarProducto);

            return productos;

        })

        .catch(function (error) {

            console.error("Error al cargar productos:", error);

            throw error;

        });

}
