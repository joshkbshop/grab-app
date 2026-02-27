import { Provider } from "@ant-design/react-native";
import { Feather } from "@expo/vector-icons";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Stack } from "expo-router";
import 'react-native-reanimated';
import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
  StyleSheet,
  TouchableOpacity,
  TouchableWithoutFeedback,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import AuthProvider from "../lib/context/AuthContext";
import enUS from '@ant-design/react-native/lib/locale-provider/en_US'

const queryClient = new QueryClient();

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#f5f6f8",
  },
  header: {
    backgroundColor: "#f5f6f8",
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#111827",
  },
  backButton: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: "#ffffff",
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
});

const sharedScreenOptions = {
  headerStyle: styles.header,
  headerShadowVisible: false,
  headerStatusBarHeight: 0,
  headerTitleStyle: styles.headerTitle,
  headerTitleAlign: "center" as const,
};

function BackButton({ onPress }: { onPress: () => void }) {
  return (
    <TouchableOpacity onPress={onPress} style={styles.backButton} activeOpacity={0.7}>
      <Feather name="arrow-left" size={20} color="#111827" />
    </TouchableOpacity>
  );
}

export default function RootLayout() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <Provider locale={enUS}>
          <KeyboardAvoidingView
            style={{ flex: 1 }}
            behavior={Platform.OS === "ios" ? "padding" : "height"}
            keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 20}
          >
            <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
              <SafeAreaView style={styles.safeArea}>
                <StatusBar barStyle="dark-content" />
                <Stack screenOptions={sharedScreenOptions}>

                  <Stack.Screen name="index" options={{ headerShown: false }} />
                  <Stack.Screen name="(auth)/login" options={{ headerShown: false }} />
                  <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
                  <Stack.Screen name="(screens)/categories/[id]" options={{ headerShown: false }} />
                  <Stack.Screen name="(screens)/maps" options={{ headerShown: false }} />

                  <Stack.Screen
                    name="(screens)/booking/[id]"
                    options={({ navigation }) => ({
                      headerShown: true,
                      title: "Booking Details",
                      headerLeft: () => <BackButton onPress={() => navigation.goBack()} />,
                    })}
                  />

                  <Stack.Screen
                    name="(screens)/Profile"
                    options={({ navigation }) => ({
                      headerShown: true,
                      title: "Profiles",
                      headerBackVisible: true,
                      headerLeft: () => <BackButton onPress={() => navigation.goBack()} />,
                    })}
                  />

                  <Stack.Screen
                    name="(screens)/Settings"
                    options={({ navigation }) => ({
                      headerShown: true,
                      title: "Settings",
                      headerLeft: () => <BackButton onPress={() => navigation.goBack()} />,
                    })}
                  />

                  <Stack.Screen
                    name="+not-found"
                    options={({ navigation }) => ({
                      headerShown: true,
                      title: "Not Found",
                      headerLeft: () => <BackButton onPress={() => navigation.goBack()} />,
                    })}
                  />

                </Stack>
              </SafeAreaView>
            </TouchableWithoutFeedback>
          </KeyboardAvoidingView>
        </Provider>
      </AuthProvider>
    </QueryClientProvider>
  );
}