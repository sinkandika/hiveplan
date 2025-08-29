import { getFirestore } from "firebase/firestore";
import { initializeApp } from "firebase/app";

const firebaseConfig = {
  apiKey: "AIzaSyCewvwTRz3H3FtXHw4AECXR581DlojNYaY",
  authDomain: "hiveplanweb.firebaseapp.com",
  projectId: "hiveplanweb",
  storageBucket: "hiveplanweb.appspot.com",
  messagingSenderId: "780258630145",
  appId: "1:780258630145:web:413d31c68b02d7dd3ffe00",
  measurementId: "G-DCMB53S0GF"
};

export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);