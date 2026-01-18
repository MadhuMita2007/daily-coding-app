import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAI4UFFBRIUOssUg6dyQ5Me0M-BWuetdSI",
  authDomain: "dailycodingapp-64921.firebaseapp.com",
  projectId: "dailycodingapp-64921",
  storageBucket: "dailycodingapp-64921.firebasestorage.app",
  messagingSenderId: "186181800744",
  appId: "1:186181800744:web:2ace0c8794a7c34ddcb61d"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

