import { TouchableOpacity, Text, View, Image } from "react-native";

type ButtonProps = {
    title: string;
    onPress: () => void;
    bg?: string;
    color?: string;
    fontSize?: number;
    icon?: React.ReactNode;
};

export default function Button({
    title, onPress,
    bg = "#1EBB1E",
    color = "white",
    fontSize = 20,
    icon,
}: ButtonProps) {
    return (
        <TouchableOpacity
            activeOpacity={0.7}
            onPress={onPress}
            style={{
                backgroundColor: bg,
                paddingVertical: 14,
                paddingHorizontal: 24,
                borderRadius: 10,
                alignItems: "center",
            }}
        >
            <View style={{ flexDirection: "row", alignItems: "center" }}>
                {icon && <View style={{ marginRight: 10 }}>{icon}</View>}
                <Text style={{ color, fontWeight: "bold", fontSize }}>{title}</Text>
            </View>
        </TouchableOpacity>
    );
}
