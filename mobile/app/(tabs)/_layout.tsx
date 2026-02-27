import { AntDesign, Feather } from "@expo/vector-icons";
import { Tabs, useRouter } from "expo-router";
import { Platform, StyleSheet, Text, TouchableOpacity, View } from "react-native";

function BackButton({ onPress }: { onPress: () => void }) {
    return (
        <TouchableOpacity onPress={onPress} style={styles.backButton} activeOpacity={0.7}>
            <Feather name="arrow-left" size={20} color="#111827" />
        </TouchableOpacity>
    );
}

export default function TabLayout() {
    const router = useRouter();


    return (
        <Tabs
            screenOptions={{
                tabBarActiveTintColor: "#6366f1",
                tabBarInactiveTintColor: "#7e8085",
                tabBarStyle: styles.tabBar,
                tabBarItemStyle: styles.tabBarItem,
                tabBarLabelStyle: styles.tabBarLabel,
                headerStyle: styles.header,
                headerShadowVisible: false,
                headerStatusBarHeight: 0,
                headerTitleAlign: "center",
            }}
        >
            <Tabs.Screen
                name="Home"
                options={{
                    title: "",
                    headerShown: true,
                    tabBarLabel: "Home",
                    tabBarIcon: ({ color, focused }) => (
                        <View style={[styles.iconWrap, focused && styles.iconWrapActive]}>
                            <Feather name="home" size={20} color={color} />
                        </View>
                    ),
                    headerLeft: () => (
                        <View style={styles.headerBrand}>
                            <View style={styles.headerLogoMark}>
                                <Feather name="feather" size={14} color="#fff" />
                            </View>
                            <Text style={styles.headerBrandText}>Asian Massage</Text>
                        </View>
                    ),
                    headerRight: () => (
                        <TouchableOpacity
                            style={styles.headerBtn}
                            onPress={() => router.push("/(screens)/maps")}
                            activeOpacity={0.7}
                        >
                            <Feather name="map-pin" size={15} color="#6366f1" />
                            <Text style={styles.headerBtnText}>Maps</Text>
                        </TouchableOpacity>
                    ),
                }}
            />

            <Tabs.Screen
                name="Booking"
                options={{
                    title: "",
                    headerShown: false,
                    tabBarLabel: "History",
                    tabBarIcon: ({ color, focused }) => (
                        <View style={[styles.iconWrap, focused && styles.iconWrapActive]}>
                            <AntDesign name="history" size={20} color={color} />
                        </View>
                    ),
                }}
            />

            <Tabs.Screen
                name="Profile"
                options={{
                    title: "",
                    headerShown: true,
                    headerTitle: "Profile",
                    tabBarLabel: "Profile",
                    tabBarIcon: ({ color, focused }) => (
                        <View style={[styles.iconWrap, focused && styles.iconWrapActive]}>
                            <Feather name="user" size={20} color={color} />
                        </View>
                    ),
                    tabBarStyle: { display: "none" },
                    headerLeft: () => <BackButton onPress={() => router.back()} />,
                }}
            />
        </Tabs>
    );
}


const styles = StyleSheet.create({
    tabBar: {
        position: "fixed",
        bottom: 24,
        alignSelf: "center",
        justifyContent: "center",
        width: 300,
        height: 64,
        backgroundColor: "#ffffff",
        borderRadius: 32,
        borderTopWidth: 0,
        shadowColor: "#6366f1",
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.12,
        shadowRadius: 24,
        elevation: 12,
        paddingBottom: 0,
    },
    tabBarItem: {
        top: Platform.OS === "ios" ? 8 : 6,
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
    },
    tabBarLabel: {
        fontSize: 10,
        fontWeight: "700",
        letterSpacing: 0.3,
        marginTop: 2,
        marginBottom: Platform.OS === "ios" ? 6 : 2,
    },

    iconWrap: {
        width: 40,
        height: 32,
        borderRadius: 16,
        alignItems: "center",
        justifyContent: "center",
    },
    iconWrapActive: {
        backgroundColor: "#eef2ff",
    },

    header: {
        backgroundColor: "#f5f6f8",
        elevation: 0,
    },

    headerBrand: {
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
        paddingLeft: 16,
    },
    headerLogoMark: {
        width: 28,
        height: 28,
        borderRadius: 8,
        backgroundColor: "#6366f1",
        alignItems: "center",
        justifyContent: "center",
    },
    headerBrandText: {
        fontSize: 16,
        fontWeight: "800",
        color: "#111827",
        letterSpacing: -0.3,
    },

    headerBtn: {
        flexDirection: "row",
        alignItems: "center",
        gap: 5,
        backgroundColor: "#eef2ff",
        paddingHorizontal: 12,
        paddingVertical: 7,
        borderRadius: 20,
        marginRight: 16,
    },
    headerBtnText: {
        fontSize: 13,
        fontWeight: "600",
        color: "#6366f1",
    },

    headerPageTitle: {
        fontSize: 22,
        fontWeight: "800",
        color: "#111827",
        letterSpacing: -0.5,
        paddingLeft: 16,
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