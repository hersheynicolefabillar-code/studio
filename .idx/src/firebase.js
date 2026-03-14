import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyD738u3ndmkeVl1Q2lnsGvEbjDQ7yeFJBg",
  authDomain: "neu-library-visitor-a1ca6.firebaseapp.com",
  projectId: "neu-library-visitor-a1ca6",
  storageBucket: "neu-library-visitor-a1ca6.firebasestorage.app",
  messagingSenderId: "971822871081",
  appId: "1:971822871081:web:a6ff62ad46619dce556238"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();
export const db = getFirestore(app);
