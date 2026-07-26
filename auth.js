import { auth } from "./firebase-config.js";
import {
  onAuthStateChanged,
  signOut
} from "https://www.gstatic.com/firebasejs/12.16.0/firebase-auth.js";

const page = window.location.pathname.split("/").pop() || "index.html";

onAuthStateChanged(auth, (user) => {
  if (!user && page !== "login.html") {
    window.location.replace("login.html");
    return;
  }

  if (user && page === "login.html") {
    window.location.replace("index.html");
  }
});

window.MyBudgetAuth = {
  logout: async () => {
    await signOut(auth);
    window.location.replace("login.html");
  }
};
