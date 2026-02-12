import { TouchableOpacity, Text } from "react-native";
import { useThemeStore } from "../../stores/useThemeStore";
import { Feather } from "@expo/vector-icons";

type ThemeButtonProps = {
    color?: string;
};

export default function ThemeButton({ color = "black" }: ThemeButtonProps) {
    const { dark, toggleTheme } = useThemeStore();
    return (
        <TouchableOpacity onPress={toggleTheme}>
            <Feather
                name={dark ? "sun" : "moon"}
                size={26}
                color={color}
            />
        </TouchableOpacity>
    );
}
