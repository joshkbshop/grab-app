// components/ServiceDetailSkeleton.tsx
import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import { Skeleton } from 'moti/skeleton';

const SCREEN_WIDTH = Dimensions.get('window').width;

export default function ServiceDetailSkeleton() {
    return (
        <View style={styles.container}>
            {/* Image */}
            <Skeleton height={200} width={"100%"} radius={6} colorMode="light" />

            {/* Title */}
            <Skeleton height={28} width="60%" radius={4} colorMode="light" />

            {/* Description */}
            <Skeleton height={16} width="100%" radius={4} colorMode="light" />
            <Skeleton height={16} width="95%" radius={4} colorMode="light" />
            <Skeleton height={16} width="90%" radius={4} colorMode="light" />

            {/* Duration & Price Header */}
            <Skeleton height={20} width="40%" radius={4} colorMode="light" />

            {/* Duration & Price List (2 items as example) */}
            {[1, 2].map((_, i) => (
                <View key={i} style={styles.durationRow}>
                    <Skeleton height={20} width="30%" radius={4} colorMode="light" />
                    <Skeleton height={20} width="30%" radius={4} colorMode="light" />
                </View>
            ))}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 10,
        gap: 12,
    },
    durationRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        backgroundColor: '#fff',
        paddingVertical: 16,
        paddingHorizontal: 12,
        borderRadius: 6,
        marginBottom: 10,
    },
});
