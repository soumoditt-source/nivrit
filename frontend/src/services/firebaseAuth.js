import { initializeApp } from "firebase/app";
import { getAuth, signInWithPhoneNumber, RecaptchaVerifier, signOut } from "firebase/auth";

const firebaseConfig = {
    apiKey: "REPLACE_ME",
    authDomain: "REPLACE_ME",
    projectId: "REPLACE_ME",
    // add rest if you use
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

export function signInWithPhone() {
    return new Promise((resolve, reject) => {
        // For quick demo: return a mock user
        resolve({ uid: "demo-user", phone: "+91-99999-00000" });
        // For production: implement Recaptcha and signInWithPhoneNumber
    });
}

export function signOutCurrent() {
    try { signOut(auth); } catch (e) { }
}
