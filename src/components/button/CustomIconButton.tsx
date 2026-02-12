// src/components/BackButton.tsx
import { TouchableOpacity } from "react-native";
import { Feather } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";

type BackButtonProps = {
    onPress: () => void;
    icon: React.ReactNode; // misal icon di kiri atau kanan
    color?: string;
    size?: number;
    style?: object;
};

export default function CustomIconButton({ icon, onPress, style = {} }: BackButtonProps) {
    return (
        <TouchableOpacity
            onPress={onPress}
            style={[style]}
        >
            {icon}
        </TouchableOpacity>
    );
}
