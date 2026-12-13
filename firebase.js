
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyBXMLcFOIbZ4ieWxCIZaCPXdg1JAk4ifN0",
  authDomain: "fir-authentication-setup-eee39.firebaseapp.com",
  projectId: "fir-authentication-setup-eee39",
  storageBucket: "fir-authentication-setup-eee39.firebasestorage.app",
  messagingSenderId: "124917268185",
  appId: "1:124917268185:web:9fb0a3bcc1fa795da788c8",
  measurementId: "G-73HNEPWVHE"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
