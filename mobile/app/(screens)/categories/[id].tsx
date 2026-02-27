import { useGetService } from '@/lib/hooks/form/service/service.query';
import ServiceCardSkeleton from '@/lib/loading/ServiceCardLoading';
import { Feather } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useMemo, useState } from 'react';
import { FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function ServiceID() {
    const params = useLocalSearchParams();
    const router = useRouter();
    const { id } = params;

    const [search, setSearch] = useState<string>("");
    const [limit] = useState<number>(20);
    const [after] = useState<string | null>("");
    const [sortBy] = useState<string>("desc");
    const [orderBy] = useState<string>("created_at");

    const { data, isLoading } = useGetService({
        sortBy, orderBy, limit, search, after,
        slug: String(id ?? "")
    });

    const categoryLabel = String(id ?? "").replace(/-/g, " ");

    const filteredData = useMemo(() => {
        if (!data?.data.edges) return [];
        if (!search) return data.data.edges;

        const lowerSearch = search.toLowerCase();

        return data.data.edges.filter(({ node }) =>
            node.name.toLowerCase().includes(lowerSearch) ||
            (node.description?.toLowerCase().includes(lowerSearch) ?? false)
        );
    }, [data, search]);

    return (
        <View style={styles.screen}>
            <FlatList
                data={isLoading ? Array.from({ length: 6 }) : filteredData}
                keyExtractor={(item, index) =>
                    isLoading ? `skeleton-${index}` : item.node.service_id
                }
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.listContent}

                ListHeaderComponent={() => (
                    <View style={styles.headerBlock}>
                        <View style={styles.categoryBadge}>
                            <Feather name="grid" size={12} color="#6366f1" />
                            <Text style={styles.categoryBadgeText}>Category</Text>
                        </View>
                        <Text style={styles.headerTitle}>{categoryLabel}</Text>
                        <Text style={styles.headerSubtitle}>
                            Browse available services and select your preferred one.
                        </Text>
                        <View style={styles.searchWrap}>
                            <Feather name="search" size={15} color="#9ca3af" style={styles.searchIcon} />
                            <TextInput
                                placeholder="Search services..."
                                placeholderTextColor="#c4c9d4"
                                value={search}
                                onChangeText={setSearch}
                                style={styles.searchInput}
                            />
                            {search.length > 0 && (
                                <TouchableOpacity onPress={() => setSearch("")}>
                                    <Feather name="x" size={15} color="#9ca3af" />
                                </TouchableOpacity>
                            )}
                        </View>
                    </View>
                )}

                ListEmptyComponent={() =>
                    !isLoading ? (
                        <View style={styles.emptyState}>
                            <View style={styles.emptyIconWrap}>
                                <Feather name="inbox" size={28} color="#9ca3af" />
                            </View>
                            <Text style={styles.emptyTitle}>No services found</Text>
                            <Text style={styles.emptySubtitle}>Try a different search term</Text>
                        </View>
                    ) : null
                }

                renderItem={({ item }) =>
                    isLoading ? (
                        <ServiceCardSkeleton />
                    ) : (
                        <TouchableOpacity
                            onPress={() => router.push({
                                pathname: "/categories/services/[id]",
                                params: { id: item.node.service_id }
                            })}
                            style={styles.card}
                            activeOpacity={0.85}
                        >
                            <Image
                                source={require('@/assets/default.jpg')}
                                style={styles.cardImage}
                                contentFit="cover"
                            />

                            <View style={styles.imageBadge}>
                                <Feather name="arrow-right" size={12} color="#fff" />
                            </View>

                            <View style={styles.cardBody}>
                                <Text style={styles.cardTitle}>{item.node.name}</Text>
                                {item.node.description && (
                                    <Text style={styles.cardDesc} numberOfLines={2}>
                                        {item.node.description}
                                    </Text>
                                )}
                                <View style={styles.cardFooter}>
                                    <View style={styles.bookBtn}>
                                        <Text style={styles.bookBtnText}>Book Now</Text>
                                        <Feather name="arrow-right" size={13} color="#6366f1" />
                                    </View>
                                </View>
                            </View>
                        </TouchableOpacity>
                    )
                }
            />
        </View>
    );
}

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: "#f5f6f8",
    },
    listContent: {
        paddingBottom: 100,
    },

    headerBlock: {
        paddingHorizontal: 20,
        paddingTop: 28,
        paddingBottom: 24,
        gap: 10,
    },
    categoryBadge: {
        flexDirection: "row",
        alignItems: "center",
        gap: 5,
        backgroundColor: "#eef2ff",
        alignSelf: "flex-start",
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 20,
        marginBottom: 4,
    },
    categoryBadgeText: {
        fontSize: 11,
        fontWeight: "700",
        color: "#6366f1",
        textTransform: "uppercase",
        letterSpacing: 0.5,
    },
    headerTitle: {
        fontSize: 30,
        fontWeight: "800",
        color: "#111827",
        letterSpacing: -0.5,
        textTransform: "capitalize",
    },
    headerSubtitle: {
        fontSize: 14,
        color: "#9ca3af",
        lineHeight: 20,
    },

    searchWrap: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#ffffff",
        borderRadius: 14,
        paddingHorizontal: 14,
        paddingVertical: 2,
        marginTop: 6,
        borderWidth: 1.5,
        borderColor: "#e5e7eb",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.04,
        shadowRadius: 4,
        elevation: 2,
    },
    searchIcon: {
        marginRight: 8,
    },
    searchInput: {
        flex: 1,
        fontSize: 14,
        color: "#111827",
        paddingVertical: 12,
    },

    card: {
        backgroundColor: "#ffffff",
        borderRadius: 18,
        marginHorizontal: 20,
        marginBottom: 16,
        overflow: "hidden",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.07,
        shadowRadius: 10,
        elevation: 4,
    },
    cardImage: {
        width: "100%",
        height: 180,
    },
    imageBadge: {
        position: "absolute",
        top: 14,
        right: 14,
        width: 30,
        height: 30,
        borderRadius: 15,
        backgroundColor: "rgba(99,102,241,0.85)",
        alignItems: "center",
        justifyContent: "center",
    },
    cardBody: {
        padding: 16,
        gap: 6,
    },
    cardTitle: {
        fontSize: 17,
        fontWeight: "700",
        color: "#111827",
    },
    cardDesc: {
        fontSize: 13,
        color: "#9ca3af",
        lineHeight: 19,
    },
    cardFooter: {
        marginTop: 8,
    },
    bookBtn: {
        flexDirection: "row",
        alignItems: "center",
        gap: 5,
        alignSelf: "flex-start",
        backgroundColor: "#eef2ff",
        paddingHorizontal: 14,
        paddingVertical: 8,
        borderRadius: 20,
    },
    bookBtnText: {
        fontSize: 13,
        fontWeight: "700",
        color: "#6366f1",
    },

    emptyState: {
        alignItems: "center",
        paddingVertical: 60,
        gap: 10,
    },
    emptyIconWrap: {
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: "#f3f4f6",
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 4,
    },
    emptyTitle: {
        fontSize: 16,
        fontWeight: "700",
        color: "#374151",
    },
    emptySubtitle: {
        fontSize: 13,
        color: "#9ca3af",
    },
});