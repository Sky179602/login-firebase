import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

export const environment = {
  firebase: {
    apiKey: 'AIzaSyA_rNY5yGoFKgM6MD8I2wOL6hI3uAxwKPE',
    authDomain: 'dev-app-5c677.firebaseapp.com',
    projectId: 'dev-app-5c677',
    storageBucket: 'dev-app-5c677.firebasestorage.app',
    messagingSenderId: '251593119290',
    appId: '1:251593119290:web:284aa6ac1470e940ee4703',
  },
};
const app = initializeApp(environment.firebase);

export const auth = getAuth(app);
export const firestore = getFirestore(app);
