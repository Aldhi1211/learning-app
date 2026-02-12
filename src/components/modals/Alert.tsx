import { Modal, View, Text, TouchableOpacity } from "react-native";
import { useAlertStore } from "../../stores/alertStore";

export default function CustomAlert() {
    const { visible, title, message, hideAlert } = useAlertStore();

    if (!visible) return null;

    return (
        <Modal transparent visible animationType="fade">
            <View
                style={{
                    flex: 1,
                    backgroundColor: "rgba(0,0,0,0.4)",
                    justifyContent: "center",
                    alignItems: "center",
                }}
            >
                <View
                    style={{
                        width: "80%",
                        backgroundColor: "white",
                        borderRadius: 12,
                        padding: 20,
                    }}
                >
                    <Text style={{ fontSize: 18, fontWeight: "bold", marginBottom: 8 }}>
                        {title}
                    </Text>

                    <Text style={{ fontSize: 14, marginBottom: 20 }}>
                        {message}
                    </Text>

                    <TouchableOpacity
                        onPress={hideAlert}
                        style={{
                            alignSelf: "flex-end",
                            paddingVertical: 8,
                            paddingHorizontal: 16,
                        }}
                    >
                        <Text style={{ color: "#1EBB1E", fontWeight: "bold" }}>
                            OK
                        </Text>
                    </TouchableOpacity>
                </View>
            </View>
        </Modal>
    );
}
