import { create } from "zustand";

type TempAuthStore = {
    email: string;
    password: string;
    name: string;
    setEmail: (email: string) => void;
    setPassword: (password: string) => void;
    setName: (name: string) => void;
    reset: () => void;
};

export const useTempAuth = create<TempAuthStore>((set) => ({
    email: "",
    password: "",
    name: "",
    setEmail: (email) => set({ email }),
    setPassword: (password) => set({ password }),
    setName: (name) => set({ name }),
    reset: () => set({ email: "", password: "", name: "" }),
}));
