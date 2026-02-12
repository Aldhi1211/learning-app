import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCmneZRxp5r6rh-Y1OllFfxQ1Mzf6tBrmY",
  authDomain: "sprazy-chat.firebaseapp.com",
  projectId: "sprazy-chat",
  storageBucket: "sprazy-chat.firebasestorage.app",
  messagingSenderId: "653300578346",
  appId: "1:653300578346:web:d8b0f767c16cfca6972b53",
  measurementId: "G-NRXFGQZ29T"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);



// // Import the functions you need from the SDKs you need
// import { initializeApp } from "firebase/app";
// import { getAnalytics } from "firebase/analytics";
// // TODO: Add SDKs for Firebase products that you want to use
// // https://firebase.google.com/docs/web/setup#available-libraries

// // Your web app's Firebase configuration
// // For Firebase JS SDK v7.20.0 and later, measurementId is optional
// const firebaseConfig = {
//   apiKey: "AIzaSyCmneZRxp5r6rh-Y1OllFfxQ1Mzf6tBrmY",
//   authDomain: "sprazy-chat.firebaseapp.com",
//   projectId: "sprazy-chat",
//   storageBucket: "sprazy-chat.firebasestorage.app",
//   messagingSenderId: "653300578346",
//   appId: "1:653300578346:web:d8b0f767c16cfca6972b53",
//   measurementId: "G-NRXFGQZ29T"
// };

// // Initialize Firebase
// const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);  