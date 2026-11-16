import { db } from "./firebase-config.js";

import {
    collection,
    getDocs
} from "https://www.gstatic.com/firebasejs/10.13.2/firebase-firestore.js";


let productos = [];

const cargar = async () => {

    const contenedor = document.getElementById("boxproductos");

    try {

        const snapshot = await getDocs(collection(db, "productos"));

        productos = snapshot.docs.map(d => ({
            id: d.id,
            ...d.data()
        }));

        contenedor.innerHTML = "";

        for (let producto of productos) {

            let parrafo = document.createElement("div");

            parrafo.id = "boxproducto";

            parrafo.innerHTML = `
                <h2 id="nombreProducto">
                    ${producto.nombre}
                </h2>

                <img
                    src="${producto.imagen}"
                    alt="${producto.nombre}"
                    id="imagenProducto"
                >

                <h3 id="precioProducto">
                    $ ${producto.precio}
                </h3>

                <button class="btnVer">
                    Ver detalle
                </button>
            `;

            parrafo.querySelector(".btnVer").addEventListener("click", () => {
                verdetalle(producto.id);
            });

            contenedor.appendChild(parrafo);
        }

        if (productos.length === 0) {
            contenedor.innerHTML = "<p>No hay productos disponibles.</p>";
        }

        actualizarContador();

    } catch (error) {

        console.error("Error al cargar productos:", error);

        contenedor.innerHTML = "<p>No se pudieron cargar los productos.</p>";
    }
};


const verdetalle = (idproducto) => {

    const buscarProducto = productos.find(
        producto => producto.id === idproducto
    );

    if (!buscarProducto) return;

    localStorage.setItem(
        "producto",
        JSON.stringify(buscarProducto)
    );

    window.location.href = "detalle.html";
};


const actualizarContador = () => {

    const carrito = JSON.parse(localStorage.getItem("carrito")) || [];

    let cantidadTotal = carrito.reduce(
        (total, producto) => total + producto.cantidad,
        0
    );

    document.getElementById("contadorcarrito").textContent = cantidadTotal;
};


cargar();
