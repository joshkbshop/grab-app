import AsyncStorage from "@react-native-async-storage/async-storage";
import dayjs from 'dayjs';
import duration from 'dayjs/plugin/duration';
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { TbCut, TbMassage } from 'react-icons/tb';
import { Dimensions, FlatList, Platform, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Feather } from "@expo/vector-icons";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";

import { useGetBooking } from "@/lib/hooks/form/booking/booking.query";
import { useAuth } from "@/lib/hooks/useAuth";
import { getGreeting } from "@/lib/util/greetings";
import { BookingCardSkeleton } from "@/lib/loading/BookingLoading";
import BookingCard from "@/lib/ui/BookingCard";

dayjs.extend(duration);

const SCREEN_WIDTH = Dimensions.get("window").width;
const PADDING = 20;
const SPACING = 12;

const CATEGORY_COLORS: Record<string, { bg: string; accent: string; icon: string }> = {
    massage: { bg: "#f0fdf4", accent: "#16a34a", icon: "#bbf7d0" },
    salon: { bg: "#fff7ed", accent: "#ea580c", icon: "#fed7aa" },
};

export default function Home() {
    const { token } = useAuth();
    const router = useRouter();
    const [user, setUser] = useState<any>();
    const [search] = useState("");
    const [sortBy] = useState("desc");
    const [orderBy] = useState("created_at");
    const [schedule_start_time] = useState<string | null>("");
    const [schedule_end_time] = useState<string | null>("");
    const [branch_id] = useState<string | undefined>("");
    const [after] = useState<string | null>(null);
    const [type] = useState<string | undefined>("");
    const [status] = useState("");

    useEffect(() => {
        const loadUser = async () => {
            const storedUser = await AsyncStorage.getItem("data");
            if (storedUser) setUser(JSON.parse(storedUser));
        };
        loadUser();
    }, []);

    const categories = [
        {
            name: "Massage",
            slug: "massage",
            description: "Relax & restore",
            icon: Platform.OS === "web"
                ? <TbMassage size={28} color="#16a34a" />
                : <MaterialIcons name="spa" size={28} color="#16a34a" />,
        },
        {
            name: "Salon",
            slug: "salon",
            description: "Style & grooming",
            icon: Platform.OS === "web"
                ? <TbCut size={28} color="#ea580c" />
                : <MaterialIcons name="content-cut" size={28} color="#ea580c" />,
        },
    ];

    const numColumns = Math.max(1, Math.floor(
        (SCREEN_WIDTH - 2 * PADDING + SPACING) / (150 + SPACING)
    ));
    const squareWidth = (SCREEN_WIDTH - 2 * PADDING - SPACING * (numColumns - 1)) / numColumns;

    const { data, isLoading } = useGetBooking({
        user_id: user?.user_id,
        orderBy, sortBy, type, status,
        authorization: token,
        after, limit: 5,
        schedule_start_time, schedule_end_time,
        search, branch_id,
    });


    return (
        <FlatList
            data={categories}
            keyExtractor={(item) => item.slug}
            numColumns={numColumns}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.listContent}
            columnWrapperStyle={numColumns > 1
                ? { gap: SPACING, marginBottom: SPACING }
                : undefined
            }

            ListHeaderComponent={() => (
                <View>
                    <View style={styles.header}>
                        <View>
                            <Text style={styles.greeting}>{getGreeting()} 👋</Text>
                            <Text style={styles.userName}>{user?.Profile?.first_name} {user?.Profile?.last_name}</Text>
                        </View>
                        <TouchableOpacity
                            style={styles.avatarBtn}
                            onPress={() => router.push("/(tabs)/Profile")}
                        >
                            <Text style={styles.avatarInitial}>
                                {`${user?.Profile?.first_name[0]}`}
                            </Text>
                        </TouchableOpacity>
                    </View>

                    <View style={styles.banner}>
                        <View style={styles.bannerTextWrap}>
                            <Text style={styles.bannerTitle}>Book a session{"\n"}anytime, anywhere.</Text>
                            <TouchableOpacity style={styles.bannerBtn}
                                onPress={() => router.push("/+not-found")}
                            >
                                <Text style={styles.bannerBtnText}>Explore</Text>
                                <Feather name="arrow-right" size={14} color="#fff" />
                            </TouchableOpacity>
                        </View>
                        <View style={styles.bannerDeco}>
                            <MaterialIcons name="spa" size={72} color="rgba(255,255,255,0.15)" />
                        </View>
                    </View>

                    <Text style={styles.sectionTitle}>Services</Text>
                </View>
            )}

            renderItem={({ item }) => {
                const colors = CATEGORY_COLORS[item.slug] ?? { bg: "#f9fafb", accent: "#6b7280", icon: "#e5e7eb" };
                return (
                    <TouchableOpacity
                        onPress={() => router.push({
                            pathname: "/(screens)/categories/[id]",
                            params: { id: item.slug },
                        })}
                        style={[styles.categoryCard, { width: squareWidth, backgroundColor: colors.bg }]}
                        activeOpacity={0.8}
                    >
                        <View style={[styles.categoryIconWrap, { backgroundColor: colors.icon }]}>
                            {item.icon}
                        </View>
                        <Text style={[styles.categoryName, { color: colors.accent }]}>{item.name}</Text>
                        <Text style={styles.categoryDesc}>{item.description}</Text>
                        <View style={[styles.categoryArrow, { backgroundColor: colors.icon }]}>
                            <Feather name="arrow-right" size={12} color={colors.accent} />
                        </View>
                    </TouchableOpacity>
                );
            }}

            ListFooterComponent={() => (
                <View style={styles.footer}>
                    <View style={styles.sectionRow}>
                        <Text style={styles.sectionTitle}>Recent Bookings</Text>
                        <TouchableOpacity onPress={() => router.push("/(tabs)/Booking")}>
                            <Text style={styles.seeAll}>See all</Text>
                        </TouchableOpacity>
                    </View>

                    {isLoading
                        ? Array.from({ length: 3 }).map((_, i) => <BookingCardSkeleton key={i} />)
                        : data?.data.edges.length === 0
                            ? (
                                <View style={styles.emptyState}>
                                    <Feather name="calendar" size={32} color="#d1d5db" />
                                    <Text style={styles.emptyText}>No bookings yet</Text>
                                    <Text style={styles.emptySubText}>Your upcoming appointments will appear here</Text>
                                </View>
                            )
                            : data?.data.edges.map((item) => (
                                <BookingCard
                                    key={item.node.booking_id}
                                    item={item.node}
                                    onPress={() => router.push({
                                        pathname: "/(screens)/booking/[id]",
                                        params: { id: item.node.booking_id },
                                    })}
                                />
                            ))
                    }
                </View>
            )}
        />
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
    },
    listContent: {
        paddingHorizontal: PADDING,
    },

    header: {
        height: 80,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingBottom: 20,
    },
    greeting: {
        fontSize: 14,
        color: "#9ca3af",
        fontWeight: "500",
    },
    userName: {
        fontSize: 24,
        fontWeight: "800",
        color: "#111827",
        marginTop: 2,
    },
    avatarBtn: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: "#6366f1",
        alignItems: "center",
        justifyContent: "center",
        shadowColor: "#6366f1",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 5,
    },
    avatarInitial: {
        color: "#fff",
        fontSize: 18,
        fontWeight: "700",
    },

    banner: {
        backgroundColor: "#6366f1",
        borderRadius: 20,
        padding: 24,
        marginBottom: 24,
        flexDirection: "row",
        alignItems: "center",
        overflow: "hidden",
        shadowColor: "#6366f1",
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.35,
        shadowRadius: 12,
        elevation: 8,
    },
    bannerTextWrap: {
        flex: 1,
        gap: 16,
    },
    bannerTitle: {
        color: "#fff",
        fontSize: 20,
        fontWeight: "800",
        lineHeight: 28,
    },
    bannerBtn: {
        flexDirection: "row",
        alignItems: "center",
        gap: 6,
        backgroundColor: "rgba(255,255,255,0.2)",
        alignSelf: "flex-start",
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
    },
    bannerBtnText: {
        color: "#fff",
        fontWeight: "700",
        fontSize: 13,
    },
    bannerDeco: {
        position: "absolute",
        right: -10,
        bottom: -10,
        opacity: 0.6,
    },

    sectionTitle: {
        fontSize: 16,
        fontWeight: "700",
        color: "#111827",
        marginBottom: 12,
        letterSpacing: 0.2,
    },
    sectionRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: 12,
    },
    seeAll: {
        fontSize: 13,
        color: "#6366f1",
        fontWeight: "600",
    },

    categoryCard: {
        borderRadius: 16,
        padding: 16,
        gap: 8,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 6,
        elevation: 2,
    },
    categoryIconWrap: {
        width: 48,
        height: 48,
        borderRadius: 14,
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 4,
    },
    categoryName: {
        fontSize: 16,
        fontWeight: "700",
    },
    categoryDesc: {
        fontSize: 12,
        color: "#9ca3af",
    },
    categoryArrow: {
        width: 24,
        height: 24,
        borderRadius: 12,
        alignItems: "center",
        justifyContent: "center",
        marginTop: 4,
        alignSelf: "flex-end",
    },

    footer: {
        marginTop: 24,
    },

    emptyState: {
        alignItems: "center",
        paddingVertical: 36,
        gap: 8,
        backgroundColor: "#fff",
        borderRadius: 16,
    },
    emptyText: {
        fontSize: 15,
        fontWeight: "700",
        color: "#374151",
    },
    emptySubText: {
        fontSize: 13,
        color: "#9ca3af",
        textAlign: "center",
        paddingHorizontal: 32,
    },
});