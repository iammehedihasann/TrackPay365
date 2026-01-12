// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyD8171YYWec4jicMIjFhoqno3pfzf1gC78",
  authDomain: "funding-store.firebaseapp.com",
  projectId: "funding-store",
  storageBucket: "funding-store.firebasestorage.app",
  messagingSenderId: "496884136418",
  appId: "1:496884136418:web:535600be5859b69b61e1bb",
  measurementId: "G-G2F676XJMN",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
