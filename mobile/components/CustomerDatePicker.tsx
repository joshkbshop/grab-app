import React, { useState } from 'react'
import {
    Modal,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
    Pressable,
} from 'react-native'
import { Feather, Ionicons } from '@expo/vector-icons'

type DateTimePickerProps = {
    value: Date
    onChange: (date: Date) => void
    label?: string
}
const MONTHS = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December',
]

const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa']

const TIME_SLOTS: string[] = []
for (let h = 0; h <= 23; h++) {
    TIME_SLOTS.push(`${h.toString().padStart(2, '0')}:00`)
    TIME_SLOTS.push(`${h.toString().padStart(2, '0')}:30`)
}

function getDaysInMonth(year: number, month: number) {
    return new Date(year, month + 1, 0).getDate()
}

function getFirstDayOfMonth(year: number, month: number) {
    return new Date(year, month, 1).getDay()
}

function formatDisplay(date: Date): string {
    const today = new Date()
    const isToday =
        date.getDate() === today.getDate() &&
        date.getMonth() === today.getMonth() &&
        date.getFullYear() === today.getFullYear()

    const day = date.toLocaleDateString('en-US', { weekday: 'short' })
    const dateStr = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    const timeStr = date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })

    return `${isToday ? 'Today' : day}, ${dateStr} · ${timeStr}`
}

function formatTime(h: number, m: number) {
    const mm = m.toString().padStart(2, '0')
    if (h === 0) return `12:${mm} MN`
    if (h === 12) return `12:${mm} NN`
    const period = h >= 12 ? 'PM' : 'AM'
    const hh = h % 12
    return `${hh}:${mm} ${period}`
}

function CalendarGrid({
    year,
    month,
    selectedDate,
    onSelectDay,
}: {
    year: number
    month: number
    selectedDate: Date
    onSelectDay: (day: number) => void
}) {
    const today = new Date()
    const daysInMonth = getDaysInMonth(year, month)
    const firstDay = getFirstDayOfMonth(year, month)

    const cells: (number | null)[] = [
        ...Array(firstDay).fill(null),
        ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
    ]

    while (cells.length % 7 !== 0) cells.push(null)

    return (
        <View style={cal.grid}>
            <View style={cal.weekRow}>
                {WEEKDAYS.map((d) => (
                    <Text key={d} style={cal.weekDay}>{d}</Text>
                ))}
            </View>

            {Array.from({ length: cells.length / 7 }, (_, row) => (
                <View key={row} style={cal.weekRow}>
                    {cells.slice(row * 7, row * 7 + 7).map((day, col) => {
                        if (!day) return <View key={col} style={cal.cell} />

                        const isSelected =
                            day === selectedDate.getDate() &&
                            month === selectedDate.getMonth() &&
                            year === selectedDate.getFullYear()

                        const isToday =
                            day === today.getDate() &&
                            month === today.getMonth() &&
                            year === today.getFullYear()

                        const isPast =
                            new Date(year, month, day) <
                            new Date(today.getFullYear(), today.getMonth(), today.getDate())

                        return (
                            <TouchableOpacity
                                key={col}
                                style={[
                                    cal.cell,
                                    isToday && !isSelected && cal.today,
                                    isSelected && cal.selectedCell,
                                    isPast && cal.pastCell,
                                ]}
                                onPress={() => !isPast && onSelectDay(day)}
                                activeOpacity={isPast ? 1 : 0.7}
                                disabled={isPast}
                            >
                                <Text
                                    style={[
                                        cal.dayText,
                                        isToday && !isSelected && cal.todayText,
                                        isSelected && cal.selectedDayText,
                                        isPast && cal.pastText,
                                    ]}
                                >
                                    {day}
                                </Text>
                            </TouchableOpacity>
                        )
                    })}
                </View>
            ))}
        </View>
    )
}

const cal = StyleSheet.create({
    grid: { paddingHorizontal: 4 },
    weekRow: { flexDirection: 'row', marginBottom: 4 },
    weekDay: {
        flex: 1, textAlign: 'center',
        fontSize: 11, fontWeight: '700',
        color: '#bba99e', letterSpacing: 0.5,
        paddingBottom: 10,
    },
    cell: {
        flex: 1, aspectRatio: 1,
        alignItems: 'center', justifyContent: 'center',
        borderRadius: 10, margin: 1,
    },
    today: {
        borderWidth: 1.5,
        borderColor: '#6366f1',
    },
    todayText: { color: '#6366f1', fontWeight: '700' },
    selectedCell: { backgroundColor: '#6366f1' },
    selectedDayText: { color: '#fff', fontWeight: '800' },
    pastCell: { opacity: 0.25 },
    pastText: { color: '#bba99e' },
    dayText: { fontSize: 14, color: '#3d2b22', fontWeight: '500' },
})

function TimeSlotPicker({
    selectedHour,
    selectedMinute,
    onSelect,
}: {
    selectedHour: number
    selectedMinute: number
    onSelect: (hour: number, minute: number) => void
}) {
    return (
        <ScrollView
            horizontal={false}
            style={tp.scroll}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={tp.content}
        >
            <View style={tp.grid}>
                {TIME_SLOTS.map((slot) => {
                    const [hStr, mStr] = slot.split(':')
                    const h = parseInt(hStr)
                    const m = parseInt(mStr)
                    const isSelected = h === selectedHour && m === selectedMinute

                    return (
                        <TouchableOpacity
                            key={slot}
                            style={[tp.chip, isSelected && tp.chipSelected]}
                            onPress={() => onSelect(h, m)}
                            activeOpacity={0.75}
                        >
                            <Text style={[tp.chipText, isSelected && tp.chipTextSelected]}>
                                {formatTime(h, m)}
                            </Text>
                        </TouchableOpacity>
                    )
                })}
            </View>
        </ScrollView>
    )
}

const tp = StyleSheet.create({
    scroll: { maxHeight: 200 },
    content: { paddingBottom: 8 },
    grid: {
        flexDirection: 'row', flexWrap: 'wrap', gap: 8,
    },
    chip: {
        paddingHorizontal: 14, paddingVertical: 9,
        borderRadius: 10, borderWidth: 1.5,
        borderColor: '#e8ddd8', backgroundColor: '#fff',
    },
    chipSelected: {
        backgroundColor: '#6366f1', borderColor: '#6366f1',
    },
    chipText: { fontSize: 13, fontWeight: '600', color: '#5c4033' },
    chipTextSelected: { color: '#fff' },
})

export function CustomDateTimePicker({
    value,
    onChange,
    label = 'Date & Time',
}: DateTimePickerProps) {
    const [open, setOpen] = useState(false)
    const [viewMonth, setViewMonth] = useState(value.getMonth())
    const [viewYear, setViewYear] = useState(value.getFullYear())
    const [tab, setTab] = useState<'date' | 'time'>('date')

    const handleDaySelect = (day: number) => {
        const next = new Date(value)
        next.setFullYear(viewYear)
        next.setMonth(viewMonth)
        next.setDate(day)
        onChange(next)
        setTab('time')
    }

    const handleTimeSelect = (hour: number, minute: number) => {
        const next = new Date(value)
        next.setHours(hour)
        next.setMinutes(minute)
        onChange(next)
    }

    const prevMonth = () => {
        if (viewMonth === 0) { setViewMonth(11); setViewYear(y => y - 1) }
        else setViewMonth(m => m - 1)
    }

    const nextMonth = () => {
        if (viewMonth === 11) { setViewMonth(0); setViewYear(y => y + 1) }
        else setViewMonth(m => m + 1)
    }

    return (
        <View style={s.wrapper}>
            <Text style={s.label}>{label.toUpperCase()}</Text>

            <TouchableOpacity
                style={[s.trigger, open && s.triggerOpen]}
                onPress={() => setOpen(true)}
                activeOpacity={0.8}
            >
                <View style={s.triggerLeft}>
                    <View style={s.iconBox}>
                        <Feather name="calendar" size={14} color="#6366f1" />
                    </View>
                    <Text style={s.triggerText} numberOfLines={1}>
                        {formatDisplay(value)}
                    </Text>
                </View>
                <Feather name="chevron-down" size={16} color="#6366f1" />
            </TouchableOpacity>

            <Modal
                visible={open}
                transparent
                animationType="slide"
                onRequestClose={() => setOpen(false)}
            >
                <Pressable style={s.backdrop} onPress={() => setOpen(false)}>
                    <Pressable style={s.sheet} onPress={e => e.stopPropagation()}>
                        <View style={s.handle} />

                        <View style={s.sheetHeader}>
                            <View>
                                <Text style={s.sheetTitle}>Pick a Date & Time</Text>
                                <Text style={s.sheetSub}>{formatDisplay(value)}</Text>
                            </View>
                            <TouchableOpacity onPress={() => setOpen(false)} style={s.closeBtn}>
                                <Ionicons name="close" size={16} color="#6366f1" />
                            </TouchableOpacity>
                        </View>

                        <View style={s.tabBar}>
                            <TouchableOpacity
                                style={[s.tab, tab === 'date' && s.tabActive]}
                                onPress={() => setTab('date')}
                                activeOpacity={0.75}
                            >
                                <Feather name="calendar" size={13} color={tab === 'date' ? '#fff' : '#6366f1'} />
                                <Text style={[s.tabText, tab === 'date' && s.tabTextActive]}>Date</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={[s.tab, tab === 'time' && s.tabActive]}
                                onPress={() => setTab('time')}
                                activeOpacity={0.75}
                            >
                                <Feather name="clock" size={13} color={tab === 'time' ? '#fff' : '#6366f1'} />
                                <Text style={[s.tabText, tab === 'time' && s.tabTextActive]}>Time</Text>
                            </TouchableOpacity>
                        </View>

                        {tab === 'date' && (
                            <View>
                                <View style={s.monthNav}>
                                    <TouchableOpacity onPress={prevMonth} style={s.navBtn} activeOpacity={0.7}>
                                        <Feather name="chevron-left" size={18} color="#6366f1" />
                                    </TouchableOpacity>
                                    <Text style={s.monthLabel}>
                                        {MONTHS[viewMonth]} {viewYear}
                                    </Text>
                                    <TouchableOpacity onPress={nextMonth} style={s.navBtn} activeOpacity={0.7}>
                                        <Feather name="chevron-right" size={18} color="#6366f1" />
                                    </TouchableOpacity>
                                </View>

                                <CalendarGrid
                                    year={viewYear}
                                    month={viewMonth}
                                    selectedDate={value}
                                    onSelectDay={handleDaySelect}
                                />
                            </View>
                        )}

                        {tab === 'time' && (
                            <View>
                                <Text style={s.timeHint}>Open 24 hrs · 12:MN → next day (30-min intervals)</Text>
                                <TimeSlotPicker
                                    selectedHour={value.getHours()}
                                    selectedMinute={value.getMinutes()}
                                    onSelect={handleTimeSelect}
                                />
                            </View>
                        )}

                        <TouchableOpacity
                            style={s.confirmBtn}
                            onPress={() => setOpen(false)}
                            activeOpacity={0.85}
                        >
                            <Feather name="check" size={16} color="#fff" />
                            <Text style={s.confirmText}>Confirm</Text>
                        </TouchableOpacity>
                    </Pressable>
                </Pressable>
            </Modal>
        </View>
    )
}

const s = StyleSheet.create({
    wrapper: { marginBottom: 16 },
    label: {
        fontSize: 12, fontWeight: '600', color: '#6366f1',
        letterSpacing: 0.8, textTransform: 'uppercase', marginBottom: 8,
    },
    trigger: {
        flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
        backgroundColor: '#fff', borderWidth: 1.5, borderColor: '#e8ddd8',
        borderRadius: 12, paddingHorizontal: 14, paddingVertical: 13,
    },
    triggerOpen: { borderColor: '#6366f1' },
    triggerLeft: { flexDirection: 'row', alignItems: 'center', flex: 1, gap: 10 },
    iconBox: {
        width: 28, height: 28, borderRadius: 8,
        backgroundColor: '#f5eeea', alignItems: 'center', justifyContent: 'center',
    },
    triggerText: { fontSize: 15, color: '#6366f1', fontWeight: '500', flex: 1 },

    backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'flex-end' },
    sheet: {
        backgroundColor: '#fdf7f4',
        borderTopLeftRadius: 28, borderTopRightRadius: 28,
        paddingTop: 12, paddingBottom: 40, paddingHorizontal: 20,
        maxHeight: '88%',
    },
    handle: {
        width: 36, height: 4, borderRadius: 2, backgroundColor: '#e0d6d0',
        alignSelf: 'center', marginBottom: 20,
    },
    sheetHeader: {
        flexDirection: 'row', justifyContent: 'space-between',
        alignItems: 'flex-start', marginBottom: 20,
    },
    sheetTitle: { fontSize: 20, fontWeight: '800', color: '#6366f1', marginBottom: 2 },
    sheetSub: { fontSize: 12, color: '#bba99e', fontWeight: '500' },
    closeBtn: {
        width: 30, height: 30, borderRadius: 15,
        backgroundColor: '#f5eeea', alignItems: 'center', justifyContent: 'center',
    },

    tabBar: {
        flexDirection: 'row', gap: 8,
        backgroundColor: '#f0e8e3', borderRadius: 12,
        padding: 4, marginBottom: 20,
    },
    tab: {
        flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
        gap: 6, paddingVertical: 9, borderRadius: 9,
    },
    tabActive: { backgroundColor: '#6366f1' },
    tabText: { fontSize: 13, fontWeight: '700', color: '#6366f1' },
    tabTextActive: { color: '#fff' },

    monthNav: {
        flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
        marginBottom: 16,
    },
    navBtn: {
        width: 36, height: 36, borderRadius: 10,
        backgroundColor: '#fff', borderWidth: 1.5, borderColor: '#e8ddd8',
        alignItems: 'center', justifyContent: 'center',
    },
    monthLabel: { fontSize: 16, fontWeight: '800', color: '#6366f1' },

    timeHint: { fontSize: 12, color: '#bba99e', marginBottom: 14, fontWeight: '500' },

    confirmBtn: {
        marginTop: 20, backgroundColor: '#6366f1', borderRadius: 14,
        paddingVertical: 15, flexDirection: 'row',
        alignItems: 'center', justifyContent: 'center', gap: 8,
        shadowColor: '#6366f1', shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3, shadowRadius: 10, elevation: 5,
    },
    confirmText: { fontSize: 16, fontWeight: '700', color: '#fff', letterSpacing: 0.3 },
})