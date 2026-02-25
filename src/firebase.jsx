import { initializeApp } from "firebase/app";
import { getAuth, signInAnonymously } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// REPLACE THIS with your own config from the Firebase Console
const firebaseConfig = {
  apiKey: "AIzaSyBNn6m4i4kXd6kaMtwZxzmfay59NcK9iGM",
  authDomain: "divulge-chat.firebaseapp.com",
  projectId: "divulge-chat",
  storageBucket: "divulge-chat.firebasestorage.app",
  messagingSenderId: "332674247847",
  appId: "1:332674247847:web:15a775f5ccb0c62f66ff82"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);