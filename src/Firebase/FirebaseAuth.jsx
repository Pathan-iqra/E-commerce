{
  /*import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDfxqGczfVHTmbPcVgdq9qTJjBgDmSoVO0",
  authDomain: "e-commerce-c9b3f.firebaseapp.com",
  projectId: "e-commerce-c9b3f",
  storageBucket: "e-commerce-c9b3f.appspot.com", // ✅ fixed here
  messagingSenderId: "460082544572",
  appId: "1:460082544572:web:a5de00148ae8e8980e75b9",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Always pass app here
const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db };*/
}

import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDfxqGczfVHTmbPcVgdq9qTJjBgDmSoVO0",
  authDomain: "e-commerce-c9b3f.firebaseapp.com",
  projectId: "e-commerce-c9b3f",
  storageBucket: "e-commerce-c9b3f.firebasestorage.app",
  messagingSenderId: "460082544572",
  appId: "1:460082544572:web:a5de00148ae8e8980e75b9",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth();
const db = getFirestore(app);

export { app, auth, db };
