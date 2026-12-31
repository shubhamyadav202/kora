// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "kora-a9fbc.firebaseapp.com",
  projectId: "kora-a9fbc",
  storageBucket: "kora-a9fbc.firebasestorage.app",
  messagingSenderId: "78533538784",
  appId: "1:78533538784:web:2510389c2e8dc782ff7185",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
