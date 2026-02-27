import { Feather } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Stack } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ProfileID() {
    const [user, setUser] = useState<any>(null);

    useEffect(() => {
        const loadUser = async () => {
            const storedUser = await AsyncStorage.getItem('data');
            if (storedUser) setUser(JSON.parse(storedUser));
        };
        loadUser();
    }, []);

    const firstName = user?.Profile?.first_name ?? '';
    const lastName = user?.Profile?.last_name ?? '';
    const initials = `${firstName[0] ?? ''}${lastName[0] ?? ''}`.toUpperCase();
    const fullName = `${firstName} ${lastName}`.trim() || 'Guest';

    return (
        <SafeAreaView style={styles.safeArea}>
            <Stack.Screen
                options={{
                    headerTitle: 'Personal Information',
                    headerStyle: { backgroundColor: "#f5f6f8" },
                    headerShadowVisible: false,
                    headerBackButtonDisplayMode: "minimal"
                }}
            />

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>

                <View style={styles.hero}>
                    <View style={styles.avatarWrap}>
                        <Text style={styles.avatarInitials}>{initials || '?'}</Text>
                    </View>
                    <Text style={styles.fullName}>{fullName}</Text>
                    <Text style={styles.email}>{user?.email ?? ''}</Text>
                    {user?.Settings?.name && (
                        <View style={styles.roleBadge}>
                            <Feather name="shield" size={11} color="#6366f1" />
                            <Text style={styles.roleBadgeText}>{user.Settings.name}</Text>
                        </View>
                    )}
                </View>
                <View style={styles.card}>
                    <Text style={styles.cardSectionTitle}>Personal Details</Text>

                    <View style={styles.infoRow}>
                        <View style={styles.infoIconWrap}>
                            <Feather name="user" size={14} color="#6366f1" />
                        </View>
                        <View style={styles.infoText}>
                            <Text style={styles.infoLabel}>First Name</Text>
                            <Text style={styles.infoValue}>{firstName || '—'}</Text>
                        </View>
                    </View>

                    <View style={styles.divider} />

                    <View style={styles.infoRow}>
                        <View style={styles.infoIconWrap}>
                            <Feather name="user" size={14} color="#6366f1" />
                        </View>
                        <View style={styles.infoText}>
                            <Text style={styles.infoLabel}>Last Name</Text>
                            <Text style={styles.infoValue}>{lastName || '—'}</Text>
                        </View>
                    </View>

                    <View style={styles.divider} />

                    <View style={styles.infoRow}>
                        <View style={styles.infoIconWrap}>
                            <Feather name="mail" size={14} color="#6366f1" />
                        </View>
                        <View style={styles.infoText}>
                            <Text style={styles.infoLabel}>Email</Text>
                            <Text style={styles.infoValue}>{user?.email || '—'}</Text>
                        </View>
                    </View>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: "#f5f6f8",
    },
    scrollContent: {
        paddingHorizontal: 20,
        paddingBottom: 40,
    },

    hero: {
        alignItems: "center",
        paddingVertical: 32,
        gap: 8,
    },
    avatarWrap: {
        width: 88,
        height: 88,
        borderRadius: 44,
        backgroundColor: "#6366f1",
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 8,
        shadowColor: "#6366f1",
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.35,
        shadowRadius: 12,
        elevation: 8,
    },
    avatarInitials: {
        color: "#fff",
        fontSize: 32,
        fontWeight: "800",
    },
    fullName: {
        fontSize: 24,
        fontWeight: "800",
        color: "#111827",
        letterSpacing: -0.4,
    },
    email: {
        fontSize: 14,
        color: "#9ca3af",
        fontWeight: "500",
    },
    roleBadge: {
        flexDirection: "row",
        alignItems: "center",
        gap: 5,
        backgroundColor: "#eef2ff",
        paddingHorizontal: 12,
        paddingVertical: 5,
        borderRadius: 20,
        marginTop: 4,
    },
    roleBadgeText: {
        fontSize: 12,
        fontWeight: "700",
        color: "#6366f1",
        textTransform: "capitalize",
    },

    card: {
        backgroundColor: "#ffffff",
        borderRadius: 16,
        paddingHorizontal: 18,
        paddingVertical: 16,
        marginBottom: 16,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.06,
        shadowRadius: 8,
        elevation: 3,
        gap: 4,
    },
    cardSectionTitle: {
        fontSize: 12,
        fontWeight: "700",
        color: "#9ca3af",
        textTransform: "uppercase",
        letterSpacing: 0.8,
        marginBottom: 10,
    },

    infoRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 14,
        paddingVertical: 12,
    },
    infoIconWrap: {
        width: 34,
        height: 34,
        borderRadius: 10,
        backgroundColor: "#eef2ff",
        alignItems: "center",
        justifyContent: "center",
    },
    infoText: {
        flex: 1,
        gap: 2,
    },
    infoLabel: {
        fontSize: 11,
        color: "#9ca3af",
        fontWeight: "600",
        textTransform: "uppercase",
        letterSpacing: 0.5,
    },
    infoValue: {
        fontSize: 15,
        color: "#111827",
        fontWeight: "600",
    },
    divider: {
        height: 1,
        backgroundColor: "#f3f4f6",
        marginLeft: 48,
    },

    // Permissions
    permissionsWrap: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: 8,
        marginTop: 4,
    },
    permBadge: {
        flexDirection: "row",
        alignItems: "center",
        gap: 5,
        backgroundColor: "#f0fdf4",
        borderWidth: 1,
        borderColor: "#dcfce7",
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 20,
    },
    permText: {
        fontSize: 12,
        fontWeight: "600",
        color: "#15803d",
        textTransform: "capitalize",
    },
});