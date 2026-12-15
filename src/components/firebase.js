// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

export const firebaseConfig = {
  apiKey: "AIzaSyDW8vzpQapgBNjipbKGV1xM2w16tqLlFC0",
  authDomain: "my-project-e2329.firebaseapp.com",
  projectId: "my-project-e2329",
  storageBucket: "my-project-e2329.firebasestorage.app",
  messagingSenderId: "749569168826",
  appId: "1:749569168826:web:b69360083fbae72a1d3983",
  measurementId: "G-J5F42NH8T7"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
