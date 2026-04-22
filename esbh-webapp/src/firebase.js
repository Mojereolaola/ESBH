import { initializeApp } from "firebase/app"
import { getAuth } from "firebase/auth"

const firebaseConfig = {
  apiKey: "AIzaSyBrl_JSEK1iDGVBH2LU_Q8LAA96IdN0Ks8",
  authDomain: "esbh-webapp.firebaseapp.com",
  projectId: "esbh-webapp",
  storageBucket: "esbh-webapp.firebasestorage.app",
  messagingSenderId: "529203342101",
  appId: "1:529203342101:web:15242ad82c0730d82c971c"

}

const app = initializeApp(firebaseConfig)

export const auth = getAuth(app)