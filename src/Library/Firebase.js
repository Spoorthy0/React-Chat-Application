// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_API_KEY,
  authDomain: "reactchatapp-b8d99.firebaseapp.com",
  projectId: "reactchatapp-b8d99",
  storageBucket: "reactchatapp-b8d99.firebasestorage.app",
  messagingSenderId: "897344917681",
  appId: "1:897344917681:web:1ba33e73f3654963dcd290"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth= getAuth(app);
export const db= getFirestore(app);
export const storage=getStorage(app);