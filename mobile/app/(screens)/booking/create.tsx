import { useGetBranch } from '@/lib/hooks/form/branch/branch.query'
import { useGetService } from '@/lib/hooks/form/service/service.query'
import { Feather, Ionicons } from '@expo/vector-icons'
import { Stack, useRouter } from 'expo-router'
import React, { useEffect, useMemo, useState } from 'react'

import { BookingSummary } from '@/components/BookingSummary'
import { CustomDateTimePicker } from '@/components/CustomerDatePicker'
import Dropdown from '@/components/Dropdown'
import { DurationPricePicker } from '@/components/DurationPricePicker'
import { useAuth } from '@/lib/hooks/useAuth'
import useFormHook from '@/lib/hooks/useFormHook'
import useFormMutation from '@/lib/hooks/useMutation'
import { CreateBookingFormField } from '@/lib/types'
import { CreateBooking } from '@/lib/validation/booking.validation'
import { ActivityIndicator, Toast } from '@ant-design/react-native'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { SubmitHandler } from 'react-hook-form'
import {
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native'

type ServiceType = 'salon' | 'massage'
type MassageMode = 'in_house' | 'home_service'

type Service = {
    id: string
    name: string
    description: string
}

function StepIndicator({ step, total }: { step: number; total: number }) {
    return (
        <View style={si.row}>
            {Array.from({ length: total }).map((_, i) => (
                <View key={i} style={[si.dot, i < step && si.dotDone, i === step - 1 && si.dotActive]} />
            ))}
        </View>
    )
}

const si = StyleSheet.create({
    row: { flexDirection: 'row', gap: 6, marginBottom: 24 },
    dot: { flex: 1, height: 4, borderRadius: 2, backgroundColor: '#e8ddd8' },
    dotDone: { backgroundColor: '#c4a89a' },
    dotActive: { backgroundColor: '#6366f1' },
})

function ServiceTypeCard({
    type,
    selected,
    onSelect,
}: {
    type: ServiceType
    selected: ServiceType | null
    onSelect: (t: ServiceType) => void
}) {
    const isSelected = selected === type
    const isSalon = type === 'salon'

    return (
        <TouchableOpacity
            style={[stc.card, isSelected && stc.cardActive]}
            onPress={() => onSelect(type)}
            activeOpacity={0.85}
        >
            <View style={[stc.iconWrap, isSelected && stc.iconWrapActive]}>
                <Feather
                    name={isSalon ? 'scissors' : 'wind'}
                    size={26}
                    color={isSelected ? '#fff' : '#6366f1'}
                />
            </View>
            <Text style={[stc.title, isSelected && stc.titleActive]}>
                {isSalon ? 'Salon' : 'Massage'}
            </Text>
            <Text style={[stc.subtitle, isSelected && stc.subtitleActive]}>
                {isSalon ? 'Hair, nails & facial' : 'Relaxation & therapy'}
            </Text>
            {isSelected && (
                <View style={stc.check}>
                    <Ionicons name="checkmark-circle" size={18} color="#fff" />
                </View>
            )}
        </TouchableOpacity>
    )
}

const stc = StyleSheet.create({
    card: {
        flex: 1,
        backgroundColor: '#fff',
        borderRadius: 16,
        padding: 16,
        alignItems: 'center',
        gap: 6,
        borderWidth: 1.5,
        borderColor: '#e8ddd8',
    },
    cardActive: { backgroundColor: '#6366f1', borderColor: '#6366f1' },
    iconWrap: {
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: '#f5eeea',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 4,
    },
    iconWrapActive: { backgroundColor: 'rgba(255,255,255,0.2)' },
    title: { fontSize: 16, fontWeight: '700', color: '#6366f1' },
    titleActive: { color: '#fff' },
    subtitle: { fontSize: 12, color: '#000', textAlign: 'center' },
    subtitleActive: { color: 'rgba(255,255,255,0.75)' },
    check: { position: 'absolute', top: 10, right: 10 },
})

function ServiceRow({
    service,
    isSelected,
    onPress,
}: {
    service: Service
    isSelected: boolean
    onPress: () => void
}) {
    return (
        <TouchableOpacity
            style={[sr.row, isSelected && sr.rowSelected]}
            onPress={onPress}
            activeOpacity={0.75}
        >
            <View style={{ flex: 1, gap: 2 }}>
                <Text style={[sr.label, isSelected && sr.labelActive]}>{service.name}</Text>
                <Text style={[sr.desc, isSelected && sr.descActive]}>{service.description}</Text>
            </View>
            <View style={[sr.radio, isSelected && sr.radioActive]}>
                {isSelected && <View style={sr.radioDot} />}
            </View>
        </TouchableOpacity>
    )
}

const sr = StyleSheet.create({
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        paddingHorizontal: 14,
        paddingVertical: 14,
        borderBottomWidth: 1,
        borderBottomColor: '#f0e8e3',
        backgroundColor: '#fff',
    },
    rowSelected: { backgroundColor: '#fdf7f4' },
    label: { fontSize: 15, fontWeight: '600', color: '#6366f1' },
    labelActive: { color: '#6366f1' },
    desc: { fontSize: 12, color: '#000' },
    descActive: { color: '#6366f1' },
    radio: {
        width: 20,
        height: 20,
        borderRadius: 10,
        borderWidth: 2,
        borderColor: '#d6c4bb',
        alignItems: 'center',
        justifyContent: 'center',
    },
    radioActive: { borderColor: '#6366f1' },
    radioDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: '#6366f1' },
})

export default function Create() {

    const router = useRouter();
    const { token } = useAuth()

    const [user, setUser] = useState<any>(null)
    const [branch, setBranch] = useState<string | null>(null)
    const [date, setDate] = useState<Date>(new Date())
    const [serviceType, setServiceType] = useState<ServiceType | null>(null)
    const [selectedServiceId, setSelectedServiceId] = useState<string | null>(null)
    const [durationId, setDurationId] = useState<string | null>(null)
    const [typeValue, setTypeValue] = useState<string | null>(null)

    useEffect(() => {
        const loadUser = async () => {
            const storedUser = await AsyncStorage.getItem('data')
            if (storedUser) {
                const parsed = JSON.parse(storedUser)
                setUser(parsed)
            }
        }
        loadUser()
    }, [])

    const { handleSubmit, setValue, errors } = useFormHook({
        schema: CreateBooking,
        defaultValues: {
            customer_id: '',
            branch_id: '',
            schedule_start_time: '',
            duration: 0,
            service: undefined as any,
            type: undefined,
            service_id: '',
        },
    })

    useEffect(() => {
        if (user?.user_id) {
            setValue('customer_id', user.user_id, { shouldValidate: true })
        }
    }, [user, setValue])

    const { data: BranchData } = useGetBranch({
        limit: 50,
        orderBy: 'created_at',
        sortBy: 'desc',
    })

    const { data: ServiceData, isLoading: ServiceLoading } = useGetService({
        limit: 100,
        orderBy: 'created_at',
        sortBy: 'desc',
        slug: serviceType,
    })

    const selectedServiceNode = useMemo(() => {
        return ServiceData?.data.edges.find(e => e.node.service_id === selectedServiceId)?.node
    }, [ServiceData, selectedServiceId])

    const selectedDurationItem = useMemo(() => {
        return selectedServiceNode?.DurationPrice?.find(d => d.duration_price_id === durationId)
    }, [selectedServiceNode, durationId])

    const durationMinutes = selectedDurationItem?.duration ?? 0

    const durationLabel = useMemo(() => {
        const hrs = Math.floor(durationMinutes / 60)
        const rem = durationMinutes % 60
        if (hrs > 0) return rem > 0 ? `${hrs}h ${rem}m` : `${hrs} hr${hrs > 1 ? 's' : ''}`
        return `${durationMinutes} min`
    }, [durationMinutes])

    useEffect(() => {
        if (branch) setValue('branch_id', branch)
    }, [branch, setValue])

    useEffect(() => {
        if (serviceType === 'massage') {
            setValue('type', typeValue, { shouldValidate: true })
        } else if (serviceType === 'salon') {
            setValue('type', "in-house", { shouldValidate: true })
            setTypeValue(null)
        }
    }, [serviceType, typeValue, setValue])

    useEffect(() => {
        if (selectedServiceNode) {
            setValue('service_id', selectedServiceNode.service_id)
            setValue('service', serviceType as any)
        }
    }, [selectedServiceNode, setValue, serviceType])

    useEffect(() => {
        if (durationMinutes) setValue('duration', durationMinutes)
    }, [durationMinutes, setValue])

    useEffect(() => {
        if (date) setValue('schedule_start_time', date.toISOString())
    }, [date, setValue])

    const mutation = useFormMutation({
        key: ['Booking Created'],
        url: 'bookings/createBooking',
        headers: {
            'x-api-version': "2025-11-25",
            'x-api-key': "test",
            Authorization: `Bearer ${token}`,
        },
        method: 'POST',
    })

    const onHandleSubmit: SubmitHandler<CreateBookingFormField> = data => {
        if (!user?.user_id) {
            Toast.fail('User not loaded')
            return
        }

        mutation.mutate(
            {
                ...data,
                customer_id: user.user_id,
            },
            {
                onSuccess: () => {
                    Toast.success('Successfully created')
                    router.replace("/(tabs)/Booking")

                },
                onError: () => Toast.fail('There is something wrong while creating a booking'),
            }
        )
    }

    const canSubmit = branch && selectedServiceId && durationId && !mutation.isPending

    const step = [branch, date, serviceType, selectedServiceId, durationId].filter(Boolean).length

    const selectedBranchNode = BranchData?.data.edges.find(e => e.node.branch_id === branch)?.node

    console.log(errors)

    return (
        <View style={styles.root}>
            <Stack.Screen
                options={{
                    title: 'Booking',
                    headerBackButtonDisplayMode: 'minimal',
                    headerStyle: { backgroundColor: '#f5f5f5' },
                    headerShadowVisible: false,
                    headerTintColor: '#6366f1',
                    headerTitleStyle: { fontWeight: '700', color: '#6366f1' },
                }}
            />

            <ScrollView
                style={styles.scroll}
                contentContainerStyle={styles.content}
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"
            >
                <Text style={styles.eyebrow}>NEW BOOKING</Text>
                <Text style={styles.heading}>Reserve Your{`\n`}Experience</Text>
                <Text style={styles.subheading}>Complete each step to confirm your appointment.</Text>

                <StepIndicator step={step} total={5} />

                <View style={styles.section}>
                    <View style={styles.sectionHeader}>
                        <View style={styles.stepBubble}><Text style={styles.stepNum}>1</Text></View>
                        <Text style={styles.sectionTitle}>Choose Branch</Text>
                    </View>

                    <Dropdown
                        label="Branch"
                        placeholder="Select a branch"
                        icon="map-pin"
                        items={
                            BranchData?.data.edges.map(({ node }) => ({
                                id: node.branch_id,
                                label: node.name,
                                subLabel: node.location,
                            })) ?? []
                        }
                        selected={branch}
                        onSelect={setBranch}
                    />
                </View>


                <View style={styles.section}>
                    <View style={styles.sectionHeader}>
                        <View style={styles.stepBubble}><Text style={styles.stepNum}>2</Text></View>
                        <Text style={styles.sectionTitle}>Date</Text>
                    </View>
                    <CustomDateTimePicker value={date} onChange={setDate} />
                </View>

                <View style={styles.section}>
                    <View style={styles.sectionHeader}>
                        <View style={styles.stepBubble}><Text style={styles.stepNum}>3</Text></View>
                        <Text style={styles.sectionTitle}>Type of Service</Text>
                    </View>
                    <View style={styles.typeRow}>
                        <ServiceTypeCard type="salon" selected={serviceType} onSelect={setServiceType} />
                        <ServiceTypeCard type="massage" selected={serviceType} onSelect={setServiceType} />
                    </View>
                </View>

                {serviceType === 'massage' && (
                    <Dropdown
                        items={[
                            { id: 'in-house', label: 'IN HOUSE' },
                            { id: 'home-service', label: 'Home Service' },
                        ]}
                        label="Massage Type"
                        selected={typeValue}
                        onSelect={(e) => setTypeValue(e)}
                        placeholder="Select massage type"
                    />
                )}

                {serviceType && (
                    <View style={styles.section}>
                        <View style={styles.sectionHeader}>
                            <View style={styles.stepBubble}><Text style={styles.stepNum}>4</Text></View>
                            <Text style={styles.sectionTitle}>Select Service</Text>
                        </View>

                        <View style={styles.serviceList}>
                            {ServiceLoading ? (
                                <View style={{ padding: 20 }}>
                                    <ActivityIndicator size="large" />
                                </View>
                            ) : (
                                ServiceData?.data.edges.map(({ node }) => (
                                    <ServiceRow
                                        key={node.service_id}
                                        service={{ id: node.service_id, name: node.name, description: node.description }}
                                        isSelected={selectedServiceId === node.service_id}
                                        onPress={() => {
                                            setSelectedServiceId(node.service_id)
                                            setDurationId(null)
                                        }}
                                    />
                                ))
                            )}
                        </View>
                    </View>
                )}

                {selectedServiceNode && (
                    <DurationPricePicker
                        items={selectedServiceNode.DurationPrice ?? []}
                        selected={durationId}
                        onSelect={setDurationId}
                    />
                )}

                {canSubmit && selectedBranchNode && selectedServiceNode && selectedDurationItem && (
                    <BookingSummary
                        branchName={selectedBranchNode.name}
                        branchLocation={selectedBranchNode.location}
                        date={date}
                        serviceType={serviceType}
                        serviceName={selectedServiceNode.name}
                        durationLabel={durationLabel}
                        price={selectedDurationItem.price}
                    />
                )}

                <TouchableOpacity
                    style={[styles.confirmBtn, !canSubmit && styles.confirmBtnDisabled]}
                    activeOpacity={canSubmit ? 0.85 : 1}
                    disabled={!canSubmit}
                    onPress={handleSubmit(onHandleSubmit)}
                >
                    <Text style={styles.confirmText}>
                        {mutation.isPending ? 'Processing...' : 'Confirm Booking'}
                    </Text>
                    {!mutation.isPending && <Feather name="arrow-right" size={18} color="#fff" />}
                </TouchableOpacity>

                <View style={{ height: 48 }} />
            </ScrollView>
        </View>
    )
}

const styles = StyleSheet.create({
    root: { flex: 1, backgroundColor: '#f5f5f5' },
    scroll: { flex: 1 },
    content: { padding: 20, flexGrow: 1 },

    eyebrow: {
        fontSize: 11,
        fontWeight: '700',
        color: '#6366f1',
        letterSpacing: 2,
        marginBottom: 6,
    },
    heading: {
        fontSize: 30,
        fontWeight: '800',
        color: '#6366f1',
        lineHeight: 36,
        marginBottom: 8,
    },
    subheading: { fontSize: 14, color: '#000', lineHeight: 20, marginBottom: 24 },

    section: { marginBottom: 28 },
    sectionHeader: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 14 },
    stepBubble: {
        width: 26,
        height: 26,
        borderRadius: 13,
        backgroundColor: '#6366f1',
        alignItems: 'center',
        justifyContent: 'center',
    },
    stepNum: { fontSize: 12, fontWeight: '800', color: '#fff' },
    sectionTitle: { fontSize: 16, fontWeight: '700', color: '#6366f1' },

    typeRow: { flexDirection: 'row', gap: 12 },

    serviceList: {
        backgroundColor: '#fff',
        borderRadius: 14,
        borderWidth: 1.5,
        borderColor: '#e8ddd8',
        overflow: 'hidden',
    },

    confirmBtn: {
        backgroundColor: '#6366f1',
        borderRadius: 14,
        paddingVertical: 16,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 10,
    },
    confirmBtnDisabled: { backgroundColor: '#9c9dff' },
    confirmText: { fontSize: 16, fontWeight: '700', color: '#fff', letterSpacing: 0.3 },
})
