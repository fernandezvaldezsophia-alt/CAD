function actualizarContadorCarrito() {
    const contador = document.getElementById("contadorcarrito");
    if (!contador) return;

    const total = parseInt(localStorage.getItem("contadorcarrito")) || 0;

    if (total > 0) {
        contador.textContent = total;
        contador.style.display = "block";
    } else {
        contador.style.display = "none";
    }
}

document.addEventListener("DOMContentLoaded", actualizarContadorCarrito);
window.addEventListener("storage", actualizarContadorCarrito);