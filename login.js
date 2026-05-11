import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

// CONFIG
const firebaseConfig = {
  apiKey: "AIzaSyDhZBPEEEW__zq_81n91UixQ6ArEjxzabM",
  authDomain: "login-page-9a68b.firebaseapp.com",
  projectId: "login-page-9a68b",
  storageBucket: "login-page-9a68b.firebasestorage.app",
  messagingSenderId: "945100415062",
  appId: "1:945100415062:web:02675b78a3156b0a001bf7"
};

// INIT
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// Force account selection every time
const provider = new GoogleAuthProvider();
provider.setCustomParameters({
  prompt: "select_account"
});

// ELEMENTS
const loginBtn = document.getElementById("loginBtn");
const profile = document.getElementById("profile");
const name = document.getElementById("name");
const email = document.getElementById("email");
const logoutBtn = document.getElementById("logout");

// ✅ ONLY ONE LOGIN FUNCTION
loginBtn.addEventListener("click", async () => {
  try {
    const result = await signInWithPopup(auth, provider);

    if (result.user) {
      window.location.replace("home.html"); 
    }

  } catch (error) {
    console.log(error);
    alert("Login Failed");
  }
});

//  NO REDIRECT HERE
onAuthStateChanged(auth, (user) => {
  if (user) {
    profile.style.display = "block";
    loginBtn.style.display = "none";

    name.innerText = user.displayName;
    email.innerText = user.email;

  } else {
    profile.style.display = "none";
    loginBtn.style.display = "block";
  }
});

// LOGOUT
logoutBtn.addEventListener("click", async () => {
  await signOut(auth);
});