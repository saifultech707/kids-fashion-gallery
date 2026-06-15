import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyBQL0tdcXyIhkPCGHihHLiTWWy5-ALPlPU",
  authDomain: "kids-fashion-gallery.firebaseapp.com",
  projectId: "kids-fashion-gallery",
  storageBucket: "kids-fashion-gallery.firebasestorage.app",
  messagingSenderId: "1095634772443",
  appId: "1:1095634772443:web:610983d75360886c0e07fe"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const storage = getStorage(app);