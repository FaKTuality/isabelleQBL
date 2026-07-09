// ============================================================
// REPLACE THIS with the config object from your Firebase project.
//
// How to get it:
// 1. Go to https://console.firebase.google.com
// 2. Create a project (or open an existing one)
// 3. Click the "</>" (web app) icon to register a web app
// 4. Firebase will show you a config object like the one below —
//    copy/paste it here, replacing everything inside firebaseConfig.
// 5. In the Firebase console, go to Build > Firestore Database
//    and click "Create database" (start in test mode is fine
//    while you're building — see README.md for production rules).
// ============================================================

const firebaseConfig = {
  apiKey: "AIzaSyDvi_6W0MW8__yTRnCN5VaP66ZwYM3jXLU",
  authDomain: "isabelleqbl.firebaseapp.com",
  projectId: "isabelleqbl",
  storageBucket: "isabelleqbl.firebasestorage.app",
  messagingSenderId: "896596761803",
  appId: "1:896596761803:web:5ebe8f52b6b2efa6930f4e"
};

firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();


