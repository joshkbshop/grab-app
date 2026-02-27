import React from 'react'
import { StyleSheet, Text, View } from 'react-native'
import { Feather } from '@expo/vector-icons'

type Props = {
    branchName?: string
    branchLocation?: string
    date: Date
    serviceType: 'salon' | 'massage' | null
    serviceName?: string
    serviceDescription?: string
    durationLabel: string   // e.g. "60 min" or "1h 30m"
    price: number
}

function formatDateTime(date: Date) {
    const dayStr = date.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })
    const mins = date.getMinutes()
    const h = date.getHours()
    const mm = mins.toString().padStart(2, '0')
    let timeStr: string
    if (h === 0) timeStr = `12:${mm} MN`
    else if (h === 12) timeStr = `12:${mm} NN`
    else {
        const period = h >= 12 ? 'PM' : 'AM'
        const hh = h % 12
        timeStr = `${hh}:${mm} ${period}`
    }
    return { dayStr, timeStr }
}

function Row({ icon, label, value, accent }: { icon: string; label: string; value: string; accent?: boolean }) {
    return (
        <View style={s.row}>
            <View style={s.rowIcon}>
                <Feather name={icon as any} size={13} color="#6366f1" />
            </View>
            <View style={s.rowBody}>
                <Text style={s.rowLabel}>{label}</Text>
                <Text style={[s.rowValue, accent && s.rowValueAccent]}>{value}</Text>
            </View>
        </View>
    )
}

const s = StyleSheet.create({
    card: {
        backgroundColor: '#fff',
        borderRadius: 18,
        borderWidth: 1.5,
        borderColor: '#e8ddd8',
        overflow: 'hidden',
        marginBottom: 20,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        backgroundColor: '#6366f1',
        paddingHorizontal: 16,
        paddingVertical: 14,
    },
    headerIcon: {
        width: 28, height: 28, borderRadius: 8,
        backgroundColor: 'rgba(255,255,255,0.2)',
        alignItems: 'center', justifyContent: 'center',
    },
    headerTitle: {
        fontSize: 15, fontWeight: '800', color: '#fff', letterSpacing: 0.3,
    },
    divider: { height: 1, backgroundColor: '#f0e8e3' },
    rows: { paddingHorizontal: 16, paddingVertical: 6 },
    row: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: 10,
        paddingVertical: 10,
        borderBottomWidth: 1,
        borderBottomColor: '#f8f4f2',
    },
    rowIcon: {
        width: 28, height: 28, borderRadius: 8,
        backgroundColor: '#f0efff',
        alignItems: 'center', justifyContent: 'center',
        marginTop: 1,
    },
    rowBody: { flex: 1, gap: 1 },
    rowLabel: { fontSize: 11, fontWeight: '600', color: '#bba99e', letterSpacing: 0.5, textTransform: 'uppercase' },
    rowValue: { fontSize: 14, fontWeight: '600', color: '#3d2b22' },
    rowValueAccent: { color: '#6366f1' },
    totalRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingVertical: 14,
        backgroundColor: '#fafafa',
    },
    totalLabel: { fontSize: 14, fontWeight: '700', color: '#6366f1' },
    totalSub: { fontSize: 11, color: '#bba99e', marginTop: 2 },
    totalValue: { fontSize: 26, fontWeight: '900', color: '#6366f1' },
})

export function BookingSummary({
    branchName,
    branchLocation,
    date,
    serviceType,
    serviceName,
    serviceDescription,
    durationLabel,
    price,
}: Props) {
    const { dayStr, timeStr } = formatDateTime(date)

    return (
        <View style={s.card}>
            {/* Header */}
            <View style={s.header}>
                <View style={s.headerIcon}>
                    <Feather name="clipboard" size={15} color="#fff" />
                </View>
                <Text style={s.headerTitle}>Booking Summary</Text>
            </View>

            <View style={s.divider} />

            {/* Rows */}
            <View style={s.rows}>
                <Row
                    icon="map-pin"
                    label="Branch"
                    value={branchLocation ? `${branchName} · ${branchLocation}` : branchName ?? '—'}
                />
                <Row
                    icon="calendar"
                    label="Date"
                    value={dayStr}
                />
                <Row
                    icon="clock"
                    label="Time"
                    value={timeStr}
                />
                <Row
                    icon={serviceType === 'salon' ? 'scissors' : 'wind'}
                    label="Type"
                    value={serviceType ? serviceType.charAt(0).toUpperCase() + serviceType.slice(1) : '—'}
                />
                <Row
                    icon="star"
                    label="Service"
                    value={serviceName ?? '—'}
                />
                <Row
                    icon="clock"
                    label="Duration"
                    value={durationLabel}
                />
            </View>

            <View style={s.divider} />

            {/* Total */}
            <View style={s.totalRow}>
                <View>
                    <Text style={s.totalLabel}>Total Amount</Text>
                    <Text style={s.totalSub}>Payable upon arrival</Text>
                </View>
                <Text style={s.totalValue}>₱{price.toLocaleString()}</Text>
            </View>
        </View>
    )
}