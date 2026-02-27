import { useAuth } from '@/lib/hooks/useAuth'
import useFormHook from '@/lib/hooks/useFormHook'
import useFormMutation from '@/lib/hooks/useMutation'
import { UserPasswordFormField } from '@/lib/types'
import { UserPassword } from '@/lib/validation/user.validation'
import { Toast } from '@ant-design/react-native'
import { Feather } from '@expo/vector-icons'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { Stack } from 'expo-router'
import React, { useEffect, useState } from 'react'
import { Controller } from 'react-hook-form'
import { StyleSheet, Text, TextInput, TouchableOpacity, View, ScrollView } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

type User = { user_id: string }

export default function ChangePassword() {
    const { token } = useAuth()
    const [user, setUser] = useState<User | null>(null)
    const [showPassword, setShowPassword] = useState(false)
    const [showConfirm, setShowConfirm] = useState(false)
    const [focused, setFocused] = useState<string | null>(null)

    const { control, errors, handleSubmit } = useFormHook({
        schema: UserPassword,
        defaultValues: { password: "", confirm_password: "" },
    })

    useEffect(() => {
        const loadUser = async () => {
            const storedUser = await AsyncStorage.getItem('data')
            if (storedUser) setUser(JSON.parse(storedUser))
        }
        loadUser()
    }, [])

    const mutation = useFormMutation<UserPasswordFormField>({
        key: ["Password", user?.user_id],
        method: "PATCH",
        url: `users/userPassword/${user?.user_id}`,
        headers: {
            "x-api-version": "2025-11-25",
            "x-api-key": "testing",
            Authorization: `Bearer ${token}`,
        },
    })

    const onSubmit = (data: any) => {
        mutation.mutate({ password: data.password }, {
            onSuccess: () => Toast.success("Password updated successfully"),
            onError: () => Toast.fail("Something went wrong. Please try again."),
        })
    }

    return (
        <SafeAreaView style={styles.safeArea}>
            <Stack.Screen options={{
                title: "Change Password",
                headerStyle: { backgroundColor: "#f5f6f8" },
                headerShadowVisible: false,

                headerBackButtonDisplayMode: "minimal"
            }} />

            <ScrollView>
                <View style={styles.container}>

                    <View style={styles.iconHeader}>
                        <View style={styles.iconWrap}>
                            <Feather name="lock" size={28} color="#6366f1" />
                        </View>
                        <Text style={styles.heading}>Update Password</Text>
                        <Text style={styles.subheading}>
                            Choose a strong password to keep your account secure.
                        </Text>
                    </View>

                    <View style={styles.card}>
                        <View style={styles.fieldGroup}>
                            <Text style={styles.label}>New Password</Text>
                            <Controller
                                control={control}
                                name="password"
                                render={({ field: { onChange, value } }) => (
                                    <>
                                        <View style={[
                                            styles.inputWrap,
                                            focused === 'password' && styles.inputWrapFocused,
                                            !!errors.password && styles.inputWrapError,
                                        ]}>
                                            <Feather
                                                name="lock"
                                                size={15}
                                                color={focused === 'password' ? "#6366f1" : "#9ca3af"}
                                                style={styles.inputIcon}
                                            />
                                            <TextInput
                                                style={styles.input}
                                                placeholder="Enter new password"
                                                placeholderTextColor="#c4c9d4"
                                                onChangeText={onChange}
                                                value={value}
                                                secureTextEntry={!showPassword}
                                                onFocus={() => setFocused('password')}
                                                onBlur={() => setFocused(null)}
                                            />
                                            <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                                                <Feather name={showPassword ? "eye-off" : "eye"} size={15} color="#9ca3af" />
                                            </TouchableOpacity>
                                        </View>
                                        {errors.password && (
                                            <View style={styles.errorRow}>
                                                <Feather name="alert-circle" size={12} color="#ef4444" />
                                                <Text style={styles.errorText}>{errors.password.message}</Text>
                                            </View>
                                        )}
                                    </>
                                )}
                            />
                        </View>

                        <View style={styles.divider} />
                        <View style={styles.fieldGroup}>
                            <Text style={styles.label}>Confirm Password</Text>
                            <Controller
                                control={control}
                                name="confirm_password"
                                render={({ field: { onChange, value } }) => (
                                    <>
                                        <View style={[
                                            styles.inputWrap,
                                            focused === 'confirm' && styles.inputWrapFocused,
                                            !!errors.confirm_password && styles.inputWrapError,
                                        ]}>
                                            <Feather
                                                name="shield"
                                                size={15}
                                                color={focused === 'confirm' ? "#6366f1" : "#9ca3af"}
                                                style={styles.inputIcon}
                                            />
                                            <TextInput
                                                style={styles.input}
                                                placeholder="Re-enter new password"
                                                placeholderTextColor="#c4c9d4"
                                                onChangeText={onChange}
                                                value={value}
                                                secureTextEntry={!showConfirm}
                                                onFocus={() => setFocused('confirm')}
                                                onBlur={() => setFocused(null)}
                                            />
                                            <TouchableOpacity onPress={() => setShowConfirm(!showConfirm)}>
                                                <Feather name={showConfirm ? "eye-off" : "eye"} size={15} color="#9ca3af" />
                                            </TouchableOpacity>
                                        </View>
                                        {errors.confirm_password && (
                                            <View style={styles.errorRow}>
                                                <Feather name="alert-circle" size={12} color="#ef4444" />
                                                <Text style={styles.errorText}>{errors.confirm_password.message}</Text>
                                            </View>
                                        )}
                                    </>
                                )}
                            />
                        </View>
                    </View>

                    <View style={styles.tipsCard}>
                        <Text style={styles.tipsTitle}>Password requirements</Text>
                        {[
                            "At least 8 characters long",
                            "Include uppercase and lowercase letters",
                            "Include at least one number",
                        ].map((tip) => (
                            <View key={tip} style={styles.tipRow}>
                                <Feather name="check-circle" size={13} color="#22c55e" />
                                <Text style={styles.tipText}>{tip}</Text>
                            </View>
                        ))}
                    </View>

                    <TouchableOpacity
                        style={[styles.submitBtn, mutation.isPending && styles.submitBtnDisabled]}
                        onPress={handleSubmit(onSubmit)}
                        disabled={mutation.isPending}
                        activeOpacity={0.85}
                    >
                        <Feather name="check" size={18} color="#fff" />
                        <Text style={styles.submitBtnText}>
                            {mutation.isPending ? "Updating..." : "Update Password"}
                        </Text>
                    </TouchableOpacity>

                </View>
            </ScrollView>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: "#f5f6f8",
    },
    container: {
        flex: 1,
        padding: 20,
        gap: 16,
    },

    // Icon header
    iconHeader: {
        alignItems: "center",
        paddingVertical: 20,
        gap: 8,
    },
    iconWrap: {
        width: 64,
        height: 64,
        borderRadius: 20,
        backgroundColor: "#eef2ff",
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 4,
    },
    heading: {
        fontSize: 22,
        fontWeight: "800",
        color: "#111827",
        letterSpacing: -0.4,
    },
    subheading: {
        fontSize: 14,
        color: "#9ca3af",
        textAlign: "center",
        lineHeight: 20,
        paddingHorizontal: 20,
    },

    // Card
    card: {
        backgroundColor: "#ffffff",
        borderRadius: 16,
        paddingHorizontal: 18,
        paddingVertical: 6,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.06,
        shadowRadius: 8,
        elevation: 3,
    },
    fieldGroup: {
        paddingVertical: 16,
        gap: 8,
    },
    divider: {
        height: 1,
        backgroundColor: "#f3f4f6",
    },

    // Label
    label: {
        fontSize: 12,
        fontWeight: "600",
        color: "#6b7280",
        textTransform: "uppercase",
        letterSpacing: 0.8,
    },

    // Input
    inputWrap: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#f9fafb",
        borderRadius: 12,
        borderWidth: 1.5,
        borderColor: "#e5e7eb",
        paddingHorizontal: 14,
    },
    inputWrapFocused: {
        borderColor: "#6366f1",
        backgroundColor: "#fafafe",
    },
    inputWrapError: {
        borderColor: "#ef4444",
        backgroundColor: "#fff8f8",
    },
    inputIcon: {
        marginRight: 10,
    },
    input: {
        flex: 1,
        paddingVertical: 14,
        fontSize: 15,
        color: "#111827",
    },

    // Error
    errorRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 5,
    },
    errorText: {
        fontSize: 12,
        color: "#ef4444",
        fontWeight: "500",
    },

    // Tips
    tipsCard: {
        backgroundColor: "#f0fdf4",
        borderRadius: 14,
        padding: 16,
        gap: 10,
        borderWidth: 1,
        borderColor: "#dcfce7",
    },
    tipsTitle: {
        fontSize: 13,
        fontWeight: "700",
        color: "#15803d",
        marginBottom: 2,
    },
    tipRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
    },
    tipText: {
        fontSize: 13,
        color: "#374151",
        fontWeight: "500",
    },

    // Submit
    submitBtn: {
        backgroundColor: "#6366f1",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
        paddingVertical: 17,
        borderRadius: 16,
        marginTop: 4,
        shadowColor: "#6366f1",
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.35,
        shadowRadius: 12,
        elevation: 8,
    },
    submitBtnDisabled: {
        opacity: 0.6,
    },
    submitBtnText: {
        color: "#ffffff",
        fontSize: 16,
        fontWeight: "700",
    },
})