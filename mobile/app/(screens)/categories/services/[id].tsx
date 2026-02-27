import { useServiceById } from '@/lib/hooks/form/service/service.query';
import ServiceDetailSkeleton from '@/lib/loading/ServiceDetailLoading';
import { Feather } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const formatPrice = (price: number) =>
    Intl.NumberFormat('en-US', { style: 'currency', currency: 'PHP' }).format(price);

export default function ServiceID() {
    const { id } = useLocalSearchParams();
    const router = useRouter();
    const { data, isLoading } = useServiceById({ id: String(id) });
    const service = data?.data;

    return (
        <SafeAreaView style={styles.safeArea}>
            <Stack.Screen
                options={{
                    title: service?.name ?? "Service",
                    headerBackButtonDisplayMode: "minimal",
                    headerStyle: { backgroundColor: "#f5f6f8" },
                    headerShadowVisible: false,
                }}
            />

            {isLoading ? (
                <ServiceDetailSkeleton />
            ) : (
                <View style={styles.container}>
                    <ScrollView
                        showsVerticalScrollIndicator={false}
                        contentContainerStyle={styles.scrollContent}
                    >
                        <View style={styles.imageWrap}>
                            <Image
                                style={styles.image}
                                source={require('@/assets/default.jpg')}
                                contentFit="cover"
                            />
                            <View style={styles.imageChip}>
                                <Feather name="grid" size={11} color="#6366f1" />
                                <Text style={styles.imageChipText}>Service</Text>
                            </View>
                        </View>

                        <View style={styles.infoCard}>
                            <Text style={styles.serviceName}>{service?.name}</Text>
                            <Text style={styles.serviceDesc}>
                                {service?.description || "No description available."}
                            </Text>
                        </View>

                        <View style={styles.section}>
                            <View style={styles.sectionHeader}>
                                <View style={styles.sectionIconWrap}>
                                    <Feather name="clock" size={14} color="#6366f1" />
                                </View>
                                <Text style={styles.sectionTitle}>Duration & Pricing</Text>
                            </View>

                            <View style={styles.pricingGrid}>
                                {service?.DurationPrice?.map((item: any) => (
                                    <View key={String(item.duration)} style={styles.pricingCard}>
                                        <View style={styles.pricingDurationWrap}>
                                            <Feather name="clock" size={14} color="#6366f1" />
                                            <Text style={styles.pricingDuration}>{item.duration} min</Text>
                                        </View>
                                        <Text style={styles.pricingPrice}>{formatPrice(item.price)}</Text>
                                    </View>
                                ))}
                            </View>
                        </View>

                        <View style={styles.section}>
                            <View style={styles.sectionHeader}>
                                <View style={styles.sectionIconWrap}>
                                    <Feather name="check-circle" size={14} color="#6366f1" />
                                </View>
                                <Text style={styles.sectionTitle}>What{"'"}s Included</Text>
                            </View>
                            {["Professional licensed therapist", "Premium massage oils", "Complimentary towels"].map((perk) => (
                                <View key={perk} style={styles.perkRow}>
                                    <Feather name="check" size={14} color="#22c55e" />
                                    <Text style={styles.perkText}>{perk}</Text>
                                </View>
                            ))}
                        </View>

                        <View style={{ height: 100 }} />
                    </ScrollView>

                    <View style={styles.ctaWrap}>
                        <TouchableOpacity
                            style={styles.ctaBtn}
                            activeOpacity={0.85}
                            onPress={() => router.push({
                                pathname: "/(screens)/booking/create",
                                params: { service_id: String(id) }
                            })}
                        >
                            <Feather name="calendar" size={18} color="#fff" />
                            <Text style={styles.ctaBtnText}>Book Now</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            )}
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: "#f5f6f8",
    },
    container: {
        flex: 1,
    },
    scrollContent: {
        paddingHorizontal: 20,
        paddingTop: 8,
    },

    // Image
    imageWrap: {
        borderRadius: 20,
        overflow: "hidden",
        marginBottom: 16,
        position: "relative",
    },
    image: {
        width: "100%",
        height: 220,
    },
    imageChip: {
        position: "absolute",
        top: 14,
        left: 14,
        flexDirection: "row",
        alignItems: "center",
        gap: 5,
        backgroundColor: "rgba(255,255,255,0.92)",
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 20,
    },
    imageChipText: {
        fontSize: 11,
        fontWeight: "700",
        color: "#6366f1",
        textTransform: "uppercase",
        letterSpacing: 0.5,
    },

    // Info card
    infoCard: {
        backgroundColor: "#ffffff",
        borderRadius: 16,
        padding: 18,
        marginBottom: 16,
        gap: 10,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.06,
        shadowRadius: 8,
        elevation: 3,
    },
    serviceName: {
        fontSize: 24,
        fontWeight: "800",
        color: "#111827",
        letterSpacing: -0.4,
    },
    serviceDesc: {
        fontSize: 14,
        color: "#6b7280",
        lineHeight: 22,
        textAlign: "justify",
    },

    // Sections
    section: {
        backgroundColor: "#ffffff",
        borderRadius: 16,
        padding: 18,
        marginBottom: 16,
        gap: 14,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.06,
        shadowRadius: 8,
        elevation: 3,
    },
    sectionHeader: {
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
    },
    sectionIconWrap: {
        width: 30,
        height: 30,
        borderRadius: 8,
        backgroundColor: "#eef2ff",
        alignItems: "center",
        justifyContent: "center",
    },
    sectionTitle: {
        fontSize: 15,
        fontWeight: "700",
        color: "#111827",
    },

    // Pricing grid
    pricingGrid: {
        gap: 10,
    },
    pricingCard: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        backgroundColor: "#f9fafb",
        borderRadius: 12,
        paddingHorizontal: 16,
        paddingVertical: 14,
        borderWidth: 1,
        borderColor: "#f3f4f6",
    },
    pricingDurationWrap: {
        flexDirection: "row",
        alignItems: "center",
        gap: 7,
    },
    pricingDuration: {
        fontSize: 14,
        fontWeight: "600",
        color: "#374151",
    },
    pricingPrice: {
        fontSize: 15,
        fontWeight: "800",
        color: "#6366f1",
    },

    // Perks
    perkRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
    },
    perkText: {
        fontSize: 14,
        color: "#374151",
        fontWeight: "500",
    },

    // CTA
    ctaWrap: {
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        paddingHorizontal: 20,
        paddingVertical: 16,
        backgroundColor: "#f5f6f8",
        borderTopWidth: 1,
        borderTopColor: "#e5e7eb",
    },
    ctaBtn: {
        backgroundColor: "#6366f1",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 10,
        paddingVertical: 17,
        borderRadius: 16,
        shadowColor: "#6366f1",
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.35,
        shadowRadius: 12,
        elevation: 8,
    },
    ctaBtnText: {
        color: "#ffffff",
        fontSize: 16,
        fontWeight: "700",
        letterSpacing: 0.3,
    },
});