import { Feather } from "@expo/vector-icons";
import dayjs from "dayjs";
import React from "react";
import { TouchableOpacity, View, Text, StyleSheet } from "react-native";


type BookingEdge = {
    node: {
        booking_id: string;
        service: { name: string };
        branch: { name: string };
        schedule_start_time: string;
        schedule_end_time: string;
        status: string;
    };
};

const STATUS_STYLE: Record<string, { bg: string; text: string }> = {
    CONFIRMED: { bg: "#dcfce7", text: "#16a34a" },
    PENDING: { bg: "#fef9c3", text: "#ca8a04" },
    CANCELLED: { bg: "#fee2e2", text: "#dc2626" },
    COMPLETED: { bg: "#e0e7ff", text: "#4338ca" },
};


function StatusBadge({ status }: { status: string }) {
    const style = STATUS_STYLE[status] ?? { bg: "#f3f4f6", text: "#6b7280" };
    return (
        <View style={[styles.badge, { backgroundColor: style.bg }]}>
            <Text style={[styles.badgeText, { color: style.text }]}>
                {status.charAt(0) + status.slice(1).toLowerCase()}
            </Text>
        </View>
    );
}

export default function BookingCard({ item, onPress }: { item: BookingEdge["node"]; onPress: () => void }) {
    const start = dayjs(item.schedule_start_time);
    const end = dayjs(item.schedule_end_time);
    const mins = dayjs.duration(end.diff(start)).asMinutes().toFixed(0);

    return (
        <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.8}>
            <View style={styles.cardTop}>
                <View style={styles.cardTopLeft}>
                    <Text style={styles.serviceName}>{item.service.name}</Text>
                    <View style={styles.branchRow}>
                        <Feather name="map-pin" size={12} color="#9ca3af" />
                        <Text style={styles.branchName}>{item.branch.name}</Text>
                    </View>
                </View>
                <StatusBadge status={item.status} />
            </View>

            <View style={styles.divider} />

            <View style={styles.cardBottom}>
                <View style={styles.metaItem}>
                    <View style={styles.metaIconWrap}>
                        <Feather name="calendar" size={14} color="#6366f1" />
                    </View>
                    <View>
                        <Text style={styles.metaLabel}>Date</Text>
                        <Text style={styles.metaValue}>{start.format("MMM D, YYYY")}</Text>
                    </View>
                </View>

                <View style={styles.metaSep} />

                <View style={styles.metaItem}>
                    <View style={styles.metaIconWrap}>
                        <Feather name="clock" size={14} color="#6366f1" />
                    </View>
                    <View>
                        <Text style={styles.metaLabel}>Time</Text>
                        <Text style={styles.metaValue}>
                            {start.format("hh:mm")} – {end.format("hh:mm A")}
                        </Text>
                    </View>
                </View>

                <View style={styles.metaSep} />

                <View style={styles.metaItem}>
                    <View style={styles.metaIconWrap}>
                        <Feather name="activity" size={14} color="#6366f1" />
                    </View>
                    <View>
                        <Text style={styles.metaLabel}>Duration</Text>
                        <Text style={styles.metaValue}>{mins} mins</Text>
                    </View>
                </View>
            </View>
        </TouchableOpacity>
    );
}
const styles = StyleSheet.create({

    card: {
        backgroundColor: "#ffffff",
        borderRadius: 16,
        marginBottom: 12,
        padding: 16,
        shadowColor: "#000",
        shadowOpacity: 0.06,
        shadowOffset: { width: 0, height: 2 },
        shadowRadius: 8,
        elevation: 3,
    },
    cardTop: {
        flexDirection: "row",
        alignItems: "flex-start",
        justifyContent: "space-between",
        marginBottom: 14,
    },
    cardTopLeft: {
        flex: 1,
        gap: 5,
        marginRight: 12,
    },
    serviceName: {
        fontSize: 16,
        fontWeight: "700",
        color: "#111827",
    },
    branchRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 4,
    },
    branchName: {
        fontSize: 13,
        color: "#9ca3af",
    },

    // Badge
    badge: {
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 20,
    },
    badgeText: {
        fontSize: 12,
        fontWeight: "600",
    },

    divider: {
        height: 1,
        backgroundColor: "#f3f4f6",
        marginBottom: 14,
    },

    cardBottom: {
        flexDirection: "row",
        alignItems: "center",
    },
    metaItem: {
        flex: 1,
        flexDirection: "column",
        alignItems: "flex-start",
        gap: 8,
    },
    metaIconWrap: {
        width: 30,
        height: 30,
        borderRadius: 8,
        backgroundColor: "#eef2ff",
        alignItems: "center",
        justifyContent: "center",
    },
    metaLabel: {
        fontSize: 11,
        color: "#9ca3af",
        fontWeight: "500",
    },
    metaValue: {
        fontSize: 12,
        color: "#111827",
        fontWeight: "600",
    },
    metaSep: {
        width: 1,
        height: 32,
        backgroundColor: "#f3f4f6",
        marginHorizontal: 8,
    },
});