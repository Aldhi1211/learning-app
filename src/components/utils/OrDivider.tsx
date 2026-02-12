import { View, Text } from "react-native";

type OrDividerProps = {
    dividerColor?: string;
    textColor?: string;
    opacity?: number;
    marginVertical?: number;
};

export default function OrDivider({
    dividerColor = "gray",
    textColor = "gray",
    opacity = 0.15,
    marginVertical = 10,
}: OrDividerProps) {
    return (
        <View style={{ flexDirection: "row", alignItems: "center", marginVertical: marginVertical }}>
            {/* Garis kiri */}
            <View
                style={{
                    flex: 1,
                    height: 2,
                    backgroundColor: dividerColor,
                    opacity: opacity,
                    marginRight: 10,
                }}
            />

            {/* Tulisan OR */}
            <Text style={{ color: textColor, fontWeight: "bold", opacity: opacity }}>or</Text>

            {/* Garis kanan */}
            <View
                style={{
                    flex: 1,
                    height: 2,
                    backgroundColor: dividerColor,
                    marginLeft: 10,
                    opacity: opacity,
                }}
            />
        </View>
    );
}
