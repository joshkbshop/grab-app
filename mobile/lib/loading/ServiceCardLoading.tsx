
import { Skeleton } from 'moti/skeleton';
import React from 'react';
import { StyleSheet, View } from 'react-native';

export default function ServiceCardSkeleton() {
    return (
        <View style={styles.card}>
            <Skeleton
                height={200}
                radius={12}
                colorMode="light"
                width={"100%"}


            />

            <View style={{ marginVertical: 10 }}>
                <Skeleton
                    height={20}
                    width="100%"
                    radius={4}
                    colorMode="light"
                />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        height: 'auto',
        backgroundColor: '#fff',
        borderRadius: 14,
        alignItems: 'flex-start',
        justifyContent: 'center',
        marginHorizontal: 23,
        shadowColor: '#000',
        shadowOpacity: 0.12,
        shadowRadius: 6,
        elevation: 5,
        marginTop: 15,
        padding: 20,
    },
});
