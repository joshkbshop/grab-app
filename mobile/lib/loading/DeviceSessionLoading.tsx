import React from 'react'
import { View, StyleSheet } from 'react-native'
import { Skeleton } from 'moti/skeleton'

export function DeviceCardSkeleton() {
    return (
        <View style={styles.card}>
            <View style={styles.header}>
                <Skeleton width={52} height={52} radius={26} colorMode='light' />

                <View style={{ flex: 1, gap: 6 }}>
                    <Skeleton width={140} height={16} colorMode='light' />
                    <Skeleton width={100} height={12} colorMode='light' />
                </View>

                <Skeleton width={70} height={20} radius={20} colorMode='light' />
            </View>

            <View style={styles.divider} />
            <View style={styles.grid}>
                <View style={styles.cell}>
                    <Skeleton width={100} height={12} colorMode='light' />
                    <Skeleton width={120} height={14} colorMode='light' />
                </View>

                <View style={styles.cell}>
                    <Skeleton width={100} height={12} colorMode='light' />
                    <Skeleton width={80} height={14} colorMode='light' />
                </View>

                <View style={styles.fullCell}>
                    <Skeleton width={100} height={12} colorMode='light' />
                    <Skeleton width={160} height={14} colorMode='light' />
                </View>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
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
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    divider: {
        height: 1,
        backgroundColor: '#dadada',
        marginVertical: 14,
    },
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 14,
    },
    cell: {
        width: '45%',
        gap: 6,
    },
    fullCell: {
        width: '100%',
        gap: 6,
    },
})
