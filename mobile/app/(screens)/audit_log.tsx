import { useGetUserByLogs } from '@/lib/hooks/form/logs/logs.query';
import { useAuth } from '@/lib/hooks/useAuth';
import AuditLogSkeleton from '@/lib/loading/LogsLoading';
import { Feather } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import dayjs from 'dayjs';
import { Stack } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';


type LogType = 'all' | 'success' | 'warning' | 'info' | 'error';

type LogEntry = {
    id: string;
    action: string;
    description: string;
    timestamp: string;
    type: Exclude<LogType, 'all'>;
};

const TYPE_CONFIG = {
    success: { bg: '#f0fdf4', icon: 'check-circle', iconColor: '#22c55e' },
    warning: { bg: '#fffbeb', icon: 'alert-triangle', iconColor: '#f59e0b' },
    info: { bg: '#eff6ff', icon: 'info', iconColor: '#3b82f6' },
    error: { bg: '#fef2f2', icon: 'x-circle', iconColor: '#ef4444' },
};

const FILTERS: LogType[] = ['all', 'success', 'info', 'warning', 'error'];

function LogCard({ item }: { item: LogEntry }) {
    const config = TYPE_CONFIG[item.type];
    const dateOnly = item.timestamp?.split(' ')?.[0] ?? '';

    return (
        <View style={styles.logCard}>
            <View style={[styles.logIconWrap, { backgroundColor: config.bg }]}>
                <Feather name={config.icon as any} size={16} color={config.iconColor} />
            </View>

            <View style={styles.logBody}>
                <View style={styles.logTop}>
                    <Text style={styles.logAction}>{item.action}</Text>
                    <Text style={styles.logTime}>{dateOnly}</Text>
                </View>

                <Text style={styles.logDesc}>{item.description}</Text>
                <Text style={styles.logTimeFull}>{item.timestamp}</Text>
            </View>
        </View>
    );
}

export default function AuditLog() {
    const [user, setUser] = useState<any>(null);
    const { token } = useAuth();
    const [activeFilter, setActiveFilter] = useState<LogType>('all');

    useEffect(() => {
        let mounted = true;

        const loadUser = async () => {
            const storedUser = await AsyncStorage.getItem('data');
            if (storedUser && mounted) {
                setUser(JSON.parse(storedUser));
            }
        };

        loadUser();

        return () => {
            mounted = false;
        };
    }, []);

    const { data, isLoading } = useGetUserByLogs(
        {
            type: activeFilter === 'all' ? '' : activeFilter,
            authorization: token,
            user_id: user?.user_id,
        }
    );

    if (isLoading) {
        return (
            <AuditLogSkeleton />
        );
    }

    const logs: LogEntry[] = Array.isArray(data?.data)
        ? data.data.map((log: any) => ({
            id: log.logs_id,
            action: log.action,
            description: log.action,
            timestamp: dayjs(log.created_at).format("MMMM DD YYYY hh:mm:ss A"),
            type: log.type as Exclude<LogType, 'all'>,
        }))
        : [];

    return (
        <SafeAreaView style={styles.safeArea}>
            <Stack.Screen
                options={{
                    title: 'Audit Logs',
                    headerStyle: { backgroundColor: '#f5f6f8' },
                    headerShadowVisible: false,
                    headerBackButtonDisplayMode: 'minimal',
                }}
            />

            <FlatList
                data={logs}
                keyExtractor={(item) => item.id}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.listContent}
                ListHeaderComponent={() => (
                    <View style={styles.header}>
                        <View style={styles.titleRow}>
                            <View style={styles.titleIconWrap}>
                                <Feather name="file-text" size={20} color="#6366f1" />
                            </View>

                            <View>
                                <Text style={styles.title}>Audit Log</Text>
                                <Text style={styles.subtitle}>
                                    {logs.length} recorded activities
                                </Text>
                            </View>
                        </View>

                        <FlatList
                            data={FILTERS}
                            horizontal
                            showsHorizontalScrollIndicator={false}
                            keyExtractor={(f) => f}
                            contentContainerStyle={styles.filtersRow}
                            renderItem={({ item }) => (
                                <TouchableOpacity
                                    style={[
                                        styles.filterChip,
                                        activeFilter === item && styles.filterChipActive,
                                    ]}
                                    onPress={() => setActiveFilter(item)}
                                    activeOpacity={0.7}
                                >
                                    <Text
                                        style={[
                                            styles.filterChipText,
                                            activeFilter === item && styles.filterChipTextActive,
                                        ]}
                                    >
                                        {item[0].toUpperCase() + item.slice(1).toLowerCase()}
                                    </Text>
                                </TouchableOpacity>
                            )}
                        />
                    </View>
                )}
                ListEmptyComponent={() => (
                    <View style={styles.emptyState}>
                        <View style={styles.emptyIconWrap}>
                            <Feather name="inbox" size={28} color="#9ca3af" />
                        </View>
                        <Text style={styles.emptyTitle}>No logs found</Text>
                        <Text style={styles.emptySubtitle}>No activity matches this filter</Text>
                    </View>
                )}
                renderItem={({ item }) => <LogCard item={item} />}
            />
        </SafeAreaView>
    );
}

/* =========================
   STYLES
========================= */

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#f5f6f8',
    },

    listContent: {
        paddingHorizontal: 20,
        paddingBottom: 40,
    },

    header: {
        paddingBottom: 16,
        gap: 16,
    },

    titleRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 14,
    },

    titleIconWrap: {
        width: 48,
        height: 48,
        borderRadius: 14,
        backgroundColor: '#eef2ff',
        alignItems: 'center',
        justifyContent: 'center',
    },

    title: {
        fontSize: 22,
        fontWeight: '800',
        color: '#111827',
        letterSpacing: -0.4,
    },

    subtitle: {
        fontSize: 13,
        color: '#9ca3af',
        fontWeight: '500',
        marginTop: 2,
    },

    filtersRow: {
        gap: 8,
        paddingVertical: 4,
    },

    filterChip: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
        backgroundColor: '#ffffff',
        borderWidth: 1.5,
        borderColor: '#e5e7eb',
    },

    filterChipActive: {
        backgroundColor: '#6366f1',
        borderColor: '#6366f1',
    },

    filterChipText: {
        fontSize: 13,
        fontWeight: '600',
        color: '#6b7280',
    },

    filterChipTextActive: {
        color: '#ffffff',
    },

    logCard: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: 14,
        backgroundColor: '#ffffff',
        borderRadius: 14,
        padding: 14,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
        marginBottom: 10,
    },

    logIconWrap: {
        width: 36,
        height: 36,
        borderRadius: 10,
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 2,
    },

    logBody: {
        flex: 1,
        gap: 4,
    },

    logTop: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },

    logAction: {
        fontSize: 14,
        fontWeight: '700',
        color: '#111827',
    },

    logTime: {
        fontSize: 11,
        color: '#9ca3af',
        fontWeight: '500',
    },

    logDesc: {
        fontSize: 13,
        color: '#6b7280',
        lineHeight: 18,
    },

    logTimeFull: {
        fontSize: 11,
        color: '#c4c9d4',
        fontWeight: '500',
        marginTop: 2,
    },

    emptyState: {
        alignItems: 'center',
        paddingVertical: 60,
        gap: 10,
    },

    emptyIconWrap: {
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: '#f3f4f6',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 4,
    },

    emptyTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: '#374151',
    },

    emptySubtitle: {
        fontSize: 13,
        color: '#9ca3af',
    },
});