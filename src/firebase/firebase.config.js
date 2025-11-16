import { getAuth } from "firebase/auth";
import { initializeApp } from "firebase/app";

const firebaseConfig = {
  apiKey: "AIzaSyDsga93VQjQFvftTUbG_BctCNsmVnblRpM",
  authDomain: "smart-deals-application.firebaseapp.com",
  projectId: "smart-deals-application",
  storageBucket: "smart-deals-application.firebasestorage.app",
  messagingSenderId: "498957795902",
  appId: "1:498957795902:web:a5347f43f14fe1ae17476f",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
