import { initializeApp } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDaDQgSr24E2leWvTy3SqCiRWEeBbrG1p0",
  authDomain: "MyBudget.firebaseapp.com",
  projectId: "MyBudget",
  storageBucket: "MyBudget.firebasestorage.app",
  messagingSenderId: "158847520143",
  appId: "1:158847520143:web:fccaf77c7b2c2dc0794ffa",
  measurementId: "G-W7MJTBZFB8"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
