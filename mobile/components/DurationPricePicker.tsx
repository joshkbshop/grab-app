import React from 'react'
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import { Feather, Ionicons } from '@expo/vector-icons'

type DurationPriceItem = {
    duration_price_id: string
    duration: string
    price: number
}

type Props = {
    items: DurationPriceItem[]
    selected: string | null
    onSelect: (id: string) => void
}

export function DurationPricePicker({ items, selected, onSelect }: Props) {
    if (!items || items.length === 0) return null

    return (
        <View style={s.section}>
            <View style={s.sectionHeader}>
                <View style={s.stepBubble}>
                    <Text style={s.stepNum}>5</Text>
                </View>
                <Text style={s.sectionTitle}>Duration & Pricing</Text>
            </View>
            <Text style={s.hint}>Select a duration for your session.</Text>

            <View style={s.grid}>
                {items.map((item) => {
                    const isSelected = selected === item.duration_price_id
                    const mins = parseInt(item.duration)
                    const hrs = Math.floor(mins / 60)
                    const rem = mins % 60
                    const durationLabel = hrs > 0
                        ? rem > 0 ? `${hrs}h ${rem}m` : `${hrs} hr${hrs > 1 ? 's' : ''}`
                        : `${mins} min`

                    return (
                        <TouchableOpacity
                            key={item.duration_price_id}
                            style={[s.card, isSelected && s.cardActive]}
                            onPress={() => onSelect(item.duration_price_id)}
                            activeOpacity={0.8}
                        >

                            {isSelected && (
                                <View style={s.checkBadge}>
                                    <Ionicons name="checkmark-circle" size={16} color="#6366f1" />
                                </View>
                            )}


                            <View style={[s.iconBox, isSelected && s.iconBoxActive]}>
                                <Feather
                                    name="clock"
                                    size={18}
                                    color={isSelected ? '#fff' : '#6366f1'}
                                />
                            </View>

                            <Text style={[s.duration, isSelected && s.durationActive]}>
                                {durationLabel}
                            </Text>

                            <View style={[s.divider, isSelected && s.dividerActive]} />

                            <Text style={[s.priceLabel, isSelected && s.priceLabelActive]}>
                                ₱{Number(item.price).toLocaleString()}
                            </Text>
                        </TouchableOpacity>
                    )
                })}
            </View>

            {/* Selected summary pill */}
            {selected && (() => {
                const sel = items.find(i => i.duration_price_id === selected)
                if (!sel) return null
                const mins = parseInt(sel.duration)
                const hrs = Math.floor(mins / 60)
                const rem = mins % 60
                const label = hrs > 0
                    ? rem > 0 ? `${hrs}h ${rem}m` : `${hrs} hr${hrs > 1 ? 's' : ''}`
                    : `${mins} min`
                return (
                    <View style={s.summaryPill}>
                        <Feather name="check-circle" size={13} color="#6366f1" />
                        <Text style={s.summaryText}>
                            {label} session · <Text style={s.summaryPrice}>₱{Number(sel.price).toLocaleString()}</Text>
                        </Text>
                    </View>
                )
            })()}
        </View>
    )
}

const s = StyleSheet.create({
    section: { marginBottom: 28 },

    sectionHeader: {
        flexDirection: 'row', alignItems: 'center',
        gap: 10, marginBottom: 6,
    },
    stepBubble: {
        width: 26, height: 26, borderRadius: 13,
        backgroundColor: '#6366f1',
        alignItems: 'center', justifyContent: 'center',
    },
    stepNum: { fontSize: 12, fontWeight: '800', color: '#fff' },
    sectionTitle: { fontSize: 16, fontWeight: '700', color: '#6366f1' },
    hint: { fontSize: 12, color: '#888', marginBottom: 14, marginLeft: 36 },

    grid: {
        flexDirection: 'row', flexWrap: 'wrap', gap: 10,
    },

    card: {
        width: '47%',
        backgroundColor: '#fff',
        borderRadius: 14,
        borderWidth: 1.5,
        borderColor: '#e8ddd8',
        padding: 14,
        alignItems: 'center',
        gap: 6,
        position: 'relative',
    },
    cardActive: {
        borderColor: '#6366f1',
        backgroundColor: '#f5f5ff',
    },

    checkBadge: {
        position: 'absolute', top: 8, right: 8,
    },

    iconBox: {
        width: 40, height: 40, borderRadius: 20,
        backgroundColor: '#f0efff',
        alignItems: 'center', justifyContent: 'center',
        marginBottom: 2,
    },
    iconBoxActive: {
        backgroundColor: '#6366f1',
    },

    duration: {
        fontSize: 16, fontWeight: '800', color: '#3d2b22',
    },
    durationActive: { color: '#6366f1' },

    divider: {
        width: '100%', height: 1,
        backgroundColor: '#f0e8e3',
        marginVertical: 4,
    },
    dividerActive: { backgroundColor: '#d4d4f7' },

    priceLabel: {
        fontSize: 15, fontWeight: '700', color: '#888',
    },
    priceLabelActive: { color: '#6366f1' },

    summaryPill: {
        flexDirection: 'row', alignItems: 'center', gap: 6,
        marginTop: 12,
        backgroundColor: '#f0efff',
        borderRadius: 20,
        paddingHorizontal: 14, paddingVertical: 8,
        alignSelf: 'flex-start',
    },
    summaryText: { fontSize: 13, color: '#6366f1', fontWeight: '600' },
    summaryPrice: { fontWeight: '800' },
})