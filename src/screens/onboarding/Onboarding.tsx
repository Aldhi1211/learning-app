import { SafeAreaView } from "react-native-safe-area-context";
import { View, Text, TouchableOpacity, Image } from "react-native";

import { StatusBar } from "expo-status-bar";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useNavigation, useTheme } from "@react-navigation/native";

import { useThemeStore } from "../../stores/useThemeStore";
import ThemeButton from "../../components/button/Theme";
import Feather from "@expo/vector-icons/build/Feather";
import CustomIconButton from "../../components/button/CustomIconButton";
import { logout } from "../../services/FirebaseAuth";
import ImageButton from "../../components/button/ImageButton";

type StackParamList = {
    Welcome: undefined;
};

export default function OnboardingScreen() {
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

                    <CustomIconButton
                        icon={<Feather name="log-out" size={28} color={dark ? "white" : "black"} />}
                        onPress={() => logout()}
                        style={{
                            height: 70
                        }}
                    />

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
                    Choose the language you want
                    to learn
                </Text>

                <ImageButton
                    title="English"
                    color="black"
                    fontSize={18}
                    fontWeight="500"
                    onPress={() => {
                        navigation.navigate("Welcome");
                    }}
                    bg="#e7e7e7ff"
                    style={{
                        height: 65,
                    }}
                    icon={
                        <Feather
                            name="chevron-right"
                            size={24}
                            color="black"
                        />
                    }
                    image={
                        <Image
                            source={require("../../../assets/images/english-flag.png")}
                            style={{ width: 25, height: 15 }}
                        />
                    }
                />
                <ImageButton
                    title="Spain"
                    color="black"
                    fontSize={18}
                    fontWeight="500"
                    onPress={() => {
                        navigation.navigate("Welcome");
                    }}
                    bg="#e7e7e7ff"
                    style={{
                        height: 65,
                    }}
                    icon={
                        <Feather
                            name="chevron-right"
                            size={24}
                            color="black"
                        />
                    }
                    image={
                        <Image
                            source={require("../../../assets/images/spain-flag.png")}
                            style={{ width: 25, height: 15 }}
                        />
                    }
                />
                <ImageButton
                    title="Italy"
                    color="black"
                    fontSize={18}
                    fontWeight="500"
                    onPress={() => {
                        navigation.navigate("Welcome");
                    }}
                    bg="#e7e7e7ff"
                    style={{
                        height: 65,
                    }}
                    icon={
                        <Feather
                            name="chevron-right"
                            size={24}
                            color="black"
                        />
                    }
                    image={
                        <Image
                            source={require("../../../assets/images/italy-flag.png")}
                            style={{ width: 25, height: 15 }}
                        />
                    }
                />
                <ImageButton
                    title="Belgian"
                    color="black"
                    fontSize={18}
                    fontWeight="500"
                    onPress={() => {
                        navigation.navigate("Welcome");
                    }}
                    bg="#e7e7e7ff"
                    style={{
                        height: 65,
                    }}
                    icon={
                        <Feather
                            name="chevron-right"
                            size={24}
                            color="black"
                        />
                    }
                    image={
                        <Image
                            source={require("../../../assets/images/belgia-flag.png")}
                            style={{ width: 25, height: 15 }}
                        />
                    }
                />
                <ImageButton
                    title="Japan"
                    color="black"
                    fontSize={18}
                    fontWeight="500"
                    onPress={() => {
                        navigation.navigate("Welcome");
                    }}
                    bg="#e7e7e7ff"
                    style={{
                        height: 65,
                    }}
                    icon={
                        <Feather
                            name="chevron-right"
                            size={24}
                            color="black"
                        />
                    }
                    image={
                        <Image
                            source={require("../../../assets/images/japan-flag.png")}
                            style={{ width: 25, height: 15 }}
                        />
                    }
                />
            </View>
        </SafeAreaView>
    );
}