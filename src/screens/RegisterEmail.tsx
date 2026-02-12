import { View, Image, Text, TouchableOpacity, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation, useTheme } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";

import { StatusBar } from "expo-status-bar";
import { FontAwesome } from "@expo/vector-icons";

import { useThemeStore } from "../stores/useThemeStore";

import { useTempAuth } from "../stores/tempAuthStore";
import { useAlertStore } from "../stores/alertStore";

import ThemeButton from "../components/button/Theme";
import Button from "../components/button/button";
import BackButton from "../components/button/Back";
import CustomTextInput from "../components/inputs/TextInput";
import OrDivider from "../components/utils/OrDivider";


type StackParamList = {
    Home: undefined;
    Register: undefined;
    RegisterEmail: undefined;
    RegisterPassword: undefined;
    LoginEmail: undefined;
};

export default function RegisterEmailScreen() {
    const navigation = useNavigation<NativeStackNavigationProp<StackParamList>>();

    const { email, setEmail } = useTempAuth();
    const { dark } = useThemeStore();
    const showAlert = useAlertStore((s) => s.showAlert);

    const { colors } = useTheme();

    const handleSubmit = () => {
        if (!email.trim()) {
            showAlert("Email wajib diisi", "Error");
            return;
        }
        navigation.navigate("RegisterPassword");
    };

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
                    }}>

                    <BackButton color={dark ? "white" : "black"} />
                    <ThemeButton color={dark ? "white" : "black"} />
                </View>

                <View style={{
                    marginTop: 30,
                    marginBottom: 30,
                    justifyContent: "center",
                    flexDirection: "row",
                    alignItems: "center",     // <--- logo center
                }}>
                    <Image
                        source={require("../../assets/images/logo3.png")}
                        style={{
                            width: 50,
                            height: 50,
                            marginRight: 10,
                            resizeMode: "contain",
                        }} />
                    <Text
                        style={{
                            fontWeight: "bold",
                            fontSize: 28,
                            color: dark ? "white" : "black",
                            textAlign: "center",
                            maxWidth: 300,   // <--- ini kunci biar block-nya bisa dipusatkan
                        }}
                    >
                        Hello!
                    </Text>
                </View>

                <Text
                    style={{
                        fontWeight: "500",
                        color: dark ? "white" : "black",
                        fontSize: 23,
                        textAlign: "left",
                        maxWidth: 300,   // <--- ini kunci biar block-nya bisa dipusatkan
                    }}
                >
                    Sign up and start learning any language
                </Text>

                <View style={{
                    marginTop: 10,
                    marginBottom: 5,
                    flexDirection: "row",
                    justifyContent: "space-between",
                }}>
                    <Text
                        style={{
                            fontSize: 12,
                            color: dark ? "white" : "black",
                            textAlign: "left",
                            maxWidth: 300,   // <--- ini kunci biar block-nya bisa dipusatkan
                        }}
                    >
                        Email
                    </Text>

                    <TouchableOpacity activeOpacity={0.5} onPress={() => console.log("Login diklik")}>
                        <Text
                            style={{
                                color: "#1EBB1E",
                                fontSize: 12,
                            }}
                        >
                            Sign Up with Phone Number
                        </Text>
                    </TouchableOpacity>
                </View>

                <CustomTextInput
                    placeholder="user@gmail.com"
                    textColor={dark ? "white" : "black"}
                    value={email}
                    wrapperColor={dark ? "black" : "#f0f0f0"}
                    onChangeText={setEmail}
                />

                <Button
                    title="Continue"
                    onPress={handleSubmit}
                    bg="#1EBB1E"
                    color="white"
                    fontSize={18}
                />

                <OrDivider opacity={dark ? 0.6 : 0.15} marginVertical={10} dividerColor={dark ? "white" : "gray"} textColor={dark ? "white" : "gray"} />

                <Button
                    title="Sign Up with Google"
                    onPress={() => navigation.navigate("RegisterPassword")}
                    bg="#E2EAF4"
                    color="black"
                    fontSize={18}
                    icon={<FontAwesome name="google" size={20} color="black" />}
                />
                <View style={{ height: 10 }}></View>
                <Button
                    title="Sign Up with Apple"
                    onPress={() => navigation.navigate("RegisterPassword")}
                    bg="#E2EAF4"
                    color="black"
                    fontSize={18}
                    icon={<FontAwesome name="apple" size={20} color="black" />}
                />
                <Text
                    style={{
                        color: dark ? "white" : "gray",
                        justifyContent: "center",
                        textAlign: "center",
                        marginTop: 10,
                        marginHorizontal: 5,
                        fontSize: 12,
                        fontWeight: "500",
                        opacity: dark ? 0.6 : 0.2,
                    }}
                >
                    By joining, I declare that I have read and accent the
                    Terms and Privacy Policy
                </Text>

                <View style={{ height: 50 }}></View>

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
