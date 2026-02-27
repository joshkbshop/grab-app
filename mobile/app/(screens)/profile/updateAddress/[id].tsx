import { Ionicons } from '@expo/vector-icons'
import { router, Stack } from 'expo-router'
import React, { useState } from 'react'
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

type Address = {
    id: string
    label: string
    address_line_1: string
    address_line_2?: string
    street: string
    city: string
    province: string
    zip_code: string
    is_default: boolean
}

const mockAddresses: Address[] = [
    {
        id: '1',
        label: 'Home',
        address_line_1: '123 Main St',
        address_line_2: 'Apt 4B',
        street: 'Main St',
        city: 'Bacoor',
        province: 'Cavite',
        zip_code: '4102',
        is_default: true,
    },
    {
        id: '2',
        label: 'Office',
        address_line_1: '456 Rizal Ave',
        street: 'Rizal Ave',
        city: 'Dasmariñas',
        province: 'Cavite',
        zip_code: '4114',
        is_default: false,
    },
]

export default function UpdateAddressID() {
    const [addresses] = useState<Address[]>(mockAddresses)

    return (
        <SafeAreaView style={styles.safe}>
            <Stack.Screen
                options={{
                    headerTitle: 'My Addresses',
                    headerBackTitle: "Profile",

                    headerBackButtonDisplayMode: "minimal",
                    headerRight: () => (
                        <TouchableOpacity
                            onPress={() => router.push('/(screens)/profile/updateAddress/addAddress')}
                            style={styles.headerBtn}
                        >
                            <Ionicons name="add-circle-outline" size={26} color="#6366f1" />
                        </TouchableOpacity>
                    ),
                }}
            />

            <ScrollView contentContainerStyle={styles.container}>
                {addresses.length === 0 ? (
                    <View style={styles.empty}>
                        <Ionicons name="location-outline" size={48} color="#ccc" />
                        <Text style={styles.emptyText}>No addresses yet</Text>
                        <Text style={styles.emptySubtext}>Tap + to add a new address</Text>
                    </View>
                ) : (
                    addresses.map((address) => (
                        <View key={address.id} style={styles.card}>
                            <View style={styles.cardHeader}>
                                <View style={styles.labelRow}>
                                    <Ionicons name="location-sharp" size={16} color="#6366f1" />
                                    <Text style={styles.cardLabel}>{address.label}</Text>
                                </View>
                                {address.is_default && (
                                    <View style={styles.defaultBadge}>
                                        <Text style={styles.defaultBadgeText}>Default</Text>
                                    </View>
                                )}
                            </View>

                            <Text style={styles.addressText}>
                                {address.address_line_1}
                                {address.address_line_2 ? `, ${address.address_line_2}` : ''}
                            </Text>
                            <Text style={styles.addressText}>
                                {address.street}, {address.city}, {address.province} {address.zip_code}
                            </Text>

                            <View style={styles.cardActions}>
                                <TouchableOpacity
                                    style={styles.actionBtn}
                                    onPress={() => router.push(`/(screens)/profile/updateAddress/${address.id}`)}
                                >
                                    <Ionicons name="pencil-outline" size={16} color="#6366f1" />
                                    <Text style={styles.actionEdit}>Edit</Text>
                                </TouchableOpacity>

                                <TouchableOpacity style={styles.actionBtn}>
                                    <Ionicons name="trash-outline" size={16} color="#ef4444" />
                                    <Text style={styles.actionDelete}>Delete</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    ))
                )}
            </ScrollView>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    safe: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    headerBtn: {
        alignItems: "center",
        justifyContent: 'center',
    },
    container: {
        padding: 16,
        gap: 12,
    },

    empty: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingTop: 80,
        gap: 8,
    },
    emptyText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#999',
    },
    emptySubtext: {
        fontSize: 13,
        color: '#bbb',
    },

    card: {
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 16,
        gap: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.06,
        shadowRadius: 4,
        elevation: 2,
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 6,
    },
    labelRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    cardLabel: {
        fontSize: 15,
        fontWeight: '700',
        color: '#1a1a1a',
    },
    defaultBadge: {
        backgroundColor: '#eef2ff',
        borderRadius: 20,
        paddingHorizontal: 10,
        paddingVertical: 2,
    },
    defaultBadgeText: {
        fontSize: 11,
        fontWeight: '600',
        color: '#6366f1',
    },
    addressText: {
        fontSize: 13,
        color: '#555',
        lineHeight: 20,
    },

    cardActions: {
        flexDirection: 'row',
        gap: 16,
        marginTop: 12,
        borderTopWidth: 1,
        borderTopColor: '#f0f0f0',
        paddingTop: 10,
    },
    actionBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    actionEdit: {
        fontSize: 16,
        color: '#6366f1',
        fontWeight: '600',
    },
    actionDelete: {
        fontSize: 16,
        color: '#ef4444',
        fontWeight: '600',
    },
})