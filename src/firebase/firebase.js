// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore"
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCQtn0-unCNvvxsvwe3t9bPZ9r83R5Xn2Y",
  authDomain: "olx-clone-913a1.firebaseapp.com",
  projectId: "olx-clone-913a1",
  storageBucket: "olx-clone-913a1.firebasestorage.app",
  messagingSenderId: "719047062127",
  appId: "1:719047062127:web:44ae3ca25ee88bbd62d39a"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);