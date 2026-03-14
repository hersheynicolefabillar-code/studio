import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyB67DuvigZYTl3dzs1gf9EwbRegsPQ5iew",
  authDomain: "studio-444761314-399c9.firebaseapp.com",
  projectId: "studio-444761314-399c9",
  storageBucket: "studio-444761314-399c9.firebasestorage.app",
  messagingSenderId: "57012815353",
  appId: "1:57012815353:web:9ba4d966c31b0422b0e928"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();
export const db = getFirestore(app);
