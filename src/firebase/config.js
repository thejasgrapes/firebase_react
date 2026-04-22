import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import { getAnalytics } from "firebase/analytics";

// Your web app's Firebase configuration
// REPLACE THESE WITH YOUR OWN CREDENTIALS FROM FIREBASE CONSOLE
const firebaseConfig = {
  apiKey: "AIzaSyB5rh1UV4UQCc7thYfRut0XDMhuPb8RCTs",
  authDomain: "ecom-5e257.firebaseapp.com",
  projectId: "ecom-5e257",
  storageBucket: "ecom-5e257.firebasestorage.app",
  messagingSenderId: "346439921433",
  appId: "1:346439921433:web:4df988187eec12956a1f88",
  measurementId: "G-6PFQL0FLMD"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

let analytics;
try {
  analytics = getAnalytics(app);
} catch (err) {
  console.warn("Firebase Analytics could not be initialized:", err);
}

export { analytics };
export default app;
