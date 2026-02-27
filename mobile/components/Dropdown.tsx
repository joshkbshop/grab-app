import { Feather, Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react'
import { View, TouchableOpacity, Modal, ScrollView, StyleSheet, Text } from 'react-native';



type DropdownItem = { id: string; label: any; subLabel?: any }




export default function Dropdown({
    label,
    placeholder,
    items,
    selected,
    onSelect,
    icon,
}: {
    label: string
    placeholder: string
    items: DropdownItem[]
    selected: string | null
    onSelect: (id: string) => void
    icon?: string
}) {
    const [open, setOpen] = useState(false)
    const selectedItem = items.find((i) => i.id === selected)

    return (
        <View style={dd.wrapper}>
            <Text style={dd.label}>{label}</Text>
            <TouchableOpacity
                style={[dd.trigger, open && dd.triggerOpen]}
                onPress={() => setOpen(true)}
                activeOpacity={0.8}
            >
                <View style={dd.triggerLeft}>
                    {icon && (
                        <View style={dd.iconBox}>
                            <Feather name={icon as any} size={14} color="#6366f1" />
                        </View>
                    )}
                    <Text style={[dd.triggerText, !selectedItem && dd.placeholder]} numberOfLines={1}>
                        {selectedItem ? selectedItem.label : placeholder}
                    </Text>
                </View>
                <Feather name={open ? 'chevron-up' : 'chevron-down'} size={16} color="#6366f1" />
            </TouchableOpacity>

            <Modal visible={open} transparent animationType="slide" onRequestClose={() => setOpen(false)}>
                <TouchableOpacity style={dd.backdrop} activeOpacity={1} onPress={() => setOpen(false)}>
                    <View style={dd.sheet}>
                        <View style={dd.handle} />
                        <View style={dd.sheetHeader}>
                            <Text style={dd.sheetTitle}>{label}</Text>
                            <TouchableOpacity onPress={() => setOpen(false)}>
                                <Ionicons name="close" size={20} color="#5c4033" />
                            </TouchableOpacity>
                        </View>
                        <ScrollView showsVerticalScrollIndicator={false}>
                            {items.map((item, idx) => (
                                <TouchableOpacity
                                    key={item.id}
                                    style={[dd.option, idx !== items.length - 1 && dd.optionBorder]}
                                    onPress={() => { onSelect(item.id); setOpen(false) }}
                                    activeOpacity={0.7}
                                >
                                    <View style={{ flex: 1 }}>
                                        <Text style={[dd.optionText, selected === item.id && dd.optionSelected]}>
                                            {item.label}
                                        </Text>
                                        {item.subLabel && <Text style={dd.optionSub}>{item.subLabel}</Text>}
                                    </View>
                                    {selected === item.id && (
                                        <Ionicons name="checkmark-circle" size={18} color="#6366f1" />
                                    )}
                                </TouchableOpacity>
                            ))}
                        </ScrollView>
                    </View>
                </TouchableOpacity>
            </Modal>
        </View>
    )
}

const dd = StyleSheet.create({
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
    placeholder: { color: '#bba99e', fontWeight: '400' },
    backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'flex-end' },
    sheet: {
        backgroundColor: '#fff', borderTopLeftRadius: 24, borderTopRightRadius: 24,
        paddingTop: 12, paddingBottom: 40, paddingHorizontal: 20, maxHeight: '75%',
    },
    handle: {
        width: 36, height: 4, borderRadius: 2, backgroundColor: '#e0d6d0',
        alignSelf: 'center', marginBottom: 16,
    },
    sheetHeader: {
        flexDirection: 'row', justifyContent: 'space-between',
        alignItems: 'center', marginBottom: 16,
    },
    sheetTitle: { fontSize: 17, fontWeight: '700', color: '#6366f1' },
    option: { flexDirection: 'row', alignItems: 'center', paddingVertical: 14 },
    optionBorder: { borderBottomWidth: 1, borderBottomColor: '#f0e8e3' },
    optionText: { fontSize: 15, color: '#6366f1', fontWeight: '500' },
    optionSelected: { color: '#6366f1', fontWeight: '700' },
    optionSub: { fontSize: 12, color: '#bba99e', marginTop: 2 },
})
