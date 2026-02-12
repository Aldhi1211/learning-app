import { SafeAreaView } from "react-native-safe-area-context";
import { View, Text, TouchableOpacity, Image } from "react-native";

import { StatusBar } from "expo-status-bar";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useNavigation, useTheme } from "@react-navigation/native";

import { useThemeStore } from "../../stores/useThemeStore";
import ThemeButton from "../../components/button/Theme";
import BackButton from "../../components/button/Back";
import Feather from "@expo/vector-icons/build/Feather";
import { logout } from "../../services/FirebaseAuth";
import ImageButton from "../../components/button/ImageButton";

type StackParamList = {
    ChooseLevel: undefined;
};

export default function QuestionScreen() {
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
                        fontSize: 22,
                        color: dark ? "white" : "black",
                        textAlign: "left",
                        maxWidth: 300,   // <--- ini kunci biar block-nya bisa dipusatkan
                    }}
                >
                    Why are you studying English?
                </Text>

                <ImageButton
                    title="Friend and Family"
                    color="black"
                    fontSize={18}
                    fontWeight="500"
                    onPress={() => {
                        navigation.navigate("ChooseLevel");
                    }}
                    bg="#e7e7e7ff"
                    style={{
                        height: 65,
                    }}
                    iconLeft={
                        <MaterialCommunityIcons name="account-group" size={24} color="black" />
                    }
                />
                <ImageButton
                    title="Entertainment & Culture"
                    color="black"
                    fontSize={18}
                    fontWeight="500"
                    onPress={() => {
                        navigation.navigate("ChooseLevel");
                    }}
                    bg="#e7e7e7ff"
                    style={{
                        height: 65,
                    }}
                    iconLeft={
                        <MaterialCommunityIcons name="television" size={24} color="black" />
                    }
                />
                <ImageButton
                    title="Study"
                    color="black"
                    fontSize={18}
                    fontWeight="500"
                    onPress={() => {
                        navigation.navigate("ChooseLevel");
                    }}
                    bg="#e7e7e7ff"
                    style={{
                        height: 65,
                    }}
                    iconLeft={
                        <MaterialCommunityIcons
                            name="school-outline"
                            size={24}
                            color="black"
                        />
                    }
                />
                <ImageButton
                    title="Trips"
                    color="black"
                    fontSize={18}
                    fontWeight="500"
                    onPress={() => {
                        navigation.navigate("ChooseLevel");
                    }}
                    bg="#e7e7e7ff"
                    style={{
                        height: 65,
                    }}
                    iconLeft={
                        <MaterialCommunityIcons
                            name="airplane"
                            size={24}
                            color="black"
                        />
                    }
                />
                <ImageButton
                    title="Work"
                    color="black"
                    fontSize={18}
                    fontWeight="500"
                    onPress={() => {
                        navigation.navigate("ChooseLevel");
                    }}
                    bg="#e7e7e7ff"
                    style={{
                        height: 65,
                    }}
                    iconLeft={
                        <MaterialCommunityIcons
                            name="bag-personal-outline"
                            size={24}
                            color="black"
                        />
                    }
                />
            </View>
        </SafeAreaView>
    );
}