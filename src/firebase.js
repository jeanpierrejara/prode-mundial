import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyC7SUKUVIQA6Y7tEDx56QQZ-Y1XYOSUKO8",
  authDomain: "prode-mundial-4f246.firebaseapp.com",
  projectId: "prode-mundial-4f246",
  storageBucket: "prode-mundial-4f246.firebasestorage.app",
  messagingSenderId: "1045527302650",
  appId: "1:1045527302650:web:889d2c7000be96775cd443"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);