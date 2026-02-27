import { useGetDeviceSession } from '@/lib/hooks/form/user/deviceSessions/deviceSession'
import { useAuth } from '@/lib/hooks/useAuth'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { Stack } from 'expo-router'
import React, { useEffect, useState } from 'react'

import {
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from 'react-native'

import {
    Feather,
    Ionicons,
} from '@expo/vector-icons'
import dayjs from 'dayjs'
import { DeviceCardSkeleton } from '@/lib/loading/DeviceSessionLoading'

type User = {
    user_id: string
}

type DeviceSession = {
    device_session_id: string
    browser: string
    device_name: string
    device_type: 'mobile' | 'tablet' | 'desktop' | string
    ip_address: string
    is_active: boolean
    last_seen: string
}

function NoData() {
    return (
        <View style={styles.noDataContainer}>
            <Feather name="inbox" size={40} color="#c0c0c0" />
            <Text style={styles.noDataText}>No Device Sessions</Text>
        </View>
    )
}

function DeviceCard({
    browser,
    device_name,
    device_type,
    ip_address,
    is_active,
    last_seen,
}: DeviceSession) {
    return (
        <View style={styles.card}>
            <View style={styles.cardHeader}>
                <View style={styles.deviceInfo}>
                    <View
                        style={[
                            styles.avatar,
                            {
                                backgroundColor: is_active
                                    ? '#52c41a20'
                                    : '#00000010',
                            },
                        ]}
                    >
                        <Feather
                            name="monitor"
                            size={22}
                            color={is_active ? '#52c41a' : '#8c8c8c'}
                        />
                    </View>

                    <View style={styles.deviceText}>
                        <Text style={styles.deviceName}>{device_name}</Text>
                        <Text style={styles.browserText}>{browser}</Text>
                    </View>
                </View>

                <View
                    style={[
                        styles.statusBadge,
                        {
                            backgroundColor: is_active ? '#f6ffed' : '#fafafa',
                            borderColor: is_active ? '#b7eb8f' : '#d9d9d9',
                        },
                    ]}
                >
                    {is_active ? (
                        <Ionicons
                            name="checkmark-circle"
                            size={13}
                            color="#52c41a"
                            style={{ marginRight: 4 }}
                        />
                    ) : (
                        <Ionicons
                            name="close-circle"
                            size={13}
                            color="#8c8c8c"
                            style={{ marginRight: 4 }}
                        />
                    )}
                    <Text
                        style={[
                            styles.statusText,
                            { color: is_active ? '#52c41a' : '#8c8c8c' },
                        ]}
                    >
                        {is_active ? 'Active' : 'Inactive'}
                    </Text>
                </View>
            </View>

            <View style={styles.divider} />

            <View style={styles.detailGrid}>
                <View style={styles.detailCell}>
                    <View style={styles.detailLabelRow}>
                        <Feather
                            name="map-pin"
                            size={12}
                            color="#8c8c8c"
                            style={{ marginRight: 4 }}
                        />
                        <Text style={styles.detailLabel}>IP ADDRESS</Text>
                    </View>
                    <View style={styles.codeChip}>
                        <Text style={styles.codeText}>{ip_address}</Text>
                    </View>
                </View>

                <View style={styles.detailCell}>
                    <Text style={styles.detailLabel}>DEVICE TYPE</Text>
                    <Text style={styles.detailValue}>
                        {device_type
                            ? device_type.charAt(0).toUpperCase() + device_type.slice(1)
                            : '—'}
                    </Text>
                </View>

                <View style={[styles.detailCell, styles.detailCellFull]}>
                    <View style={styles.detailLabelRow}>
                        <Feather
                            name="clock"
                            size={12}
                            color="#8c8c8c"
                            style={{ marginRight: 4 }}
                        />
                        <Text style={styles.detailLabel}>LAST SEEN</Text>
                    </View>
                    <Text style={styles.detailValue}>
                        {last_seen ? dayjs(last_seen).format('MMMM D, YYYY') : '—'}
                    </Text>
                </View>
            </View>
        </View>
    )
}

export default function DeviceSessions() {
    const { token } = useAuth()
    const [user, setUser] = useState<User | null>(null)

    useEffect(() => {
        const loadUser = async () => {
            const storedUser = await AsyncStorage.getItem('data')
            if (storedUser) setUser(JSON.parse(storedUser))
        }
        loadUser()
    }, [user])

    const { data, isLoading } = useGetDeviceSession({
        limit: 100,
        orderBy: 'created_at',
        sortBy: 'desc',
        user_id: `${user?.user_id}`,
        authorization: token,
    })

    return (
        <View style={styles.container}>
            <ScrollView
                style={{ flex: 1 }}
                contentContainerStyle={{
                    padding: 16,
                    paddingBottom: 40,
                    flexGrow: 1,
                    justifyContent: 'flex-start',
                    gap: 10
                }}
                showsVerticalScrollIndicator
                keyboardShouldPersistTaps="handled"
                scrollEventThrottle={16}
                nestedScrollEnabled={true}
            >
                <Stack.Screen
                    options={{
                        title: 'Device Sessions',
                        headerBackButtonDisplayMode: 'minimal',
                    }}
                />


                {isLoading
                    ? Array.from({ length: 8 }).map((_, index) => (
                        <DeviceCardSkeleton key={index} />
                    ))
                    : data?.data.totalCount === 0
                        ? <NoData />
                        : data?.data.edges.map((session) => (
                            <Pressable
                                key={session.node.device_session_id}
                                android_ripple={{ color: '#ddd' }}
                            >
                                <DeviceCard {...session.node} />
                            </Pressable>
                        ))
                }
            </ScrollView>
        </View >
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    scroll: {
        flex: 1,
    },
    scrollContent: {
        padding: 16,
        paddingBottom: 40,
        flexGrow: 1,
        gap: 10,
    },
    noDataContainer: {
        alignItems: 'center',
        gap: 12,
    },
    noDataText: {
        fontSize: 14,
        color: '#bfbfbf',
    },
    card: {
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.06,
        shadowRadius: 6,
        elevation: 2,
    },
    cardHeader: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        justifyContent: 'space-between',
        marginBottom: 14,
    },
    deviceInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
        gap: 12,
    },
    avatar: {
        width: 52,
        height: 52,
        borderRadius: 26,
        alignItems: 'center',
        justifyContent: 'center',
    },
    deviceText: {
        flex: 1,
        gap: 3,
    },
    deviceName: {
        fontSize: 16,
        fontWeight: '600',
        color: '#1a1a1a',
    },
    browserText: {
        fontSize: 13,
        color: '#8c8c8c',
    },
    statusBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderRadius: 20,
        paddingHorizontal: 10,
        paddingVertical: 4,
        marginLeft: 8,
        alignSelf: 'flex-start',
    },
    statusText: {
        fontSize: 12,
        fontWeight: '500',
    },
    divider: {
        height: 1,
        backgroundColor: '#f0f0f0',
        marginBottom: 14,
    },
    detailGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 14,
    },
    detailCell: {
        width: '45%',
        gap: 5,
    },
    detailCellFull: {
        width: '100%',
    },
    detailLabelRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    detailLabel: {
        fontSize: 11,
        fontWeight: '600',
        color: '#8c8c8c',
        letterSpacing: 0.5,
    },
    detailValue: {
        fontSize: 14,
        color: '#1a1a1a',
    },
    codeChip: {
        backgroundColor: '#f5f5f5',
        borderWidth: 1,
        borderColor: '#e8e8e8',
        borderRadius: 4,
        paddingHorizontal: 7,
        paddingVertical: 2,
        alignSelf: 'flex-start',
    },
    codeText: {
        fontSize: 13,
        fontFamily: 'Courier',
        color: '#1a1a1a',
    },
})