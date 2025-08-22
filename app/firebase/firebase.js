import { firebase } from '@firebase/app';
import ReduxSagaFirebase from 'firebase-redux-saga';

import '@firebase/auth';
import '@firebase/database';
import '@firebase/storage';

import firebaseConfig from './config';

const firebaseApp = firebase.initializeApp(firebaseConfig);

export const firebaseDb = firebase.database();
export const firebaseSocialAuth = firebase.auth();
export const rsf = new ReduxSagaFirebase(firebaseApp);
export const firebaseAuth = rsf.auth;

/* eslint-disable eqeqeq */
/* eslint-enable eqeqeq */

console.log(process.env.USE_FIRESTORE_EMULATOR);
if (process.env.USE_FIRESTORE_EMULATOR === 'true') {
  console.log('Using Firebase Emulator:' + process.env.USE_FIRESTORE_EMULATOR);
  firebaseSocialAuth.useEmulator('http://127.0.0.1:9099');
  firebaseDb.useEmulator('http://127.0.0.1:9000');
}
export default firebaseApp;
