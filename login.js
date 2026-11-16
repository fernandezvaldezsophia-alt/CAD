import { auth, provider } from "./firebase-config.js";
import { signInWithPopup, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.13.2/firebase-auth.js";


document.getElementById("btnLogin").onclick = () => signInWithPopup(auth, provider);
document.getElementById("btnLogout").onclick = () => signOut(auth);

