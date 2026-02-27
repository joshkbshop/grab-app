import { Toast } from '@ant-design/react-native'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { AxiosError } from 'axios'
import { useRouter } from 'expo-router'
import React, { useEffect, useState } from 'react'
import { Controller, SubmitHandler } from 'react-hook-form'
import { Image, KeyboardAvoidingView, Linking, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Feather } from '@expo/vector-icons'

import { useAuth } from '@/lib/hooks/useAuth'
import useFormHook from '@/lib/hooks/useFormHook'
import useFormMutation from '@/lib/hooks/useMutation'
import { Login as LoginInterface } from '@/lib/interface/auth.login'
import { AuthFormField } from '@/lib/types'
import { AuthSchema } from '@/lib/validation/auth.valdation'

export default function Login() {
    const { signIn, loading, token } = useAuth()
    const router = useRouter()
    const [showPassword, setShowPassword] = useState(false)
    const [focusedField, setFocusedField] = useState<string | null>(null)

    useEffect(() => {
        if (!loading && token) router.replace("/(tabs)/Home")
    }, [token, loading])

    const { control, errors, handleSubmit } = useFormHook({
        schema: AuthSchema,
        defaultValues: { email: "", password: "" }
    })

    const mutation = useFormMutation({
        key: ["Authlogin"],
        url: "auth/login",
        method: "POST"
    })

    const onHandleSubmit: SubmitHandler<AuthFormField> = async (data) => {
        try {
            const result = await mutation.mutateAsync({
                email: data.email,
                password: data.password
            }) as LoginInterface

            const settings = result.data.Role?.Permission?.map((p: { name: string }) => p.name) || []

            await AsyncStorage.setItem("data", JSON.stringify({
                user_id: result.data.user_id,
                email: result.data.email,
                Profile: {
                    profile_id: result.data.Profile?.profile_id,
                    first_name: result.data.Profile?.first_name || "",
                    last_name: result.data.Profile?.last_name || "",
                    image_url: result.data.Profile?.Media?.url || ""
                },
                Settings: {
                    name: result.data.Role?.name || "",
                    settings,
                },
            }))

            await signIn(result.token)
            Toast.success({ content: "Logged In", stackable: true, position: "top" })
            router.push("/(tabs)/Home")
        } catch (err) {
            const axiosError = err as AxiosError<{ message: string }>
            Toast.fail({
                content: axiosError.response?.data?.message || "Something went wrong. Please try again.",
                stackable: true,
                position: "top"
            })
        }
    }

    const getInputStyle = (field: string, hasError: boolean) => [
        styles.input,
        focusedField === field && styles.inputFocused,
        hasError && styles.inputError,
    ]

    return (
        <SafeAreaView style={styles.safeArea}>
            <KeyboardAvoidingView
                style={{ flex: 1 }}
                behavior={Platform.OS === "ios" ? "padding" : "height"}
                keyboardVerticalOffset={Platform.OS === "ios" ? 60 : 0}
            >
                <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>

                    <View style={styles.bgCircle} />

                    <View style={styles.container}>

                        <View style={styles.header}>
                            <View style={styles.logoWrap}>
                                <Image
                                    style={styles.image}
                                    source={require('../../assets/logo.png')}
                                    resizeMode='contain'
                                />
                            </View>
                            <Text style={styles.title}>Welcome Back</Text>
                            <Text style={styles.subtitle}>Sign in to your account to continue</Text>
                        </View>

                        <View style={styles.card}>

                            <View style={styles.fieldGroup}>
                                <Text style={styles.label}>Email Address</Text>
                                <Controller
                                    control={control}
                                    name='email'
                                    render={({ field: { onChange, value } }) => (
                                        <>
                                            <View style={styles.inputWrap}>
                                                <Feather name="mail" size={16} color={focusedField === 'email' ? "#6366f1" : "#9ca3af"} style={styles.inputIcon} />
                                                <TextInput
                                                    style={getInputStyle('email', !!errors.email)}
                                                    placeholder="you@example.com"
                                                    placeholderTextColor="#c4c9d4"
                                                    autoComplete='email'
                                                    keyboardType="email-address"
                                                    autoCapitalize="none"
                                                    onChangeText={onChange}
                                                    value={value}
                                                    onFocus={() => setFocusedField('email')}
                                                    onBlur={() => setFocusedField(null)}
                                                />
                                            </View>
                                            {errors.email && (
                                                <View style={styles.errorRow}>
                                                    <Feather name="alert-circle" size={12} color="#ef4444" />
                                                    <Text style={styles.errorText}>{errors.email.message}</Text>
                                                </View>
                                            )}
                                        </>
                                    )}
                                />
                            </View>

                            <View style={styles.fieldGroup}>
                                <View style={styles.labelRow}>
                                    <Text style={styles.label}>Password</Text>
                                    <TouchableOpacity>
                                        <Text style={styles.forgotText}>Forgot password?</Text>
                                    </TouchableOpacity>
                                </View>
                                <Controller
                                    control={control}
                                    name='password'
                                    render={({ field: { onChange, value } }) => (
                                        <>
                                            <View style={styles.inputWrap}>
                                                <Feather name="lock" size={16} color={focusedField === 'password' ? "#6366f1" : "#9ca3af"} style={styles.inputIcon} />
                                                <TextInput
                                                    style={getInputStyle('password', !!errors.password)}
                                                    placeholder="Enter your password"
                                                    placeholderTextColor="#c4c9d4"
                                                    onChangeText={onChange}
                                                    value={value}
                                                    secureTextEntry={!showPassword}
                                                    onFocus={() => setFocusedField('password')}
                                                    onBlur={() => setFocusedField(null)}
                                                />
                                                <TouchableOpacity
                                                    style={styles.eyeBtn}
                                                    onPress={() => setShowPassword(!showPassword)}
                                                >
                                                    <Feather name={showPassword ? "eye-off" : "eye"} size={16} color="#9ca3af" />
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

                            <TouchableOpacity
                                style={[styles.button, mutation.isPending && styles.buttonDisabled]}
                                onPress={handleSubmit(onHandleSubmit)}
                                disabled={mutation.isPending}
                                activeOpacity={0.85}
                            >
                                {mutation.isPending
                                    ? <Text style={styles.buttonText}>Signing in...</Text>
                                    : (
                                        <>
                                            <Text style={styles.buttonText}>Sign In</Text>
                                            <Feather name="arrow-right" size={18} color="#fff" />
                                        </>
                                    )
                                }
                            </TouchableOpacity>
                        </View>

                        <View style={styles.footer}>
                            <Text style={styles.footerText}>Don{"'"}t have an account? </Text>
                            <TouchableOpacity onPress={() => Linking.openURL("http://localhost:3001/auth/register")}>
                                <Text style={styles.signUpText}>Sign Up</Text>
                            </TouchableOpacity>
                        </View>

                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: "#f5f6f8",
    },
    scroll: {
        flexGrow: 1,
    },
    bgCircle: {
        position: "absolute",
        width: 400,
        height: 400,
        borderRadius: 200,
        backgroundColor: "#eef2ff",
        top: -160,
        right: -120,
    },
    container: {
        flex: 1,
        paddingHorizontal: 24,
        paddingBottom: 40,
        justifyContent: "center",
    },

    header: {
        alignItems: "center",
        paddingTop: 52,
        paddingBottom: 32,
        gap: 8,
    },
    logoWrap: {
        marginBottom: 8,
    },
    image: {
        height: 180,
        width: 200,
    },
    title: {
        fontSize: 28,
        fontWeight: "800",
        color: "#111827",
        letterSpacing: -0.5,
    },
    subtitle: {
        fontSize: 14,
        color: "#9ca3af",
        fontWeight: "500",
    },

    card: {
        backgroundColor: "#ffffff",
        borderRadius: 20,
        padding: 24,
        gap: 20,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.07,
        shadowRadius: 16,
        elevation: 4,
    },

    fieldGroup: {
        gap: 8,
    },
    labelRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },
    label: {
        fontSize: 13,
        fontWeight: "600",
        color: "#374151",
    },
    forgotText: {
        fontSize: 13,
        color: "#6366f1",
        fontWeight: "600",
    },

    inputWrap: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#f9fafb",
        borderRadius: 12,
        borderWidth: 1.5,
        borderColor: "#e5e7eb",
        paddingHorizontal: 14,
    },
    inputIcon: {
        marginRight: 10,
    },
    input: {
        flex: 1,
        paddingVertical: 14,
        fontSize: 15,
        color: "#111827",
        borderWidth: 0,
        backgroundColor: "transparent",
    },
    inputFocused: {
        
    },
    inputError: {
    
    },
    eyeBtn: {
        padding: 4,
        marginLeft: 8,
    },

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

    button: {
        backgroundColor: "#6366f1",
        paddingVertical: 16,
        borderRadius: 14,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
        marginTop: 4,
        shadowColor: "#6366f1",
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.35,
        shadowRadius: 12,
        elevation: 6,
    },
    buttonDisabled: {
        opacity: 0.6,
    },
    buttonText: {
        color: "#ffffff",
        fontSize: 16,
        fontWeight: "700",
    },

    // Footer
    footer: {
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        marginTop: 28,
    },
    footerText: {
        color: "#9ca3af",
        fontSize: 14,
    },
    signUpText: {
        color: "#6366f1",
        fontSize: 14,
        fontWeight: "700",
    },
})