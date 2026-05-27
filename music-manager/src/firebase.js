import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAO7epuYpgefD4exvT3p2UEhEs0qx34PuM",
  authDomain: "izangomez-40ee3.firebaseapp.com",
  projectId: "izangomez-40ee3",
  storageBucket: "izangomez-40ee3.firebasestorage.app",
  messagingSenderId: "361397179684",
  appId: "1:361397179684:web:17efe6e70b41b7f347cfb1"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);