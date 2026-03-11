import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, GithubAuthProvider } from "firebase/auth";

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAK02j-K-i872ec0Do68MwRYPwRIarwBBY",
  authDomain: "learnoset-c85eb.firebaseapp.com",
  databaseURL: "https://learnoset-c85eb-default-rtdb.firebaseio.com",
  projectId: "learnoset-c85eb",
  storageBucket: "learnoset-c85eb.firebasestorage.app",
  messagingSenderId: "617156974670",
  appId: "1:617156974670:web:1764a4bb0461fb7feccb1f"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Authentication
export const auth = getAuth(app);

// Providers
export const googleProvider = new GoogleAuthProvider();
export const githubProvider = new GithubAuthProvider();

export default app;