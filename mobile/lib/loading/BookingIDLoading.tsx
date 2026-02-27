import React from "react";
import { View, StyleSheet } from "react-native";
import { Skeleton } from "moti/skeleton";

export default function BookingIDSkeleton() {
    return (
        <View style={styles.card}>
            {/* Top Row: Service Name + Status */}
            <View style={styles.topRow}>
                <View style={{ flex: 1, marginRight: 8 }}>
                    <Skeleton height={16} radius={4} colorMode="light" />
                </View>
                <Skeleton height={16} width={50} radius={999} colorMode="light" />
            </View>

            {/* Branch Name */}
            <View style={{ marginTop: 8 }}>
                <Skeleton height={14} width={120} radius={4} colorMode="light" />
            </View>

            {/* Schedule Row */}
            <View style={styles.scheduleRow}>
                <View style={styles.scheduleItem}>
                    <Skeleton height={20} width={20} radius={999} colorMode="light" />
                    <View style={{ marginLeft: 6 }}>
                        <Skeleton height={12} width={80} radius={4} colorMode="light" />
                    </View>
                </View>
                <View style={styles.scheduleItem}>
                    <Skeleton height={20} width={20} radius={999} colorMode="light" />
                    <View style={{ marginLeft: 6 }}>
                        <Skeleton height={12} width={80} radius={4} colorMode="light" />
                    </View>
                </View>
            </View>

            {/* Duration Row */}
            <View style={styles.durationRow}>
                <Skeleton height={22} width={22} radius={999} colorMode="light" />
                <View style={{ marginLeft: 6 }}>
                    <Skeleton height={12} width={50} radius={4} colorMode="light" />
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: "#fff",
        borderRadius: 12,
        padding: 16,
        marginBottom: 12,
        shadowColor: "#000",
        shadowOpacity: 0.05,
        shadowOffset: { width: 0, height: 1 },
        shadowRadius: 2,
        elevation: 1,
        marginHorizontal: 10,
        marginVertical: 20
    },
    topRow: {
        flexDirection: "row",
        alignItems: "center",
    },
    scheduleRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginTop: 12,
    },
    scheduleItem: {
        flexDirection: "row",
        alignItems: "center",
    },
    durationRow: {
        flexDirection: "row",
        alignItems: "center",
        marginTop: 12,
    },
});
