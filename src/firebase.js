import { initializeApp } from "firebase/app";
import { getAuth,GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAA1mWFPMFTeukADlT_0YwznIsx89tSxQk",
  authDomain: "moviemate-2743f.firebaseapp.com",
  projectId: "moviemate-2743f",
  storageBucket: "moviemate-2743f.firebasestorage.app",
  messagingSenderId: "65927002963",
  appId: "1:65927002963:web:421c3899a27070aaaabfa6"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

// ⭐ Add these
export const googleProvider = new GoogleAuthProvider();
// export const facebookProvider = new FacebookAuthProvider();