import { Button } from '@ant-design/react-native'
import { Stack } from 'expo-router'
import React from 'react'
import { Controller, useForm } from 'react-hook-form'
import { View, Text, TextInput, StyleSheet, ScrollView } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

type AddressFormData = {
    address_line_1: string
    address_line_2: string
    street: string
    city: string
    province: string
    zip_code: string
}

export default function UpdateAddressID() {
    const {
        control,
        handleSubmit,
        formState: { errors },
    } = useForm<AddressFormData>()

    const onSubmit = (data: AddressFormData) => {
        console.log(data)
    }

    const fields: { name: keyof AddressFormData; label: string; placeholder: string; required?: boolean }[] = [
        { name: 'address_line_1', label: 'Address Line 1', placeholder: '123 Main St', required: true },
        { name: 'address_line_2', label: 'Address Line 2', placeholder: 'Apt, suite, etc.', required: false },
        { name: 'street', label: 'Street', placeholder: 'Main St', required: true },
        { name: 'city', label: 'City', placeholder: 'New York', required: true },
        { name: 'province', label: 'Province', placeholder: 'e.g. Cavite', required: true },
        { name: 'zip_code', label: 'ZIP Code', placeholder: '10001', required: true },
    ]

    return (
        <SafeAreaView style={styles.safe}>
            <Stack.Screen options={{ headerTitle: 'Add Address' }} />
            <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
                {fields.map(({ name, label, placeholder, required = true }) => (
                    <View key={name} style={styles.field}>
                        <Text style={styles.label}>
                            {label}
                            {!required && <Text style={styles.optional}> (optional)</Text>}
                        </Text>
                        <Controller
                            control={control}
                            name={name}
                            rules={required ? { required: `${label} is required` } : {}}
                            render={({ field: { onChange, value } }) => (
                                <TextInput
                                    style={[styles.input, errors[name] && styles.inputError]}
                                    placeholder={placeholder}
                                    placeholderTextColor="#999"
                                    onChangeText={onChange}
                                    value={value}
                                />
                            )}
                        />
                        {errors[name] && (
                            <Text style={styles.errorText}>{errors[name]?.message}</Text>
                        )}
                    </View>
                ))}

                <Button
                    type="primary"
                    style={styles.button}
                    onPress={handleSubmit(onSubmit)}
                >
                    <Text style={styles.buttonText}>Save Address</Text>
                </Button>
            </ScrollView>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    safe: {
        flex: 1,
        backgroundColor: '#fff',
    },
    container: {
        padding: 20,
        gap: 16,
    },
    field: {
        gap: 6,
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        color: '#333',
    },
    optional: {
        fontSize: 12,
        fontWeight: '400',
        color: '#999',
    },
    input: {
        borderWidth: 1,
        borderColor: '#e0e0e0',
        borderRadius: 8,
        paddingHorizontal: 14,
        paddingVertical: 12,
        fontSize: 15,
        color: '#1a1a1a',
        backgroundColor: '#fafafa',
    },
    inputError: {
        borderColor: 'red',
    },
    errorText: {
        fontSize: 12,
        color: 'red',
    },
    button: {
        marginTop: 8,
        borderRadius: 8,
        backgroundColor: '#6366f1',
        borderColor: '#6366f1',
    },
    buttonText: {
        color: '#fff',
        fontWeight: '700',
        fontSize: 16,
    },
})