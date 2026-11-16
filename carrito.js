
let productosel = localStorage.getItem("carrito");
let productojson = JSON.parse(productosel) || [];

let contadortotal = 0;
let totalapagar = 0;

const cargar = () => {

    let lista = document.getElementById("lista");

    lista.innerHTML = "";

    contadortotal = 0;
    totalapagar = 0;

    for (let producto of productojson) {

        let parrafo = document.createElement("tr");

        parrafo.innerHTML = `
    <td>
        <img src="${producto.imagen}" width="50" alt="${producto.nombre}">
    </td>

    <td>${producto.nombre}</td>

    <td>${producto.cantidad}</td>

    <td>$ ${(Number(producto.precio) * Number(producto.cantidad)).toFixed(2)}</td>

    <td>
        <button class="btnEliminar">Eliminar</button>
    </td>
`;

        parrafo.querySelector(".btnEliminar").addEventListener("click", () => {
            eliminarProducto(producto.id);
        });

        contadortotal += Number(producto.cantidad);

        totalapagar += Number(producto.precio) * Number(producto.cantidad);

        lista.appendChild(parrafo);
    }

    if (productojson.length === 0) {

        lista.innerHTML = `
            <tr>
                <td colspan="5">Tu carrito está vacío.</td>
            </tr>
        `;
    }

    document.getElementById("contadorcarrito").innerHTML = contadortotal;

    document.getElementById("totalapagar").innerHTML =
        "Precio Total: $ " + totalapagar.toFixed(2);

    document.getElementById("finalizarcompra").disabled =
        productojson.length === 0;

    localStorage.setItem("contadorcarrito", contadortotal);
};

cargar();

const vercarrito = () => {

    let carrito = JSON.parse(localStorage.getItem("carrito"));

    if (carrito != null && carrito.length > 0) {
        document.getElementById("contadorcarrito").style.display = "block";
    }
};

vercarrito();

const eliminarProducto = (idproductoeliminar) => {

    alert("Estás a punto de borrar un producto del carrito.");

    productojson = productojson.filter(
        producto => producto.id !== idproductoeliminar
    );

    localStorage.setItem("carrito", JSON.stringify(productojson));

    cargar();
};

const finalpago = () => {

    if (productojson.length === 0) {
        alert("Tu carrito está vacío.");
        return;
    }

    alert("¡Gracias por tu compra en C.A Dulces! Compra registrada como simulación.");

    productojson = [];

    localStorage.setItem("carrito", JSON.stringify(productojson));

    cargar();
};

let boton = document.getElementById("finalizarcompra");

boton.addEventListener("click", finalpago);
