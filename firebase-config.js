import { initializeApp } from "https://www.gstatic.com/firebasejs/10.13.2/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.13.2/firebase-firestore.js";
import { getAuth, GoogleAuthProvider } from "https://www.gstatic.com/firebasejs/10.13.2/firebase-auth.js";



const firebaseConfig = {
  apiKey: "AIzaSyAw68n02o_pR7-pZT6FFjOqHPdi6oP-iWM",
  authDomain: "ca-dulces.firebaseapp.com",
  projectId: "ca-dulces",
  storageBucket: "ca-dulces.firebasestorage.app",
  messagingSenderId: "605638655200",
  appId: "1:605638655200:web:b90a9d915558e5c3c6a485"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();