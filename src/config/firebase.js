// Import Firebase core
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

// Import Firebase services you want
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Firebase configuration (KEEP THIS AS IT IS)
const firebaseConfig = {
  apiKey: "AIzaSyAOJvgQBV5lDwiLpKo9wKAFbKlP-N9zOO8",
  authDomain: "cryptohub-realtime-analysis.firebaseapp.com",
  projectId: "cryptohub-realtime-analysis",
  storageBucket: "cryptohub-realtime-analysis.firebasestorage.app",
  messagingSenderId: "480876644784",
  appId: "1:480876644784:web:e09139a00d593ab8f5ee75",
  measurementId: "G-G4XK732GJL"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize services
export const analytics = getAnalytics(app);
export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;