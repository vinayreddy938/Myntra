// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics"; 
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBkmZItQUQPDgVr54Ly3Oxx7TZAzsLKAzg",
  authDomain: "sign-in-f7213.firebaseapp.com",
  projectId: "sign-in-f7213",
  storageBucket: "sign-in-f7213.firebasestorage.app",
  messagingSenderId: "927911164399",
  appId: "1:927911164399:web:86a299379bfceb8055de1a",
  measurementId: "G-DC98DPG13Y"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth();
export const db = getFirestore(app);
export default app;
