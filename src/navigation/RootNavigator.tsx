import { useAuth } from "../context/AuthProvider";
import { AuthStack } from "./AuthStack";
import { AppStack } from "./AppStack";
import { OnboardingStack } from "./OnboardingStack";

export default function RootNavigator() {
    const { user, loading } = useAuth();

    if (loading) return null;

    return user ? <OnboardingStack /> : <AuthStack />;
}
