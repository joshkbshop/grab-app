import { useAuth } from '@/lib/hooks/useAuth'
import useFormMutation from '@/lib/hooks/useMutation'
import { ProfielStatusFormField } from '@/lib/types'
import { Toast } from '@ant-design/react-native'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { Stack } from 'expo-router'
import React, { useState, useEffect } from 'react'
import { View, Text, TouchableOpacity, StyleSheet, Modal } from 'react-native'

type Status = {
    id: string
    label: string
    color: string
    description: string
}

const STATUS_OPTIONS: Status[] = [
    { id: 'Available', label: 'Available', color: '#22c55e', description: 'Ready to chat' },
    { id: 'Idle', label: 'Idle', color: '#f59e0b', description: 'Away for a bit' },
    { id: 'Do_not_disturb', label: 'Do Not Disturb', color: '#ef4444', description: 'Mute notifications' },
    { id: 'Offline', label: 'Offline', color: '#9ca3af', description: 'Appear offline' },
];

export default function ProfileUpdateStatus() {
    const { token } = useAuth();
    const [selectedStatus, setSelectedStatus] = useState<Status>(STATUS_OPTIONS[0]);
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const [user, setUser] = useState<any>(null);

    useEffect(() => {
        const loadUser = async () => {
            try {
                const storedUser = await AsyncStorage.getItem('data');
                if (storedUser) {
                    const parsedUser = JSON.parse(storedUser);
                    setUser(parsedUser);
                    if (parsedUser.Profile?.status) {
                        const initialStatus = STATUS_OPTIONS.find(s => s.id === parsedUser.Profile.status);
                        if (initialStatus) setSelectedStatus(initialStatus);
                    }
                }
            } catch (err) {
                console.error('Failed to load user', err);
            }
        };
        loadUser();
    }, []);

    const mutation = useFormMutation<ProfielStatusFormField>({
        key: ["ProfileStatus", user?.Profile?.profile_id],
        method: "PATCH",
        url: `users/profile/updateProfielStatus/${user?.Profile?.profile_id ?? ''}`,
        headers: {
            "x-api-version": "2025-11-25",
            "x-api-key": "testing",
            Authorization: `Bearer ${token}`,
        },
    });

    const handleSelect = (status: Status) => {
        setSelectedStatus(status);
        setDropdownOpen(false);

        if (!user?.Profile?.profile_id) return;

        // Automatically update backend
        mutation.mutate(
            { status: status.id },
            {
                onSuccess: () => Toast.success("Profile Status Changed"),
                onError: () => Toast.fail("Failed to update status"),
            }
        );
    };

    return (
        <View style={styles.container}>
            <Stack.Screen
                options={{ headerTitle: 'Update Status', headerBackTitle: "Profile", headerBackButtonDisplayMode: "minimal" }}
            />

            <Text style={styles.label}>Your Status</Text>

            <TouchableOpacity
                style={styles.trigger}
                onPress={() => setDropdownOpen(true)}
                activeOpacity={0.8}
            >
                <View style={styles.triggerLeft}>
                    <View style={[styles.dot, { backgroundColor: selectedStatus.color }]} />
                    <Text style={styles.triggerLabel}>{selectedStatus.label}</Text>
                </View>
                <Text style={styles.chevron}>⌄</Text>
            </TouchableOpacity>

            <Modal visible={dropdownOpen} transparent animationType="fade" onRequestClose={() => setDropdownOpen(false)}>
                <TouchableOpacity
                    style={styles.overlay}
                    activeOpacity={1}
                    onPress={() => setDropdownOpen(false)}
                >
                    <View style={styles.dropdown}>
                        <Text style={styles.dropdownTitle}>Set a status</Text>
                        {STATUS_OPTIONS.map((status) => (
                            <TouchableOpacity
                                key={status.id}
                                style={[styles.option, selectedStatus.id === status.id && styles.optionSelected]}
                                onPress={() => handleSelect(status)}
                                activeOpacity={0.7}
                            >
                                <View style={[styles.dot, { backgroundColor: status.color }]} />
                                <View style={styles.optionText}>
                                    <Text style={styles.optionLabel}>{status.label}</Text>
                                    <Text style={styles.optionDesc}>{status.description}</Text>
                                </View>
                                {selectedStatus.id === status.id && <Text style={styles.checkmark}>✓</Text>}
                            </TouchableOpacity>
                        ))}
                    </View>
                </TouchableOpacity>
            </Modal>
        </View>
    );
}

const StyleSheet_create = StyleSheet.create
const styles = StyleSheet_create({
    container: {
        flex: 1,
        backgroundColor: '#ffffff',
        padding: 24,
        paddingTop: 32,
    },
    label: {
        color: '#6b7280',
        fontSize: 12,
        fontWeight: '600',
        letterSpacing: 1.2,
        textTransform: 'uppercase',
        marginBottom: 10,
    },
    trigger: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: '#ffffff',
        borderWidth: 1,
        borderColor: '#e5e7eb',
        borderRadius: 12,
        paddingHorizontal: 16,
        paddingVertical: 14,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.06,
        shadowRadius: 4,
        elevation: 2,
    },
    triggerLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
    },
    triggerLabel: {
        color: '#111827',
        fontSize: 16,
        fontWeight: '500',
    },
    chevron: {
        color: '#9ca3af',
        fontSize: 20,
        lineHeight: 20,
    },
    dot: {
        width: 10,
        height: 10,
        borderRadius: 5,
    },
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.25)',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 24,
    },
    dropdown: {
        width: '100%',
        backgroundColor: '#ffffff',
        borderRadius: 16,
        borderWidth: 1,
        borderColor: '#e5e7eb',
        overflow: 'hidden',
        paddingTop: 16,
        paddingBottom: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.12,
        shadowRadius: 24,
        elevation: 10,
    },
    dropdownTitle: {
        color: '#9ca3af',
        fontSize: 11,
        fontWeight: '700',
        letterSpacing: 1.4,
        textTransform: 'uppercase',
        paddingHorizontal: 16,
        marginBottom: 8,
    },
    option: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        paddingHorizontal: 16,
        paddingVertical: 14,
    },
    optionSelected: {
        backgroundColor: '#f9fafb',
    },
    optionText: {
        flex: 1,
    },
    optionLabel: {
        color: '#111827',
        fontSize: 15,
        fontWeight: '500',
    },
    optionDesc: {
        color: '#9ca3af',
        fontSize: 12,
        marginTop: 2,
    },
    checkmark: {
        color: '#22c55e',
        fontSize: 16,
        fontWeight: '700',
    },
})