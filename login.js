import { auth, provider } from "./firebase-config.js";
import { signInWithPopup, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.13.2/firebase-auth.js";


document.getElementById("btnLogin").onclick = () => signInWithPopup(auth, provider);
document.getElementById("btnLogout").onclick = () => signOut(auth);


import { auth, provider } from "./firebase-config.js";

import {
    signInWithPopup,
    signOut,
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.13.2/firebase-auth.js";

const btnLogin = document.getElementById("btnLogin");
const btnLogout = document.getElementById("btnLogout");

const sesionCerrada = document.getElementById("sesionCerrada");
const sesionIniciada = document.getElementById("sesionIniciada");

const usuario = document.getElementById("usuario");
const correoUsuario = document.getElementById("correoUsuario");
const fotoUsuario = document.getElementById("fotoUsuario");
const mensaje = document.getElementById("mensajeLogin");


// INGRESAR CON GOOGLE

btnLogin.addEventListener("click", async () => {

    try {

        mensaje.textContent = "";
        btnLogin.disabled = true;
        btnLogin.textContent = "Ingresando...";

        await signInWithPopup(auth, provider);

    } catch (error) {

        console.error("Error al ingresar:", error);

        mensaje.textContent = "No se pudo iniciar sesión. Intentá nuevamente.";

    } finally {

        btnLogin.disabled = false;
        btnLogin.innerHTML = `
            <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
                 alt="Google">
            Continuar con Google
        `;

    }

});


// CERRAR SESIÓN

btnLogout.addEventListener("click", async () => {

    try {

        await signOut(auth);
        mensaje.textContent = "";

    } catch (error) {

        console.error("Error al cerrar sesión:", error);
        mensaje.textContent = "No se pudo cerrar la sesión.";

    }

});


// COMPROBAR SI HAY UN USUARIO CONECTADO

onAuthStateChanged(auth, (user) => {

    if (user) {

        sesionCerrada.style.display = "none";
        sesionIniciada.style.display = "block";

        usuario.textContent = user.displayName || "Usuario CAD";
        correoUsuario.textContent = user.email || "";

        fotoUsuario.src = user.photoURL ||
            "https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/user.svg";

    } else {

        sesionCerrada.style.display = "block";
        sesionIniciada.style.display = "none";

    }

});
