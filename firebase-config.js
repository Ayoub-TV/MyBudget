import { initializeApp } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-firestore.js";

  const firebaseConfig = {
    apiKey: "AIzaSyB4D5yQ4NsGlPp2ii0_tPgKAJdhqBj0Nwo",
    authDomain: "mybudget-eb3ae.firebaseapp.com",
    projectId: "mybudget-eb3ae",
    storageBucket: "mybudget-eb3ae.firebasestorage.app",
    messagingSenderId: "193500575142",
    appId: "1:193500575142:web:008ed83815f70b49ef0b67",
    measurementId: "G-XG1YWXW477"
  };

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

