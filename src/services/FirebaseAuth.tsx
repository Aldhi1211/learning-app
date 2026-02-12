import { doc, serverTimestamp, setDoc } from "firebase/firestore";
import { auth } from "../config/firebase";
import { db } from "../config/firebase";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut } from "firebase/auth";


export async function register(
    email: string,
    password: string,
    username: string
) {
    const res = await createUserWithEmailAndPassword(auth, email, password);
    const user = res.user;

    try {
        await setDoc(doc(db, "users", user.uid), {
            email: user.email,
            username: username.trim().toLowerCase(),
            onboardingCompleted: false,
            targetLanguage: null,
            level: null,
            createdAt: serverTimestamp(),
        });

        return user;
    } catch (err) {
        // rollback auth user biar gak yatim
        await user.delete();
        console.log("Rollback user auth karena gagal bikin doc user : error=", err);
        throw err;
    }
}

// export const register = async (email: string, password: string) => {
//     return await createUserWithEmailAndPassword(auth, email, password);
// };

export const login = async (email: string, password: string) => {
    return await signInWithEmailAndPassword(auth, email, password);
};

export const logout = () => signOut(auth);
