import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Skeleton } from 'moti/skeleton';
import { Flex } from '@ant-design/react-native';

export function BookingCardSkeleton() {
    return (
        <View style={styles.card}>
            <Flex direction="column" style={{ width: '100%', gap: 12 }}>
                <Flex align="center" justify="between" style={{ width: '100%', height: 50 }}>
                    <View style={{ flex: 1, gap: 6 }}>
                        <Skeleton width={140} height={18} radius={4} colorMode='light' />
                        <Skeleton width={100} height={14} radius={4} colorMode='light' />
                    </View>
                    <Skeleton width={60} height={24} radius={12} colorMode='light' />
                </Flex>

                <Flex align="center" justify="between" style={{ width: '100%' }}>
                    <Flex direction="column" style={{ gap: 5 }}>
                        <Skeleton width={120} height={14} radius={4} colorMode='light' />
                        <Skeleton width={120} height={14} radius={4} colorMode='light' />
                    </Flex>

                    <Flex direction="column" style={{ gap: 5 }} >
                        <Skeleton width={50} height={14} radius={4} colorMode='light' />
                    </Flex>
                </Flex>
            </Flex>
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        padding: 16,
        marginBottom: 12,
        backgroundColor: '#fff',
        borderRadius: 8,
        shadowColor: '#000',
        shadowOpacity: 0.05,
        shadowOffset: { width: 0, height: 1 },
        shadowRadius: 2,
        elevation: 1,
    },
});
