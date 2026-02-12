// src/components/CustomTextInput.tsx
import React, { useState } from "react";
import { View, TextInput, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Feather } from "@expo/vector-icons";

type CustomTextInputProps = {
    value: string;
    onChangeText: (text: string) => void;
    placeholder?: string;
    wrapperColor?: string;
    wrapperBorderColor?: string;
    textColor?: string;
    label?: string;       // optional label
    secureTextEntry?: boolean;
    enablePasswordToggle?: boolean;
    icon?: React.ReactNode; // misal icon di kiri atau kanan
    style?: object;       // tambahan style
};

export default function CustomTextInput({
    value,
    onChangeText,
    placeholder,
    wrapperColor = "#f0f0f0",
    wrapperBorderColor = "#ccc",
    textColor = "black",
    label,
    secureTextEntry = false,
    enablePasswordToggle = false,
    icon,
    style,
}: CustomTextInputProps) {
    const [hidden, setHidden] = useState(secureTextEntry);
    return (
        <View style={[styles.container, style]}>
            {label && <Text style={styles.label}>{label}</Text>}
            <View style={[styles.inputWrapper,
            {
                backgroundColor: wrapperColor,
                borderColor: wrapperBorderColor,
            }
            ]}
            >
                {icon && <View style={styles.icon}>{icon}</View>}
                <TextInput
                    value={value}
                    onChangeText={onChangeText}
                    placeholder={placeholder}
                    secureTextEntry={hidden}
                    style={[styles.input, { color: textColor }]}
                    placeholderTextColor="gray"
                />
                {enablePasswordToggle && (
                    <TouchableOpacity
                        onPress={() => setHidden(!hidden)}
                        style={styles.eyeIcon}
                        hitSlop={10}
                    >
                        <Feather
                            name={hidden ? "eye-off" : "eye"}
                            size={18}
                            color="gray"
                        />
                    </TouchableOpacity>
                )}
            </View>

        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        marginBottom: 16,
    },
    label: {
        marginBottom: 6,
        fontWeight: "bold",
        fontSize: 14,
    },
    inputWrapper: {
        flexDirection: "row",
        alignItems: "center",
        borderWidth: 1,
        borderRadius: 15,
        paddingHorizontal: 12,
        paddingVertical: 2,
    },
    icon: {
        marginRight: 8,
    },
    input: {
        flex: 1,
        fontSize: 14,
    },
    eyeIcon: {
        paddingLeft: 8,
    },
});
