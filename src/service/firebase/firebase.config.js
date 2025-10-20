 // Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
 // Import the functions you need from the SDKs you need
 
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCU2I0N3c3gdT4QJ5Zlg7gcDknWk_tt5j8",
  authDomain: "jadoo-ebe42.firebaseapp.com",
  projectId: "jadoo-ebe42",
  storageBucket: "jadoo-ebe42.firebasestorage.app",
  messagingSenderId: "987063305119",
  appId: "1:987063305119:web:e5f4cabf7e0e884cf2b3aa",
  measurementId: "G-D836VSXG7M"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth(app)