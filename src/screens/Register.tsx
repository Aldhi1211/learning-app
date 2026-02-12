import { View, Text, TextInput, TouchableOpacity, Alert } from "react-native";
import { useState } from "react";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useNavigation } from "@react-navigation/native";
import { useAuth } from "../stores/authStores";
import { register, login } from "../services/FirebaseAuth"; // sesuaikan path


type StackParamList = {
    Home: undefined;
    Register: undefined;
};

export default function RegisterScreen() {
    const navigation = useNavigation<NativeStackNavigationProp<StackParamList>>();
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const { registerUser } = useAuth();

    const handleRegister = async () => {
        if (!name || !email || !password) {
            Alert.alert("Error", "All fields are required");
            return;
        }

        if (!email.includes("@")) {
            Alert.alert("Error", "Invalid email");
            return;
        }

        if (password.length < 6) {
            Alert.alert("Error", "Password must be at least 6 characters");
            return;
        }

        try {
            await registerUser(email, password);
            Alert.alert("Success", "Account created!");
            navigation.navigate("Home"); // pindah ke Home setelah register
        } catch (error: any) {
            Alert.alert("Error", error.message);
        }
    };


    return (
        <View style={{ flex: 1, padding: 24, justifyContent: "center" }}>
            <Text style={{ fontSize: 28, fontWeight: "bold", marginBottom: 24 }}>
                Register
            </Text>

            {/* Name Input */}
            <TextInput
                placeholder="Full Name"
                value={name}
                onChangeText={setName}
                style={{
                    borderWidth: 1,
                    borderColor: "#ccc",
                    borderRadius: 8,
                    paddingHorizontal: 12,
                    paddingVertical: 10,
                    marginBottom: 16,
                }}
            />

            {/* Email Input */}
            <TextInput
                placeholder="Email"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                style={{
                    borderWidth: 1,
                    borderColor: "#ccc",
                    borderRadius: 8,
                    paddingHorizontal: 12,
                    paddingVertical: 10,
                    marginBottom: 16,
                }}
            />

            {/* Password Input */}
            <TextInput
                placeholder="Password"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
                style={{
                    borderWidth: 1,
                    borderColor: "#ccc",
                    borderRadius: 8,
                    paddingHorizontal: 12,
                    paddingVertical: 10,
                    marginBottom: 24,
                }}
            />

            {/* Register Button */}
            <TouchableOpacity
                onPress={handleRegister}
                style={{
                    backgroundColor: "#1EBB1E",
                    paddingVertical: 14,
                    borderRadius: 10,
                    alignItems: "center",
                    marginBottom: 16,
                }}
            >
                <Text style={{ color: "white", fontWeight: "bold", fontSize: 16 }}>
                    Register
                </Text>
            </TouchableOpacity>

            {/* Already have account */}
            <View style={{ flexDirection: "row", justifyContent: "center" }}>
                <Text>Already have an account? </Text>
                <TouchableOpacity onPress={() => navigation.navigate("Home")}>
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
    );
}
