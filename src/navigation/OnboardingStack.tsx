import { createNativeStackNavigator } from "@react-navigation/native-stack";
import OnboardingScreen from "../screens/onboarding/Onboarding";
import WelcomeScreen from "../screens/onboarding/WelcomePage";
import QuestionScreen from "../screens/onboarding/Question";
import ChooseLevelScreen from "../screens/onboarding/ChooseLevel";

const Stack = createNativeStackNavigator();

export function OnboardingStack() {
    return (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name="Onboarding" component={OnboardingScreen} />
            <Stack.Screen name="Welcome" component={WelcomeScreen} />
            <Stack.Screen name="Question" component={QuestionScreen} />
            <Stack.Screen name="ChooseLevel" component={ChooseLevelScreen} />
        </Stack.Navigator>
    );
}
