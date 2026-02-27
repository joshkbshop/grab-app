import { useBookingId } from "@/lib/hooks/form/booking/booking.query";
import { useAuth } from "@/lib/hooks/useAuth";
import BookingIDSkeleton from "@/lib/loading/BookingIDLoading";
import { useLocalSearchParams } from "expo-router";
import React from "react";
import { ScrollView, View, Text, StyleSheet } from "react-native";

const STATUS_CONFIG = {
    active: { bg: "#ECFDF5", text: "#059669" },
    pending: { bg: "#FFFBEB", text: "#D97706" },
    completed: { bg: "#EFF6FF", text: "#2563EB" },
    cancelled: { bg: "#FEF2F2", text: "#DC2626" },
};

const fmt = (dt?: string) =>
    dt ? new Date(dt).toLocaleString("en-PH", { month: "short", day: "numeric", year: "numeric", hour: "2-digit", minute: "2-digit", hour12: true }) : "N/A";

const fmtPHP = (n?: number) =>
    n != null ? new Intl.NumberFormat("en-PH", { style: "currency", currency: "PHP" }).format(n) : "N/A";

function Divider() {
    return <View style={{ height: 1, backgroundColor: "#F3F4F6", marginVertical: 6 }} />;
}

function Field({ label, value, accent }: { label: string; value: any; accent?: string }) {
    return (
        <View style={{ paddingVertical: 6 }}>
            <Text style={{ fontSize: 11, color: "#9CA3AF", fontWeight: "600", textTransform: "uppercase", letterSpacing: 0.7, marginBottom: 2 }}>{label}</Text>
            <Text style={{ fontSize: 14.5, color: accent ?? "#111827", fontWeight: accent ? "600" : "500" }}>{value ?? "N/A"}</Text>
        </View>
    );
}

function Card({ title, children }: { title?: string; children: React.ReactNode }) {
    return (
        <View style={styles.card}>
            {title && (
                <>
                    <Text style={styles.cardTitle}>{title}</Text>
                    <Divider />
                </>
            )}
            <View>{children}</View>
        </View>
    );
}

function PersonRow({ label, name, email, address }: { label: string; name: string; email: string; address?: string }) {
    const initials = (name || "N/A").split(" ").filter(Boolean).map(w => w[0]).join("").slice(0, 2).toUpperCase();
    return (
        <Field
            label={label}
            value={
                <View style={{ flexDirection: "row", alignItems: "center", gap: 10, marginTop: 2 }}>
                    <View
                        style={{
                            width: 36,
                            height: 36,
                            borderRadius: 10,
                            backgroundColor: "#F3F4F6",
                            justifyContent: "center",
                            alignItems: "center",
                        }}
                    >
                        <Text style={{ fontSize: 13, fontWeight: "700", color: "#374151" }}>{initials}</Text>
                    </View>
                    <View>
                        <Text style={{ fontSize: 14.5, fontWeight: "600", color: "#111827" }}>{name ?? "N/A"}</Text>
                        <Text style={{ fontSize: 12.5, color: "#6B7280", marginTop: 1 }}>{email ?? "N/A"}</Text>
                        {address && <Text style={{ fontSize: 12, color: "#9CA3AF", marginTop: 1 }}>{address}</Text>}
                    </View>
                </View>
            }
        />
    );
}

export default function BookingID() {
    const { token } = useAuth();
    const { id } = useLocalSearchParams<{ id: string }>();
    const { data, isLoading } = useBookingId({ id, authorization: token });

    if (isLoading) {
        return <BookingIDSkeleton />;
    }

    const booking = data?.data;
    if (!booking) {
        return (
            <View style={styles.loader}>
                <Text style={{ color: "red" }}>Booking not found.</Text>
            </View>
        );
    }

    const status = STATUS_CONFIG[booking.status as keyof typeof STATUS_CONFIG] ?? STATUS_CONFIG.pending;
    const customerProfile = booking.customer?.Profile;
    const therapistProfile = booking.therapist?.Profile;

    const customerAddress = customerProfile?.Address?.[0];
    const therapistAddress = therapistProfile?.Address?.[0];

    const customerName = `${customerProfile?.first_name ?? ""} ${customerProfile?.last_name ?? ""}`.trim() || "N/A";
    const therapistName = `${therapistProfile?.first_name ?? ""} ${therapistProfile?.last_name ?? ""}`.trim() || "N/A";

    const customerAddressStr = customerAddress
        ? `${customerAddress.address_line1 ?? ""}${customerAddress.address_line2 ? ", " + customerAddress.address_line2 : ""}, ${customerAddress.city ?? ""}`
        : undefined;
    const therapistAddressStr = therapistAddress
        ? `${therapistAddress.address_line1 ?? ""}, ${therapistAddress.city ?? ""}`
        : undefined;

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <View style={styles.topBar}>
                <Text style={styles.bookingId}>{booking.booking_id.slice(-8)}</Text>
                <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
                    <Text style={styles.serviceName}>{booking.service?.name ?? "N/A"}</Text>
                    <Text style={[styles.statusBadge, { backgroundColor: status.bg, color: status.text }]}>{booking.status ?? "N/A"}</Text>
                </View>
                <Text style={styles.branchName}>{booking.branch?.name ?? "N/A"}</Text>
            </View>

            <Card title="Booking Info">
                <Field label="Service" value={booking.service?.name} />
                <Divider />
                <Field label="Branch" value={booking.branch?.name} />
                <Divider />
                <Field label="Type" value={booking.type} />
                <Divider />
                <Field label="Amount" value={fmtPHP(booking.amount)} accent="#059669" />
                <Divider />
                <Field
                    label="Status"
                    value={
                        <Text style={{ fontSize: 12, fontWeight: "700", paddingHorizontal: 10, paddingVertical: 2, borderRadius: 999, backgroundColor: status.bg, color: status.text, textTransform: "uppercase" }}>
                            {booking.status ?? "N/A"}
                        </Text>
                    }
                />
            </Card>

            <Card title="Schedule">
                <Field label="Start" value={fmt(booking.schedule_start_time)} />
                <Divider />
                <Field label="End" value={fmt(booking.schedule_end_time)} />
            </Card>

            <Card title="Customer">
                <PersonRow label="Name" name={customerName} email={booking.customer?.email ?? "N/A"} address={customerAddressStr} />
            </Card>

            <Card title="Therapist">
                <PersonRow label="Name" name={therapistName} email={booking.therapist?.email ?? "N/A"} address={therapistAddressStr} />
            </Card>

            {booking.BookingLogs?.length > 0 && (
                <Card title="Booking Logs">
                    {booking.BookingLogs.map((log: any, i: number) => (
                        <View key={i}>
                            <View style={{ paddingVertical: 12, flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
                                <Text style={{ fontSize: 14, fontWeight: "500", color: "#111827" }}>{log.metadata?.status ?? "N/A"}</Text>
                                <Text style={{ fontSize: 12, color: "#9CA3AF" }}>{fmt(log.created_at)}</Text>
                            </View>
                            {i < booking.BookingLogs.length - 1 && <Divider />}
                        </View>
                    ))}
                </Card>
            )}
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { padding: 16, paddingBottom: 50, backgroundColor: "#F9FAFB" },
    loader: { flex: 1, justifyContent: "center", alignItems: "center", paddingTop: 50 },
    topBar: { paddingVertical: 16, marginBottom: 12, backgroundColor: "#fff", paddingHorizontal: 16, borderRadius: 12 },
    bookingId: { fontSize: 11, color: "#9CA3AF", marginBottom: 2 },
    serviceName: { fontSize: 20, fontWeight: "700", color: "#111827" },
    branchName: { fontSize: 13, color: "#6B7280", marginTop: 3 },
    statusBadge: { fontSize: 11, fontWeight: "700", paddingVertical: 4, paddingHorizontal: 10, borderRadius: 999, letterSpacing: 1, textTransform: "uppercase" },
    card: { backgroundColor: "#fff", borderRadius: 12, padding: 12, marginBottom: 12, borderWidth: 1, borderColor: "#E5E7EB" },
    cardTitle: { fontSize: 12, fontWeight: "700", color: "#6B7280", textTransform: "uppercase", letterSpacing: 1, marginBottom: 6 },
});
