import React, { forwardRef, useMemo, useRef, useState } from "react";
import { Text, TouchableOpacity } from "react-native";
import {
    BottomSheetModal,
    BottomSheetView,
} from "@gorhom/bottom-sheet";
import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withTiming,
} from "react-native-reanimated";
import { Feather } from "@expo/vector-icons";

type Props = {
    onSelect: (level: string) => void;
};

const BottomSheetLevel = forwardRef<BottomSheetModal, Props>(
    ({ onSelect }, ref) => {
        const [selectedLevel, setSelectedLevel] = useState<string | null>(null);

        const snapPoints = useMemo(() => ["40%"], []);

        // 🔑 shared value KITA SENDIRI
        const visible = useSharedValue(0);

        const animatedStyle = useAnimatedStyle(() => ({
            opacity: visible.value,
            transform: [
                { scale: 0.95 + visible.value * 0.05 },
            ],
        }));

        return (
            <BottomSheetModal
                ref={ref}
                snapPoints={snapPoints}
                enablePanDownToClose
                onChange={(index: number) => {
                    // index >= 0 artinya sheet kebuka
                    visible.value =
                        index >= 0
                            ? withTiming(1, { duration: 200 })
                            : withTiming(0, { duration: 150 });
                }}
            >
                <BottomSheetView style={{ padding: 24 }}>
                    <Animated.View style={animatedStyle}>
                        {[
                            "A1 - Beginning",
                            "A2 - Elementary",
                            "B1 - Intermediate",
                            "B2 - Upper Intermediate",
                            "C1 - Advanced",
                        ].map((level) => {
                            const isSelected = selectedLevel === level;

                            return (
                                <TouchableOpacity
                                    key={level}
                                    onPress={() => setSelectedLevel(level)}
                                    style={{
                                        borderWidth: isSelected ? 1 : 0,
                                        borderColor: "#009b00ff",
                                        paddingVertical: 8,
                                        paddingHorizontal: 12,
                                        marginBottom: 6,
                                        borderRadius: 10,
                                        flexDirection: "row",
                                        alignItems: "center",
                                        justifyContent: "space-between",
                                        backgroundColor: isSelected ? "#52f55241" : "transparent",
                                    }}
                                >
                                    <Text
                                        style={{
                                            fontSize: 18,
                                            color: "black",
                                            fontWeight: isSelected ? "600" : "400",
                                        }}
                                    >
                                        {level}
                                    </Text>

                                    <Feather
                                        name="chevron-right"
                                        size={20}
                                        color={"black"}
                                    />
                                </TouchableOpacity>
                            );
                        })}
                    </Animated.View>
                    <TouchableOpacity
                        disabled={!selectedLevel}
                        onPress={() => {
                            if (!selectedLevel) return;
                            onSelect(selectedLevel);
                        }}
                        style={{
                            marginTop: 16,
                            paddingVertical: 14,
                            borderRadius: 12,
                            backgroundColor: selectedLevel ? "#1EBB1E" : "#ccc",
                            alignItems: "center",
                        }}
                    >
                        <Text
                            style={{
                                color: "white",
                                fontSize: 16,
                                fontWeight: "600",
                            }}
                        >
                            Continue
                        </Text>
                    </TouchableOpacity>
                </BottomSheetView>
            </BottomSheetModal>
        );
    }
);

export default BottomSheetLevel;
