// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDhsRL2DuUJqiLPAuyry48bezcGVSYvTh0",
  authDomain: "authapp-d3c82.firebaseapp.com",
  databaseURL: "https://authapp-d3c82-default-rtdb.firebaseio.com",
  projectId: "authapp-d3c82",
  storageBucket: "authapp-d3c82.firebasestorage.app",
  messagingSenderId: "638677048097",
  appId: "1:638677048097:web:bd427f3b1b6ead88257c60"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export default app;