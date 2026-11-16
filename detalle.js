
let producto = localStorage.getItem("producto");
let productojson = JSON.parse(producto);

let contar = 0;

const cargar = () => {

    if (!productojson) {
        document.getElementById("boxproductos").innerHTML =
            '<p>Producto no encontrado. <a href="producto.html">Volver</a></p>';
        return;
    }

    let parrafo = document.createElement("div");
    parrafo.id = "boxproducto";

    parrafo.innerHTML = `
        <h2 id="nombre">${productojson.nombre}</h2>

        <img src="${productojson.imagen}" alt="${productojson.nombre}" width="200">

        <p id="detalle">${productojson.descripcion}</p>

        <h3 id="precio">$ ${productojson.precio}</h3>

        <p>Stock disponible: ${productojson.stock}</p>

        <div id="boxcontador">
            <button id="btnrestar">-</button>
            <p id="contador">0</p>
            <button id="btnsumar">+</button>
        </div>

        <p>Subtotal: $ <span id="total">${productojson.precio * contar}</span></p>

        <button id="btnagregar">Agregar al carrito</button>
    `;

    document.getElementById("boxproductos").appendChild(parrafo);

    document.getElementById("btnrestar").addEventListener("click", restar);
    document.getElementById("btnsumar").addEventListener("click", sumar);
    document.getElementById("btnagregar").addEventListener("click", agregar);
};

cargar();

const restar = () => {

    if (contar > 0) {
        contar--;
        actualizar();
    }
};

const sumar = () => {

    if (contar < Number(productojson.stock)) {
        contar++;
        actualizar();
    } else {
        alert("Stock máximo");
    }
};

const actualizar = () => {

    document.getElementById("contador").textContent = contar;

    document.getElementById("total").textContent =
        Number(productojson.precio) * contar;
};

const agregar = () => {

    if (contar === 0) {
        alert("Ingrese la cantidad de productos");
        return;
    }

    let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

    let productoExistente = carrito.find(
        p => p.id === productojson.id
    );

    if (productoExistente) {

        if (productoExistente.cantidad + contar > Number(productojson.stock)) {
            alert("Stock máximo");
            return;
        }

        productoExistente.cantidad += contar;

    } else {

        let productonuevo = {
            id: productojson.id,
            imagen: productojson.imagen,
            nombre: productojson.nombre,
            cantidad: contar,
            precio: Number(productojson.precio),
            stock: Number(productojson.stock)
        };

        carrito.push(productonuevo);
    }

    localStorage.setItem("carrito", JSON.stringify(carrito));

    window.location.href = "carrito.html";
};

const vercarrito = () => {

    let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

    let contadorcarrito = document.getElementById("contadorcarrito");

    if (contadorcarrito) {

        let cantidadtotal = carrito.reduce(
            (total, producto) => total + producto.cantidad,
            0
        );

        contadorcarrito.textContent = cantidadtotal;

        contadorcarrito.style.display =
            cantidadtotal > 0 ? "block" : "none";
    }
};

vercarrito();
