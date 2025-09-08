import {initializeApp} from 'firebase/app'
import { GoogleAuthProvider, getAuth } from "firebase/auth";
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_KEY,
  authDomain: "fitnest-d8f32.firebaseapp.com",
  projectId: "fitnest-d8f32",
  storageBucket: "fitnest-d8f32.firebasestorage.app",
  messagingSenderId: "407582453769",
  appId: "1:407582453769:web:fadd36f002005cb801c8d8"
};

const app = initializeApp(firebaseConfig);
const auth=getAuth(app)
const provider = new GoogleAuthProvider()

export {auth,provider}