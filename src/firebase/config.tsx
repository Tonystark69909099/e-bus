import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  // Replace with your Firebase config
 apiKey: "AIzaSyDFkrTW4B4eepebwx8tafnagBfnMx0l9vQ",
  authDomain: "e-bus-dbc4f.firebaseapp.com",
  projectId: "e-bus-dbc4f",
  storageBucket: "e-bus-dbc4f.firebasestorage.app",
  messagingSenderId: "644408586372",
  appId: "1:644408586372:web:5ad261caba5540c7d612d1",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export default app;