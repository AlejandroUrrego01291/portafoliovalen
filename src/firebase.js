 // src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// TU CONFIGURACIÓN (PEGA AQUÍ)
const firebaseConfig = {
  apiKey: "AIzaSyAKjif4nJINFHLIp4GxzTuw9mWgoXtV71Q",
  authDomain: "portafolio-fotografia-f6aaa.firebaseapp.com",
  projectId: "portafolio-fotografia-f6aaa",
  storageBucket: "portafolio-fotografia-f6aaa.firebasestorage.app",
  messagingSenderId: "793112983725",
  appId: "1:793112983725:web:8164feddc63dbde928ae24"
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);