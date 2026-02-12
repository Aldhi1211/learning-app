import {
  NavigationContainer,
  DefaultTheme,
  DarkTheme,
} from "@react-navigation/native";

import { useThemeStore } from "./src/stores/useThemeStore";
import { AuthProvider } from "./src/context/AuthProvider";
import RootNavigator from "./src/navigation/RootNavigator";
import CustomAlert from "./src/components/modals/Alert";
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { BottomSheetModalProvider } from "@gorhom/bottom-sheet";

export default function App() {
  const { dark } = useThemeStore();

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <BottomSheetModalProvider>

        <AuthProvider>
          <NavigationContainer theme={dark ? DarkTheme : DefaultTheme}>
            <RootNavigator />
          </NavigationContainer>
          <CustomAlert />
        </AuthProvider>
      </BottomSheetModalProvider>
    </GestureHandlerRootView>
  );
}
