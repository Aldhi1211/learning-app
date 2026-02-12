import { createNativeStackNavigator } from "@react-navigation/native-stack";
import LoginEmailScreen from "../screens/LoginEmail";
import LoginPasswordScreen from "../screens/LoginPassword";
import RegisterScreen from "../screens/Register";
import RegisterPasswordScreen from "../screens/RegisterPassword";
import RegisterEmailScreen from "../screens/RegisterEmail";
import RegisterUsernameScreen from "../screens/RegisterUsername";
import HomeScreen from "../screens/homescreen";

const Stack = createNativeStackNavigator();

export function AuthStack() {
    return (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name="Home" component={HomeScreen} />
            <Stack.Screen name="RegisterEmail" component={RegisterEmailScreen} />
            <Stack.Screen name="RegisterPassword" component={RegisterPasswordScreen} />
            <Stack.Screen name="RegisterUsername" component={RegisterUsernameScreen} />
            <Stack.Screen name="LoginEmail" component={LoginEmailScreen} />
            <Stack.Screen name="LoginPassword" component={LoginPasswordScreen} />
        </Stack.Navigator>
    );
}
