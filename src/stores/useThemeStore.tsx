import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";

type ThemeState = {
    dark: boolean;
    toggleTheme: () => void;
};

export const useThemeStore = create<ThemeState>()(
    persist(
        (set) => ({
            dark: false,
            toggleTheme: () =>
                set((state) => ({
                    dark: !state.dark,
                })),
        }),
        {
            name: "theme-storage",
            storage: createJSONStorage(() => AsyncStorage),
        }
    )
);
