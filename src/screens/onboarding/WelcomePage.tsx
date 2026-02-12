import { SafeAreaView } from "react-native-safe-area-context";
import { View, Text, Image } from "react-native";

import { StatusBar } from "expo-status-bar";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useNavigation, useTheme } from "@react-navigation/native";

import { useThemeStore } from "../../stores/useThemeStore";
import ThemeButton from "../../components/button/Theme";
import BackButton from "../../components/button/Back";
import Feather from "@expo/vector-icons/build/Feather";
import ImageButton from "../../components/button/ImageButton";

type StackParamList = {
    Question: undefined;
};

export default function WelcomeScreen() {
    const { dark, toggleTheme } = useThemeStore();
    const navigation = useNavigation<NativeStackNavigationProp<StackParamList>>();

    const { colors } = useTheme();

    return (
        <SafeAreaView
            style={{
                flex: 1,
                backgroundColor: colors.background,
            }}
            edges={["top"]}
        >
            <StatusBar style={dark ? "light" : "dark"} />
            <View style={{
                flexDirection: "column",
                backgroundColor: colors.background,
                alignItems: "stretch",
                justifyContent: "flex-start",
                paddingHorizontal: 25,
                paddingVertical: 32
            }}
            >

                <View
                    style={{
                        flexDirection: "row",
                        justifyContent: "space-between",
                        marginBottom: 0
                    }}>

                    <BackButton color={dark ? "white" : "black"} />

                    <ThemeButton color={dark ? "white" : "black"} />
                </View>

                <Text
                    style={{
                        fontWeight: "500",
                        fontSize: 25,
                        color: dark ? "white" : "black",
                        textAlign: "left",
                        maxWidth: 300,   // <--- ini kunci biar block-nya bisa dipusatkan
                    }}
                >
                    Welcome User!
                </Text>

                <Text
                    style={{
                        fontWeight: "400",
                        fontSize: 22,
                        color: dark ? "white" : "black",
                        textAlign: "left",
                        maxWidth: 300,   // <--- ini kunci biar block-nya bisa dipusatkan
                    }}
                >
                    Tell us a little about yourself
                </Text>

                <ImageButton
                    title="I don’t know English"
                    color="black"
                    fontSize={18}
                    fontWeight="500"
                    onPress={() => {
                        navigation.navigate("Question");
                    }}
                    bg="#e7e7e7ff"
                    style={{
                        height: 65,
                    }}
                    iconLeft={
                        <Feather
                            name="flag"
                            size={24}
                            color="black"
                        />
                    }
                />
                <ImageButton
                    title="I have already studied English"
                    color="black"
                    fontSize={18}
                    fontWeight="500"
                    onPress={() => {
                        navigation.navigate("Question");
                    }}
                    bg="#e7e7e7ff"
                    style={{
                        height: 65,
                    }}
                    iconLeft={
                        <Feather
                            name="book-open"
                            size={24}
                            color="black"
                        />
                    }
                />
            </View>
        </SafeAreaView>
    );
}