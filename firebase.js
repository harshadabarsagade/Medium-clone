// Firebase CDN imports
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-analytics.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// Tumhara config (same as diya hua)
const firebaseConfig = {
  apiKey: "AIzaSyCHTni22wBBdB1hA-2J63oZOZB7eTQiHfE",
  authDomain: "gen-lang-client-0125645390.firebaseapp.com",
  projectId: "gen-lang-client-0125645390",
  storageBucket: "gen-lang-client-0125645390.firebasestorage.app",
  messagingSenderId: "375101236965",
  appId: "1:375101236965:web:689dc243020c59f342560c",
  measurementId: "G-E2485T8CRL"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getFirestore(app);

console.log("Firebase Connected ✅");

