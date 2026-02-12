import { View, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation, useTheme } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";

import { login } from "../services/FirebaseAuth";

import { useThemeStore } from "../stores/useThemeStore";
import { useTempAuth } from "../stores/tempAuthStore";
import { useAlertStore } from "../stores/alertStore";

import ThemeButton from "../components/button/Theme";
import BackButton from "../components/button/Back";
import Button from "../components/button/button";
import CustomTextInput from "../components/inputs/TextInput";


type StackParamList = {
    Home: undefined;
    LoginEmail: undefined;
    LoginPassword: undefined;
};

export default function LoginPasswordScreen() {
    const navigation = useNavigation<NativeStackNavigationProp<StackParamList>>();
    const { email, password, setPassword, reset } = useTempAuth();
    const { dark } = useThemeStore();

    const showAlert = useAlertStore((s) => s.showAlert);
    const { colors } = useTheme();


    const handleLogin = async () => {
        if (!password.trim()) {
            showAlert("Password wajib diisi", "Error");
            return;
        }

        try {
            await login(email, password);
            reset();
        } catch (err: any) {
            showAlert(err.message ?? "Login gagal", "Error");
        }
    };

    return (
        <SafeAreaView
            style={{
                flex: 1,
                backgroundColor: colors.background,
            }}
            edges={["top"]}
        >

            <View style={{
                flex: 1,
                backgroundColor: colors.background,
                paddingHorizontal: 25,
                paddingVertical: 32
            }}>
                <View
                    style={{
                        flexDirection: "row",
                        justifyContent: "space-between",
                    }}>

                    <BackButton color={dark ? "white" : "black"} />
                    <ThemeButton color={dark ? "white" : "black"} />
                </View>

                <Text
                    style={{
                        fontWeight: "500",
                        fontSize: 24,
                        color: dark ? "white" : "black",
                        textAlign: "left",
                        marginBottom: 20,
                        maxWidth: 300,   // <--- ini kunci biar block-nya bisa dipusatkan
                    }}
                >
                    Enter your password
                </Text>

                <Text
                    style={{
                        fontSize: 12,
                        color: dark ? "white" : "black",
                        textAlign: "left",
                        marginBottom: 5,
                        maxWidth: 300,   // <--- ini kunci biar block-nya bisa dipusatkan
                    }}
                >
                    Password
                </Text>

                <CustomTextInput
                    wrapperColor={dark ? "black" : "#f0f0f0"}
                    placeholder="Enter your password"
                    textColor={dark ? "white" : "black"}
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry={true}
                    enablePasswordToggle={true}
                />

                {/* <Text
                    style={{
                        color: dark ? "white" : "black",
                        fontSize: 14,
                        textAlign: "left",
                        marginBottom: 5,
                    }}
                >
                    Your password must contain{" "}
                    <Text style={{ fontWeight: "bold", color: dark ? "white" : "black", }}>
                        8 characters, 1 uppercase and 1 number
                    </Text>.
                </Text> */}

                <View style={{ flex: 1 }} />

                <Button
                    title="Continue"
                    onPress={handleLogin}
                    bg="#1EBB1E"
                    color="white"
                    fontSize={18}
                />
            </View>
        </SafeAreaView>

    );
}
