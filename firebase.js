// firebase.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js";
import { 
  getAuth, 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged 
} from "https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyCF0jyVx0rpRK4mTtBH5tRoHS9A8VwrHE0",
  authDomain: "website1-e1d59.firebaseapp.com",
  projectId: "website1-e1d59",
  storageBucket: "website1-e1d59.appspot.com",   // ✅ correct
  messagingSenderId: "635384008511",
  appId: "1:635384008511:web:fedd977ca9d83b5eda8d8a",
  measurementId: "G-P4R0XYCWKQ"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

export { auth, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, onAuthStateChanged };
