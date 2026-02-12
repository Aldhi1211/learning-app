import { SafeAreaView } from "react-native-safe-area-context";
import { View, Text, TouchableOpacity, Image } from "react-native";
import { useState } from 'react';

import { StatusBar } from "expo-status-bar";

import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useNavigation, useTheme } from "@react-navigation/native";

import { useThemeStore } from "../../stores/useThemeStore";
import ThemeButton from "../../components/button/Theme";
import BackButton from "../../components/button/Back";
import Button from "../../components/button/button";
import OrDivider from "../../components/utils/OrDivider";
import BottomSheetLevel from "../../components/modals/BottomSheetCustom";
import { useRef } from "react";
import { BottomSheetModal } from "@gorhom/bottom-sheet";

type StackParamList = {
    Home: undefined;
};

export default function ChooseLevelScreen() {
    const bottomSheetRef = useRef<BottomSheetModal>(null);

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
                    Do you already know your level?
                </Text>

                <View
                    style={{
                        marginTop: 20,
                        width: "100%",
                        alignItems: "center",
                    }}
                >
                    <Image
                        source={require("../../../assets/images/bg2.png")}
                        style={{
                            width: 400,
                            height: 300,
                            resizeMode: "contain",
                        }}
                    />
                </View>

                <View
                    style={{
                        paddingVertical: 15,
                    }}>
                    <Button
                        title="Choose your level"
                        onPress={() => bottomSheetRef.current?.present()}
                        bg="#1EBB1E"
                        color="white"
                    />
                </View>

                <BottomSheetLevel
                    ref={bottomSheetRef}
                    onSelect={(level: string) => {
                        console.log("Selected level:", level);
                        bottomSheetRef.current?.dismiss();
                    }}
                />

                <OrDivider opacity={dark ? 0.6 : 0.15} marginVertical={-5} dividerColor={dark ? "white" : "gray"} textColor={dark ? "white" : "gray"} />


                <View
                    style={{
                        paddingVertical: 15,
                    }}>
                    <Button
                        title="Take a screening test"
                        onPress={() => navigation.navigate("Home")}
                        bg="#1ebb1e2d"
                        color="black"
                    />
                </View>

            </View>
        </SafeAreaView>
    );
}