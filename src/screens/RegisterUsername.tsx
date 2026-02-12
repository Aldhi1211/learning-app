import { View, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation, useTheme } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";

import { useThemeStore } from "../stores/useThemeStore";
import { useTempAuth } from "../stores/tempAuthStore";
import { useAlertStore } from "../stores/alertStore";

import ThemeButton from "../components/button/Theme";
import BackButton from "../components/button/Back";
import Button from "../components/button/button";
import CustomTextInput from "../components/inputs/TextInput";

import { register } from "../services/FirebaseAuth";
import { Alert } from "react-native";

type StackParamList = {
    Home: undefined;
    Register: undefined;
    RegisterEmail: undefined;
    RegisterPassword: undefined;
    RegisterUsername: undefined;
};

export default function RegisterUsernameScreen() {
    const navigation = useNavigation<NativeStackNavigationProp<StackParamList>>();
    const { dark } = useThemeStore();
    const { name, email, password, setName, reset } = useTempAuth();

    const showAlert = useAlertStore((s) => s.showAlert);
    const { colors } = useTheme();

    const handleRegister = async () => {
        if (!name.trim()) {
            showAlert("Username wajib diisi", "Error");
            return;
        }
        try {

            await register(email, password, name); // Firebase register
            // misal lo mau simpen nama juga di Firebase user profile
            reset(); // bersihin store setelah register
            Alert.alert("Success", "Account created!");
        } catch (error: any) {
            Alert.alert("Error", error.message);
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
                    Create your Username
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
                    Username
                </Text>

                <CustomTextInput
                    wrapperColor={dark ? "black" : "#f0f0f0"}
                    placeholder="username001"
                    textColor={dark ? "white" : "black"}
                    value={name}
                    onChangeText={setName}
                />

                <Text
                    style={{
                        color: dark ? "white" : "black",
                        fontSize: 15,
                        textAlign: "left",
                        marginBottom: 5,
                    }}
                >
                    Create a unique username, you can use
                    numbers from 0 to 9 and underscores and
                    dashes.
                </Text>

                <View style={{ flex: 1 }} />

                <Button
                    title="Register"
                    onPress={handleRegister}
                    bg="#1EBB1E"
                    color="white"
                    fontSize={18}
                />
            </View>
        </SafeAreaView>
    );
}
