import { Pressable, Text, View, Image, TextStyle } from "react-native";

type ButtonProps = {
    title: string;
    onPress: () => void;
    bg?: string;
    color?: string;
    fontSize?: number;
    fontWeight?: TextStyle["fontWeight"];
    icon?: React.ReactNode;
    iconLeft?: React.ReactNode;
    image?: React.ReactNode;
    style?: object;
};

export default function ImageButton({
    title, onPress,
    bg = "#1EBB1E",
    color = "white",
    fontSize = 20,
    fontWeight = "bold",
    icon,
    iconLeft,
    image,
    style,
}: ButtonProps) {
    return (
        <Pressable
            onPress={onPress}
            style={({ pressed }) => [
                {
                    backgroundColor: pressed ? "#cae4caff" : bg, // ganti warna saat tekan
                    paddingVertical: 14,
                    paddingHorizontal: 24,
                    borderRadius: 10,
                    borderColor: "#cfcfcfff",
                    justifyContent: "center",
                    borderWidth: 1,
                    marginTop: 15,
                },
                style
            ]}
        >
            <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", width: "100%" }}>
                <View style={{ flexDirection: "row", alignItems: "center" }}>
                    {iconLeft && <View style={{ marginRight: 10 }}>{iconLeft}</View>}
                    {image && <View style={{ marginRight: 5 }}>{image}</View>}
                    <Text style={{ color, fontWeight, fontSize }}>{title}</Text>
                </View>
                {icon && <View>{icon}</View>}
            </View>
        </Pressable>
    );
}
