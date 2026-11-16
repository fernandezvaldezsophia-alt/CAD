
const formulario = document.getElementById("formContacto");

formulario.addEventListener("submit", (e) => {

    e.preventDefault();

    const nombre = document.getElementById("nombre").value;
    const email = document.getElementById("email").value;
    const asunto = document.getElementById("asunto").value;
    const mensaje = document.getElementById("mensaje").value;

    const correoCAD = "TU_CORREO@EJEMPLO.COM";

    const cuerpo = `
Nombre: ${nombre}
Correo: ${email}

Mensaje:
${mensaje}
    `;

    const enlace = `mailto:${correoCAD}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(cuerpo)}`;

    document.getElementById("respuestaContacto").textContent =
        "Se abrirá tu aplicación de correo para enviar el mensaje.";

    window.location.href = enlace;

});
