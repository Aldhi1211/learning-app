// src/components/BackButton.tsx
import { TouchableOpacity } from "react-native";
import { Feather } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";

type BackButtonProps = {
    color?: string;
    size?: number;
    style?: object;
};

export default function BackButton({ color = "black", size = 28, style = {} }: BackButtonProps) {
    const navigation = useNavigation<any>();

    return (
        <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={[{ marginBottom: 32 }, style]}
        >
            <Feather name="arrow-left" size={size} color={color} />
        </TouchableOpacity>
    );
}
