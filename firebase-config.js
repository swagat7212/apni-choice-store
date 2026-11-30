
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyChdqIkO47DmnucDWvY5xoHvk4cC7XBapY",
  authDomain: "apni-choice-store.firebaseapp.com",
  projectId: "apni-choice-store",
  storageBucket: "apni-choice-store.firebasestorage.app",
  messagingSenderId: "686280314852",
  appId: "1:686280314852:web:8973c4587516af3cca41f1"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);
