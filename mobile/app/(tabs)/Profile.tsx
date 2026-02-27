import { useAuth } from '@/lib/hooks/useAuth';
import useFormMutation from '@/lib/hooks/useMutation';
import { Toast } from '@ant-design/react-native';
import { Feather } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Redirect, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { ScrollView, Text, TouchableOpacity, View, StyleSheet } from 'react-native';

type MenuItemProps = {
    icon: string;
    label: string;
    onPress: () => void;
    isLast?: boolean;
};

function MenuItem({ icon, label, onPress, isLast }: MenuItemProps) {
    return (
        <>
            <TouchableOpacity style={styles.menuItem} onPress={onPress} activeOpacity={0.7}>
                <View style={styles.menuIconWrap}>
                    <Feather name={icon as any} size={18} color="#6366f1" />
                </View>
                <Text style={styles.menuLabel}>{label}</Text>
                <Feather name="chevron-right" size={16} color="#d1d5db" />
            </TouchableOpacity>
            {!isLast && <View style={styles.menuDivider} />}
        </>
    );
}

export default function Profile() {
    const { token, signOut } = useAuth()
    const [user, setUser] = useState<any>(null);
    const router = useRouter();



    useEffect(() => {
        const loadUser = async () => {
            const storedUser = await AsyncStorage.getItem('data');
            if (storedUser) setUser(JSON.parse(storedUser));
        };
        loadUser();
    }, []);

    const mutation = useFormMutation({
        key: ['Logout', user?.user_id],
        method: 'POST',
        url: `auth/logout/${user?.user_id}`,
    });

    if (!token) return <Redirect href="/(auth)/login" />;
    const onHandleLogout = () => {
        mutation.mutate(undefined, {
            onSuccess: async () => {
                Toast.success('Successfully logged out');

                await signOut();
                router.replace("/(auth)/login");
            },
        });
    };

    const initials =
        `${user?.Profile?.first_name?.[0] ?? ''}${user?.Profile?.last_name?.[0] ?? ''}`.toUpperCase();

    return (
        <ScrollView
            style={styles.scroll}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
        >
            <TouchableOpacity
                onPress={() =>
                    router.push({
                        pathname: '/(screens)/profile/[id]',
                        params: { id: user?.user_id },
                    })
                }
                style={styles.profileCard}
                activeOpacity={0.8}
            >
                <View style={styles.avatarWrap}>
                    <Text style={styles.avatarInitials}>{initials || '?'}</Text>
                </View>
                <View style={styles.profileInfo}>
                    <Text style={styles.profileName}>
                        {user?.Profile?.first_name} {user?.Profile?.last_name}
                    </Text>
                    <Text style={styles.profileSub}>View full profile</Text>
                </View>
                <Feather name="chevron-right" size={18} color="#d1d5db" />
            </TouchableOpacity>

            <Text style={styles.sectionTitle}>Personal Information</Text>
            <View style={styles.card}>
                <MenuItem
                    icon="user"
                    label="Update Name"
                    onPress={() => router.push('/(screens)/profile/updateInformation/[id]')}
                />
                <MenuItem
                    icon="activity"
                    label="Update Status"
                    onPress={() => router.push('/(screens)/profile/updateStatus/[id]')}
                />
                <MenuItem
                    icon="map-pin"
                    label="Update Address"
                    onPress={() => router.push('/(screens)/profile/updateAddress/[id]')}
                    isLast
                />
            </View>

            <Text style={styles.sectionTitle}>Security</Text>
            <View style={styles.card}>
                <MenuItem
                    icon="lock"
                    label="Change Password"
                    onPress={() => router.push('/(screens)/changePassword')}
                />
                <MenuItem
                    icon="monitor"
                    label="Device Sessions"
                    onPress={() => router.push('/(screens)/deviceSession')}
                />
                <MenuItem
                    icon="file"
                    label="Audit Log"
                    onPress={() => { router.push("/(screens)/audit_log") }}
                    isLast
                />
            </View>

            <TouchableOpacity style={styles.logoutButton} onPress={onHandleLogout} activeOpacity={0.85}>
                <Feather name="log-out" size={16} color="#ef4444" />
                <Text style={styles.logoutText}>Log Out</Text>
            </TouchableOpacity>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#f5f6f8',
    },
    scroll: {
        flex: 1,
    },
    scrollContent: {
        padding: 20,
        paddingBottom: 40,
        gap: 12,
    },

    profileCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#ffffff',
        borderRadius: 16,
        padding: 16,
        marginBottom: 8,
        gap: 14,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.06,
        shadowRadius: 8,
        elevation: 3,
    },
    avatarWrap: {
        width: 52,
        height: 52,
        borderRadius: 26,
        backgroundColor: '#6366f1',
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#6366f1',
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.3,
        shadowRadius: 6,
        elevation: 4,
    },
    avatarInitials: {
        color: '#fff',
        fontSize: 20,
        fontWeight: '700',
    },
    profileInfo: {
        flex: 1,
        gap: 3,
    },
    profileName: {
        fontSize: 17,
        fontWeight: '700',
        color: '#111827',
    },
    profileSub: {
        fontSize: 13,
        color: '#9ca3af',
    },

    sectionTitle: {
        fontSize: 12,
        fontWeight: '700',
        color: '#9ca3af',
        textTransform: 'uppercase',
        letterSpacing: 1,
        marginTop: 8,
        marginBottom: 4,
        paddingHorizontal: 4,
    },

    card: {
        backgroundColor: '#ffffff',
        borderRadius: 16,
        paddingHorizontal: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.06,
        shadowRadius: 8,
        elevation: 3,
    },

    menuItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 15,
        gap: 14,
    },
    menuIconWrap: {
        width: 36,
        height: 36,
        borderRadius: 10,
        backgroundColor: '#eef2ff',
        alignItems: 'center',
        justifyContent: 'center',
    },
    menuLabel: {
        flex: 1,
        fontSize: 15,
        fontWeight: '500',
        color: '#111827',
    },
    menuDivider: {
        height: 1,
        backgroundColor: '#f3f4f6',
        marginLeft: 50,
    },

    logoutButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        backgroundColor: '#fff1f2',
        borderWidth: 1,
        borderColor: '#fecdd3',
        borderRadius: 14,
        paddingVertical: 15,
        marginTop: 12,
    },
    logoutText: {
        color: '#ef4444',
        fontWeight: '700',
        fontSize: 15,
    },
});