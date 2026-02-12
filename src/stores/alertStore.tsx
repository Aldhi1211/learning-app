import { create } from "zustand";

type AlertState = {
    visible: boolean;
    title?: string;
    message: string;
    showAlert: (message: string, title?: string) => void;
    hideAlert: () => void;
};

export const useAlertStore = create<AlertState>((set) => ({
    visible: false,
    title: "Oops",
    message: "",
    showAlert: (message, title) =>
        set({ visible: true, message, title }),
    hideAlert: () =>
        set({ visible: false, message: "" }),
}));
