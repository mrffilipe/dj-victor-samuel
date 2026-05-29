import { type FirebaseOptions, initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig: FirebaseOptions = {
	apiKey: "AIzaSyCwQaG0mz9aowyMZOlt26H5dsQpOh7W65U",
	authDomain: "dj-victor-samuel-v2.firebaseapp.com",
	projectId: "dj-victor-samuel-v2",
	storageBucket: "dj-victor-samuel-v2.firebasestorage.app",
	messagingSenderId: "579170143629",
	appId: "1:579170143629:web:6b6ee0d313e3d2c960c1c4",
	measurementId: "G-X8PPC8FBCL",
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
