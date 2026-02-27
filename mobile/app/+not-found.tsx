import { Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function NotFoundScreen() {
    const router = useRouter();

    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.circleTop} />
            <View style={styles.circleBottom} />

            <View style={styles.container}>

                <View style={styles.iconWrap}>
                    <Feather name="compass" size={40} color="#6366f1" />
                </View>

                <View style={styles.textBlock}>
                    <Text style={styles.code}>404</Text>
                    <Text style={styles.title}>Page Not Found</Text>
                    <Text style={styles.subtitle}>
                        Looks like you{"'"}ve wandered off the map. The page you{"'"}re looking for doesn{"'"}t exist.
                    </Text>
                </View>

                {/* Actions */}
                <View style={styles.actions}>
                    <TouchableOpacity style={styles.primaryBtn} onPress={() => router.back()} activeOpacity={0.85}>
                        <Feather name="arrow-left" size={16} color="#fff" />
                        <Text style={styles.primaryBtnText}>Go Back</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.secondaryBtn} onPress={() => router.replace("/(tabs)/Home")} activeOpacity={0.7}>
                        <Feather name="home" size={14} color="#6366f1" />
                        <Text style={styles.secondaryBtnText}>Back to Home</Text>
                    </TouchableOpacity>
                </View>

            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: "#f5f6f8",
        overflow: "hidden",
    },

    // Decorative
    circleTop: {
        position: "absolute",
        width: 300,
        height: 300,
        borderRadius: 150,
        backgroundColor: "#eef2ff",
        top: -100,
        right: -80,
    },
    circleBottom: {
        position: "absolute",
        width: 200,
        height: 200,
        borderRadius: 100,
        backgroundColor: "#f0fdf4",
        bottom: -60,
        left: -60,
    },

    // Layout
    container: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        paddingHorizontal: 32,
        gap: 32,
    },

    // Icon
    iconWrap: {
        width: 88,
        height: 88,
        borderRadius: 28,
        backgroundColor: "#eef2ff",
        alignItems: "center",
        justifyContent: "center",
        shadowColor: "#6366f1",
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.15,
        shadowRadius: 16,
        elevation: 6,
    },

    // Text
    textBlock: {
        alignItems: "center",
        gap: 10,
    },
    code: {
        fontSize: 72,
        fontWeight: "800",
        color: "#6366f1",
        letterSpacing: -2,
        lineHeight: 76,
    },
    title: {
        fontSize: 24,
        fontWeight: "800",
        color: "#111827",
        letterSpacing: -0.4,
    },
    subtitle: {
        fontSize: 14,
        color: "#9ca3af",
        textAlign: "center",
        lineHeight: 22,
        maxWidth: 280,
    },

    // Actions
    actions: {
        width: "100%",
        gap: 12,
    },
    primaryBtn: {
        backgroundColor: "#6366f1",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
        paddingVertical: 17,
        borderRadius: 16,
        shadowColor: "#6366f1",
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.35,
        shadowRadius: 12,
        elevation: 8,
    },
    primaryBtnText: {
        color: "#ffffff",
        fontSize: 16,
        fontWeight: "700",
    },
    secondaryBtn: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 7,
        backgroundColor: "#eef2ff",
        paddingVertical: 14,
        borderRadius: 16,
    },
    secondaryBtnText: {
        color: "#6366f1",
        fontSize: 15,
        fontWeight: "600",
    },
});