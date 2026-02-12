import { SafeAreaView } from "react-native-safe-area-context";
import { View, Text, TouchableOpacity, Image } from "react-native";

import { StatusBar } from "expo-status-bar";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useNavigation, useTheme } from "@react-navigation/native";

import { useThemeStore } from "../stores/useThemeStore";
import Button from "../components/button/button";
import ThemeButton from "../components/button/Theme";

type StackParamList = {
    Home: undefined;
    Register: undefined;
    RegisterEmail: undefined;
    LoginEmail: undefined;
};

export default function HomeScreen() {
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

            <View
                style={{
                    backgroundColor: colors.background,
                    flexDirection: "column",
                    alignItems: "stretch",
                    justifyContent: "flex-start",
                    paddingHorizontal: 25,
                    paddingVertical: 32
                }}
            >
                <View
                    style={{
                        flexDirection: "row",
                        justifyContent: "flex-end",
                    }}>
                    <ThemeButton color={dark ? "white" : "black"} />

                </View>

                {/* LOGO DI BAWAH ICON */}
                <View style={{
                    marginTop: 50,
                    alignItems: "center",     // <--- logo center
                }}>
                    <Image
                        source={require("../../assets/images/logo2.png")}
                        style={{
                            width: 150,
                            height: 50,
                            resizeMode: "contain",
                        }} />
                </View>

                <View
                    style={{
                        marginTop: 20,
                        width: "100%",
                        alignItems: "center",
                    }}
                >
                    <Image
                        source={require("../../assets/images/bg1.png")}
                        style={{
                            width: 400,
                            height: 300,
                            resizeMode: "contain",
                        }}
                    />
                </View>

                <View
                    style={{
                        alignItems: "center",
                        width: "100%",
                        paddingHorizontal: 25
                    }}
                >
                    <Text
                        style={{
                            fontWeight: "bold",
                            color: dark ? "white" : "black",
                            fontSize: 28,
                            textAlign: "left",
                            maxWidth: 300,   // <--- ini kunci biar block-nya bisa dipusatkan
                        }}
                    >
                        Learn a language in 3 minutes a day
                    </Text>
                </View>

                <View
                    style={{
                        paddingVertical: 15,
                    }}>
                    <Button
                        title="Start Learning"
                        onPress={() => navigation.navigate("RegisterEmail")}
                        bg="#1EBB1E"
                        color="white"
                    />
                </View>

                <View
                    style={{
                        flexDirection: "row",
                        justifyContent: "center",
                        alignItems: "center",
                        height: 40,
                        paddingHorizontal: 25,
                    }}
                >
                    <Text style={{ fontSize: 15, color: dark ? "white" : "black" }}>Already have an account?{" "}</Text>

                    <TouchableOpacity activeOpacity={0.5} onPress={() => navigation.navigate("LoginEmail")}>
                        <Text
                            style={{
                                color: "green",
                                fontWeight: "bold",
                                borderBottomWidth: 1,
                                borderBottomColor: "green",
                                paddingBottom: 1,
                            }}
                        >
                            Login
                        </Text>
                    </TouchableOpacity>
                </View>

            </View>
        </SafeAreaView>
    );
}
