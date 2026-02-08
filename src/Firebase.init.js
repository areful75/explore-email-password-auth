// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCipf0Sp3wGQWstsnk5GlU9pkNNv9tSOY0",
  authDomain: "explore-email-password-a-487cb.firebaseapp.com",
  projectId: "explore-email-password-a-487cb",
  storageBucket: "explore-email-password-a-487cb.firebasestorage.app",
  messagingSenderId: "330715173121",
  appId: "1:330715173121:web:43fc8b5f645adb916bcb00"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
