// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD--kU42fVtImAuZO2DPWcGWImzxCfmzJc",
  authDomain: "profiledynamic-f93ff.firebaseapp.com",
  projectId: "profiledynamic-f93ff",
  storageBucket: "profiledynamic-f93ff.firebasestorage.app",
  messagingSenderId: "520108890565",
  appId: "1:520108890565:web:df8cf36ab2a8b0d872d3ac"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);