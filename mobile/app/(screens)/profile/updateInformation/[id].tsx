import { useAuth } from '@/lib/hooks/useAuth'
import useFormHook from '@/lib/hooks/useFormHook'
import useFormMutation from '@/lib/hooks/useMutation'
import { ProfileField } from '@/lib/types'
import { Profile } from '@/lib/validation/profile.validation'
import { Toast } from '@ant-design/react-native'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { Stack } from 'expo-router'
import React, { useEffect, useState } from 'react'
import { Controller, SubmitHandler } from 'react-hook-form'
import { View, Text, TextInput, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

type User = {
    Profile: {
        profile_id: string
        first_name: string
        last_name: string
    }
}

export default function ProfileUpdateInformation() {
    const { token } = useAuth()
    const { control, errors, handleSubmit, reset } = useFormHook({ schema: Profile })
    const [user, setUser] = useState<any>(null)
    const [focusedField, setFocusedField] = useState<string | null>(null)
    const [loading, setLoading] = useState(true)

    // Load user from AsyncStorage
    useEffect(() => {
        const loadUser = async () => {
            try {
                const storedUser = await AsyncStorage.getItem('data')
                if (storedUser) {
                    const parsedUser = JSON.parse(storedUser)
                    setUser(parsedUser)
                    reset({
                        first_name: parsedUser.Profile?.first_name ?? '',
                        last_name: parsedUser.Profile?.last_name ?? '',
                    })
                }
            } catch (err) {
                console.error('Failed to load user', err)
            } finally {
                setLoading(false)
            }
        }
        loadUser()
    }, [])
    const mutation = useFormMutation<ProfileField>({
        key: ['ProfileUpdate'],
        method: 'PUT',
        url: `users/profile/updatePersonalInformation/${user?.Profile?.profile_id}`,
        headers: {
            "x-api-version": "2025-11-25",
            "x-api-key": "testing",
            Authorization: `Bearer ${token}`,
        },
    })
    const onHandleSubmit: SubmitHandler<ProfileField> = async (data) => {
        if (!user?.Profile?.profile_id) {
            Toast.fail("User not loaded")
            return
        }

        return await mutation.mutateAsync(
            {
                first_name: data.first_name,
                last_name: data.last_name
            },
            {
                onSuccess(updatedProfile) {
                    Toast.success("Profile Updated")
                    AsyncStorage.mergeItem(
                        'data',
                        JSON.stringify({ Profile: updatedProfile })
                    )
                    setUser(prev => prev ? { ...prev, Profile: updatedProfile } : prev)
                },
                onError(err) {
                    console.log(err)
                    Toast.fail("Failed to update profile")
                }
            }
        )
    }

    const getInputStyle = (fieldName: string, hasError: boolean) => [
        styles.input,
        focusedField === fieldName && styles.inputFocused,
        hasError && styles.inputError,
    ]

    if (loading) return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <ActivityIndicator size="large" color="#6366f1" />
        </View>
    )

    return (
        <SafeAreaView style={styles.safeArea}>
            <Stack.Screen
                options={{
                    title: 'Personal Information',
                    headerTitleStyle: { fontSize: 17, fontWeight: '600' },
                    headerStyle: { backgroundColor: '#ffffff' },
                    headerBackTitle: "Profile",
                    headerShadowVisible: false,
                    headerBackButtonDisplayMode: "minimal"
                }}
            />

            <View style={styles.container}>
                <View style={styles.avatarSection}>
                    <View style={styles.avatar}>
                        <Text style={styles.avatarInitials}>
                            {user?.Profile?.first_name?.[0] ?? '?'}
                            {user?.Profile?.last_name?.[0] ?? ''}
                        </Text>
                    </View>
                    <Text style={styles.avatarName}>
                        {user?.Profile?.first_name} {user?.Profile?.last_name}
                    </Text>
                    <Text style={styles.avatarSub}>Edit your personal details below</Text>
                </View>

                <View style={styles.card}>
                    <View style={styles.fieldGroup}>
                        <Text style={styles.label}>First Name</Text>
                        <Controller
                            control={control}
                            name="first_name"
                            render={({ field: { onChange, value } }) => (
                                <TextInput
                                    style={getInputStyle('first_name', !!errors.first_name)}
                                    placeholder="Enter first name"
                                    placeholderTextColor="#b0b8c1"
                                    onChangeText={onChange}
                                    value={value} // now guaranteed to be a string
                                    onFocus={() => setFocusedField('first_name')}
                                    onBlur={() => setFocusedField(null)}
                                />
                            )}
                        />
                    </View>

                    <View style={styles.divider} />

                    <View style={styles.fieldGroup}>
                        <Text style={styles.label}>Last Name</Text>
                        <Controller
                            control={control}
                            name="last_name"
                            render={({ field: { onChange, value } }) => (
                                <TextInput
                                    style={getInputStyle('last_name', !!errors.last_name)}
                                    placeholder="Enter Last Name"
                                    placeholderTextColor="#b0b8c1"
                                    onChangeText={onChange}
                                    value={value} // now guaranteed to be a string
                                    onFocus={() => setFocusedField('last_name')}
                                    onBlur={() => setFocusedField(null)}
                                />
                            )}
                        />
                    </View>
                </View>

                <TouchableOpacity
                    onPress={handleSubmit(onHandleSubmit)}
                    style={styles.submitButton}
                    activeOpacity={0.85}
                    disabled={mutation.isPending}
                >
                    <Text style={styles.submitText}>
                        {mutation.isPending ? "Saving..." : "Save Changes"}
                    </Text>
                </TouchableOpacity>

                <Text style={styles.hint}>Changes will be reflected across your profile immediately.</Text>
            </View>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: '#f5f6f8' },
    container: { flex: 1, padding: 20, gap: 16 },
    avatarSection: { alignItems: 'center', paddingVertical: 24 },
    avatar: {
        width: 72, height: 72, borderRadius: 36, backgroundColor: '#6366f1',
        alignItems: 'center', justifyContent: 'center', marginBottom: 12,
        shadowColor: '#6366f1', shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3, shadowRadius: 8, elevation: 6
    },
    avatarInitials: { color: '#fff', fontSize: 26, fontWeight: '700', textTransform: 'uppercase' },
    avatarName: { fontSize: 18, fontWeight: '700', color: '#111827', marginBottom: 4 },
    avatarSub: { fontSize: 13, color: '#9ca3af' },
    card: {
        backgroundColor: '#ffffff', borderRadius: 16, paddingHorizontal: 20, paddingVertical: 8,
        shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06,
        shadowRadius: 8, elevation: 3,
    },
    fieldGroup: { paddingVertical: 16, gap: 8 },
    divider: { height: 1, backgroundColor: '#f3f4f6' },
    label: { fontSize: 12, fontWeight: '600', color: '#6b7280', textTransform: 'uppercase', letterSpacing: 0.8 },
    input: { backgroundColor: '#f9fafb', borderRadius: 10, paddingHorizontal: 14, paddingVertical: 13, fontSize: 15, color: '#111827', borderWidth: 1.5, borderColor: '#e5e7eb' },
    inputFocused: { borderColor: '#6366f1', backgroundColor: '#fafafe' },
    inputError: { borderColor: '#ef4444', backgroundColor: '#fff8f8' },
    errorText: { color: '#ef4444', fontSize: 12, fontWeight: '500', marginTop: 2 },
    submitButton: { backgroundColor: '#6366f1', borderRadius: 12, paddingVertical: 16, alignItems: 'center', shadowColor: '#6366f1', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.25, shadowRadius: 8, elevation: 5 },
    submitText: { color: '#ffffff', fontSize: 16, fontWeight: '700', letterSpacing: 0.3 },
    hint: { textAlign: 'center', fontSize: 12, color: '#9ca3af', marginTop: 4 },
})