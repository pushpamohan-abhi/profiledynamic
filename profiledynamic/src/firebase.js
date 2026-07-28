// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAKa-B_PRpvJ7RewEwC9eWLZ3k94WmE4EI",
  authDomain: "profile-bb62d.firebaseapp.com",
  projectId: "profile-bb62d",
  storageBucket: "profile-bb62d.firebasestorage.app",
  messagingSenderId: "972212445460",
  appId: "1:972212445460:web:6aab39508562ae3a186201",
  measurementId: "G-1PTXS51965"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);