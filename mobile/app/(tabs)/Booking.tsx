import { useGetBooking } from "@/lib/hooks/form/booking/booking.query";
import { useAuth } from "@/lib/hooks/useAuth";
import { BookingCardSkeleton } from "@/lib/loading/BookingLoading";
import BookingCard from "@/lib/ui/BookingCard";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";

import dayjs from "dayjs";
import duration from "dayjs/plugin/duration";


import useSocket from "@/lib/hooks/useSocket";
import {
    FlatList,
    StyleSheet,
    Text,
    View,
} from "react-native";

dayjs.extend(duration);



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


export default function Booking() {
    const router = useRouter();
    const socket = useSocket();
    const { token } = useAuth();
    const [search] = useState("");
    const [sortBy] = useState("desc");
    const [orderBy] = useState("created_at");
    const [limit] = useState(20);
    const [schedule_start_time] = useState<string | null>("");
    const [schedule_end_time] = useState<string | null>("");
    const [branch_id] = useState<string | undefined>("");
    const [after] = useState<string | null>(null);
    const [type] = useState<string | undefined>("");
    const [status] = useState("");
    const [user] = useState<any>();

    const { data, isLoading, refetch } = useGetBooking({
        user_id: user?.user_id,
        orderBy,
        sortBy,
        type,
        status,
        authorization: token,
        after,
        limit,
        schedule_start_time,
        schedule_end_time,
        search,
        branch_id,
    });


    useEffect(() => {
        const handleUpdate = () => refetch();
        socket.on("booking:create", handleUpdate)
        socket.on("bookingUpadateStatus:updated", handleUpdate);
        return () => {
            socket.off("booking:create", handleUpdate)
            socket.off("bookingUpadateStatus:updated", handleUpdate);
        }

    }, [socket, refetch])

    return (
        <FlatList<BookingEdge>
            showsVerticalScrollIndicator={false}
            ListHeaderComponent={() => (
                <View style={styles.header}>
                    <Text style={styles.title}>My Bookings</Text>
                    <Text style={styles.subtitle}>
                        Track your upcoming and past appointments in one place.
                    </Text>
                </View>
            )}
            data={isLoading ? (Array.from({ length: 8 }) as any[]) : data?.data.edges}
            keyExtractor={(item, index) =>
                isLoading ? `skeleton-${index}` : item.node.booking_id
            }
            renderItem={({ item }) =>
                isLoading ? (
                    <BookingCardSkeleton />
                ) : (
                    <BookingCard
                        item={item.node}
                        onPress={() =>
                            router.push({
                                pathname: "/(screens)/booking/[id]",
                                params: { id: item.node.booking_id },
                            })
                        }
                    />
                )
            }
            contentContainerStyle={styles.listContent}
        />
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#f5f6f8",
    },
    listContent: {
        paddingHorizontal: 16,
        paddingBottom: 50,
    },

    header: {
        paddingTop: 24,
        paddingBottom: 20,
    },
    title: {
        fontSize: 26,
        fontWeight: "800",
        color: "#111827",
        marginBottom: 6,
    },
    subtitle: {
        fontSize: 14,
        color: "#9ca3af",
        lineHeight: 20,
    },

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
        flexDirection: "row",
        alignItems: "center",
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