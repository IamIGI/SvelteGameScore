import { getApps, initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: 'AIzaSyCDpFtf6TGgTx6qhr1xcDDKtEWr6p1JXAo',
  authDomain: 'sv5gamescore-b2b81.firebaseapp.com',
  projectId: 'sv5gamescore-b2b81',
  storageBucket: 'sv5gamescore-b2b81.firebasestorage.app',
  messagingSenderId: '83050691235',
  appId: '1:83050691235:web:9be2f0ffc97957324e1d16',
  measurementId: 'G-3FRS0QK655',
};

if (getApps().length === 0) {
  const app = initializeApp(firebaseConfig);
}

const DB = getFirestore();
const AUTH = getAuth();

export { DB, AUTH };
