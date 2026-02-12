// src/stores/authStore.ts
import { create } from "zustand";
import { register } from "../services/FirebaseAuth"; // import dari firebaseAuth.ts
import type { User } from "firebase/auth";

type AuthStore = {
    user: User | null;
    registerUser: (email: string, password: string) => Promise<void>;
};

export const useAuth = create<AuthStore>((set) => ({
    user: null,
    registerUser: async (email, password) => {
        try {
            console.log("registerUser dipanggil", email);
            const res = await register(email, password); // dari FirebaseAuth.ts
            console.log("res", res);
            set({ user: res.user });
        } catch (e) {
            throw e;
        }
    }

}));
