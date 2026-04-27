// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDnaigNCHZT6UokA3Yrgq3OuMdSCql5OvM",
  authDomain: "ai-challenge-bff26.firebaseapp.com",
  projectId: "ai-challenge-bff26",
  storageBucket: "ai-challenge-bff26.firebasestorage.app",
  messagingSenderId: "795478108816",
  appId: "1:795478108816:web:396e9cd0ab12c66bc94615"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
